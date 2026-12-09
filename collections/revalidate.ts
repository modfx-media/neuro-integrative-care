import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from "payload";
import {
  affectsPublished,
  collectPagePaths,
  collectPostPaths,
  type RevalidatePathDoc,
} from "@/lib/cms/revalidate-paths";

const POST_LISTING_PATHS = ["/blog", "/sitemap", "/sitemap.xml"] as const;

/** True when this process is a Next.js server that can revalidate. CLI scripts are not. */
export function hasNextRevalidateContext(): boolean {
  return process.env.NEXT_RUNTIME === "nodejs" || process.env.NEXT_RUNTIME === "edge";
}

export function safeRevalidate(run: () => void): void {
  if (!hasNextRevalidateContext()) return;
  try {
    run();
  } catch (error) {
    console.error("[cms] revalidation skipped", error);
  }
}

function revalidateCmsTag(): void {
  // Next 16 requires a cacheLife profile. "max" marks the tag stale immediately.
  revalidateTag("cms", "max");
}

function skip(req: PayloadRequest) {
  return Boolean(req.context?.disableRevalidate);
}

function revalidatePagePaths(paths: string[]) {
  safeRevalidate(() => {
    for (const path of paths) {
      revalidatePath(path);
      if (path === "/") revalidatePath("/");
    }
    revalidateCmsTag();
  });
}

function revalidatePostPaths(paths: string[]) {
  safeRevalidate(() => {
    for (const path of paths) revalidatePath(path);
    for (const path of POST_LISTING_PATHS) revalidatePath(path);
    revalidatePath("/blog/[slug]", "page");
    revalidateCmsTag();
  });
}

export const revalidatePage: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
}) => {
  if (skip(req)) return doc;
  if (!affectsPublished(doc as RevalidatePathDoc, previousDoc as RevalidatePathDoc)) return doc;
  revalidatePagePaths(
    collectPagePaths(doc as RevalidatePathDoc, previousDoc as RevalidatePathDoc),
  );
  return doc;
};

export const revalidatePageDelete: CollectionAfterDeleteHook = async ({
  doc,
  req,
}) => {
  if (skip(req)) return doc;
  revalidatePagePaths(collectPagePaths(doc as RevalidatePathDoc));
  return doc;
};

export const revalidatePost: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
}) => {
  if (skip(req)) return doc;
  if (!affectsPublished(doc as RevalidatePathDoc, previousDoc as RevalidatePathDoc)) return doc;
  revalidatePostPaths(
    collectPostPaths(doc as RevalidatePathDoc, previousDoc as RevalidatePathDoc),
  );
  return doc;
};

export const revalidatePostDelete: CollectionAfterDeleteHook = async ({
  doc,
  req,
}) => {
  if (skip(req)) return doc;
  revalidatePostPaths(collectPostPaths(doc as RevalidatePathDoc));
  return doc;
};

/**
 * Globals have no delete lifecycle in Payload. Header, footer, and site
 * settings render across the site layout, so a change revalidates `/` and
 * the layout segment plus the shared `cms` tag.
 */
export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  if (skip(req)) return doc;
  safeRevalidate(() => {
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidateCmsTag();
  });
  return doc;
};
