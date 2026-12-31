import { getPayload } from "payload";
import config from "@payload-config";
import { cmsImage } from "@/lib/cms/featured-image";
import { withFeaturedImageQueryFallback } from "@/lib/cms/post-query";
import { cachedCmsRead } from "@/lib/cms/cache";
import { cmsConfigured, withCMS } from "@/lib/cms/safe";
import { contentImageAlt } from "@/lib/seo";
import { canonicalizePostSlug } from "@/lib/cms/post-slug";

export type CmsListedPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string | null;
  imageAlt: string;
  date: string | null;
};

/** On-brand fallback so a post without a featured or SEO image never shows a blank card. */
export const DEFAULT_BLOG_CARD_IMAGE = "/images/virtual-program.webp";

type PayloadLike = Awaited<ReturnType<typeof getPayload>>;

async function findPublishedDocs(
  payload: PayloadLike,
  depth: number,
  select?: { featuredImage: false },
) {
  const docs: unknown[] = [];
  let page = 1;
  for (;;) {
    const res = await payload.find({
      collection: "posts",
      draft: false,
      overrideAccess: false,
      depth,
      limit: 100,
      page,
      sort: "-publishedOn",
      where: { _status: { equals: "published" } },
      ...(select ? { select } : {}),
    });
    docs.push(...res.docs);
    if (!res.hasNextPage || page >= 50) break;
    page += 1;
  }
  return docs;
}

const cachedPublishedPosts = cachedCmsRead(
  "cms:published-posts",
  async (): Promise<CmsListedPost[]> => {
    const payload = await getPayload({ config });
    // Same failure mode as the post page: selecting or populating featuredImage
    // must not drop the published list. depth 0 still selects the column, so the
    // last attempt omits the field.
    const docs = await withFeaturedImageQueryFallback(
      (query) => findPublishedDocs(payload, query.depth, query.select),
      1,
    );
    return docs
      .map((doc) => {
        const d = doc as unknown as {
          slug?: string | null;
          title?: string | null;
          excerpt?: string | null;
          publishedOn?: string | null;
          featuredImage?: { url?: string | null; alt?: string | null } | number | null;
          meta?: { description?: string | null; image?: { url?: string | null; alt?: string | null } | number | null } | null;
        };
        const fi = cmsImage(d.featuredImage);
        const mi = cmsImage(d.meta?.image);
        const image = fi?.url ?? mi?.url ?? null;
        return {
          slug: canonicalizePostSlug(d.slug ?? ""),
          title: d.title ?? "",
          excerpt: d.excerpt ?? d.meta?.description ?? "",
          image: image ?? DEFAULT_BLOG_CARD_IMAGE,
          imageAlt: contentImageAlt(
            fi?.alt,
            d.title,
            "Article image from NeuroIntegrative Care of Los Gatos",
          ),
          date: d.publishedOn ?? null,
        };
      })
      .filter((p) => p.slug && p.title);
  },
);

/** Published posts from Payload (card image = featuredImage, then the SEO meta image, then the default). Future calendar dates are hidden by the scheduled-publish guard. */
export async function getCmsPublishedPosts(): Promise<CmsListedPost[]> {
  if (!cmsConfigured()) return [];
  return withCMS(() => cachedPublishedPosts(), [] as CmsListedPost[]);
}
