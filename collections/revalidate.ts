import { createRequire } from "node:module";
import path from "node:path";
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

type NextCache = {
  revalidatePath: (originalPath: string, type?: "layout" | "page") => void;
  revalidateTag: (tag: string, profile: string) => void;
};

let nextCache: NextCache | null | undefined;

/**
 * Loaded with createRequire so `cms:import` (plain Node) and the Next server
 * can both resolve `next/cache`. A static ESM import of that specifier fails
 * under the CMS script bundle.
 */
function readNextCache(): NextCache | null {
  if (nextCache !== undefined) return nextCache;
  try {
    const require = createRequire(path.join(process.cwd(), "package.json"));
    nextCache = require("next/cache") as NextCache;
  } catch (error) {
    console.error("[cms] next/cache unavailable", error);
    nextCache = null;
  }
  return nextCache;
}

const POST_LISTING_PATHS = ["/blog", "/sitemap", "/sitemap.xml"] as const;

/** True when this process is a Next.js server that can revalidate. CLI scripts are not. */
export function hasNextRevalidateContext(): boolean {
  return process.env.NEXT_RUNTIME === "nodejs" || process.env.NEXT_RUNTIME === "edge";
}

export function safeRevalidate(run: (cache: NextCache) => void): void {
  if (!hasNextRevalidateContext()) return;
  const cache = readNextCache();
  if (!cache) return;
  try {
    run(cache);
  } catch (error) {
    console.error("[cms] revalidation skipped", error);
  }
}

function revalidateCmsTag(cache: NextCache): void {
  // Next 16 requires a cacheLife profile. "max" marks the tag stale immediately.
  cache.revalidateTag("cms", "max");
}

function skip(req: PayloadRequest) {
  return Boolean(req.context?.disableRevalidate);
}

function revalidatePagePaths(paths: string[]) {
  safeRevalidate((cache) => {
    for (const route of paths) {
      cache.revalidatePath(route);
      if (route === "/") cache.revalidatePath("/");
    }
    revalidateCmsTag(cache);
  });
}

function revalidatePostPaths(paths: string[]) {
  safeRevalidate((cache) => {
    for (const route of paths) cache.revalidatePath(route);
    for (const route of POST_LISTING_PATHS) cache.revalidatePath(route);
    cache.revalidatePath("/blog/[slug]", "page");
    revalidateCmsTag(cache);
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
  safeRevalidate((cache) => {
    cache.revalidatePath("/", "layout");
    cache.revalidatePath("/");
    revalidateCmsTag(cache);
  });
  return doc;
};
