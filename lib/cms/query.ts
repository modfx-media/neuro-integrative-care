import { draftMode } from "next/headers";
import { getPayload, type Where } from "payload";
import config from "@payload-config";
import { cachedCmsRead } from "@/lib/cms/cache";
import { cmsConfigured, withCMS } from "@/lib/cms/safe";
import { normalizePath } from "@/lib/cms/path";
import { withFeaturedImageQueryFallback } from "@/lib/cms/post-query";
import {
  blogPathFromPostSlug,
  cmsLookupPathsForBlog,
} from "@/lib/cms/post-slug";

export type RoutedContent = {
  collection: "pages" | "posts";
  doc: {
    id: string | number;
    title?: string | null;
    path?: string | null;
    slug?: string | null;
    layout?: unknown;
    featuredImage?: unknown;
    meta?: {
      title?: string | null;
      description?: string | null;
      canonicalUrl?: string | null;
      noIndex?: boolean | null;
      noFollow?: boolean | null;
      excludeFromSitemap?: boolean | null;
      image?: unknown;
    } | null;
    updatedAt?: string;
    sourceUpdatedAt?: string | null;
  };
};

function routedWhere(normalized: string, isDraft: boolean): Where {
  const byPath: Where = { path: { equals: normalized } };
  if (isDraft) return byPath;
  return { and: [byPath, { _status: { equals: "published" } }] };
}

async function findRoutedContent(
  normalized: string,
  isDraft: boolean,
): Promise<RoutedContent | null> {
  const payload = await getPayload({ config });
  const common = {
    limit: 1,
    depth: 2,
    draft: isDraft,
    overrideAccess: isDraft,
  } as const;

  const pages = await payload.find({
    collection: "pages",
    where: routedWhere(normalized, isDraft),
    ...common,
  });
  const page = pages.docs[0];
  if (page) {
    return { collection: "pages", doc: page as RoutedContent["doc"] };
  }

  const lookupPaths = normalized.startsWith("/blog/")
    ? cmsLookupPathsForBlog(normalized)
    : [normalized];

  for (const lookupPath of lookupPaths) {
    // depth 2 selects and populates featuredImage. A failure there used to be
    // swallowed as "no document", which 404'd every CMS-only post.
    const posts = await withFeaturedImageQueryFallback((query) =>
      payload.find({
        collection: "posts",
        where: routedWhere(lookupPath, isDraft),
        limit: common.limit,
        draft: common.draft,
        overrideAccess: common.overrideAccess,
        depth: query.depth,
        ...(query.select ? { select: query.select } : {}),
      }),
    );
    const post = posts.docs[0];
    if (post) {
      return { collection: "posts", doc: post as RoutedContent["doc"] };
    }
  }

  return null;
}

const cachedRoutedContent = cachedCmsRead(
  "cms:routed-content",
  (normalized: string) => findRoutedContent(normalized, false),
);

export async function queryRoutedContentByPath(
  path: string,
): Promise<RoutedContent | null> {
  const normalized = normalizePath(path);
  if (!normalized) return null;
  const lookupPath = normalized.startsWith("/blog/")
    ? blogPathFromPostSlug(normalized)
    : normalized;
  if (!cmsConfigured()) return null;

  // Draft reads are never cached. Reading draftMode outside the cache keeps
  // preview requests live while published readers hit the tagged cache.
  const draft = await draftMode();
  if (draft.isEnabled) {
    return withCMS(() => findRoutedContent(lookupPath, true), null);
  }
  return withCMS(() => cachedRoutedContent(lookupPath), null);
}

export type SitemapDoc = {
  path?: string | null;
  updatedAt?: string;
  sourceUpdatedAt?: string | null;
  meta?: { noIndex?: boolean; excludeFromSitemap?: boolean };
};

const cachedSitemapEntries = cachedCmsRead(
  "cms:sitemap-entries",
  async (): Promise<SitemapDoc[]> => {
    const payload = await getPayload({ config });
    const [pages, posts] = await Promise.all([
      payload.find({
        collection: "pages",
        limit: 10000,
        depth: 0,
        draft: false,
        overrideAccess: false,
        where: {
          and: [
            { _status: { equals: "published" } },
            { path: { exists: true } },
          ],
        },
      }),
      payload.find({
        collection: "posts",
        limit: 10000,
        depth: 0,
        draft: false,
        overrideAccess: false,
        where: {
          and: [
            { _status: { equals: "published" } },
            { path: { exists: true } },
          ],
        },
      }),
    ]);

    return [...pages.docs, ...posts.docs]
      .filter((doc) => {
        const meta = doc.meta as
          | { noIndex?: boolean; excludeFromSitemap?: boolean }
          | undefined;
        if (meta?.noIndex || meta?.excludeFromSitemap) return false;
        return Boolean(doc.path);
      })
      .map((doc) => ({
        path:
          typeof doc.path === "string" && doc.path.startsWith("/blog/")
            ? blogPathFromPostSlug(doc.path)
            : (doc.path as string | null | undefined),
        updatedAt: doc.updatedAt,
        sourceUpdatedAt: (doc as { sourceUpdatedAt?: string | null }).sourceUpdatedAt,
        meta: doc.meta as SitemapDoc["meta"],
      }));
  },
);

export async function querySitemapEntries(): Promise<SitemapDoc[]> {
  if (!cmsConfigured()) return [];
  return withCMS(() => cachedSitemapEntries(), []);
}

type NavItem = { label: string; href: string };

const cachedHeaderNavItems = cachedCmsRead(
  "cms:header-nav-items",
  async (): Promise<NavItem[]> => {
    const payload = await getPayload({ config });
    const header = await payload.findGlobal({
      slug: "header",
      draft: false,
      overrideAccess: false,
    });
    const items = (header as { navItems?: { label?: string; href?: string }[] })
      .navItems;
    return (items ?? []).filter(
      (item): item is NavItem => Boolean(item.label && item.href),
    );
  },
);

export async function getHeaderNavItems(): Promise<NavItem[]> {
  if (!cmsConfigured()) return [] as NavItem[];
  return withCMS(() => cachedHeaderNavItems(), [] as NavItem[]);
}

const cachedFooterQuickLinks = cachedCmsRead(
  "cms:footer-quick-links",
  async (): Promise<NavItem[]> => {
    const payload = await getPayload({ config });
    const footer = await payload.findGlobal({
      slug: "footer",
      draft: false,
      overrideAccess: false,
    });
    const items = (
      footer as { quickLinks?: { label?: string; href?: string }[] }
    ).quickLinks;
    return (items ?? []).filter(
      (item): item is NavItem => Boolean(item.label && item.href),
    );
  },
);

export async function getFooterQuickLinks(): Promise<NavItem[]> {
  if (!cmsConfigured()) return [] as NavItem[];
  return withCMS(() => cachedFooterQuickLinks(), [] as NavItem[]);
}
