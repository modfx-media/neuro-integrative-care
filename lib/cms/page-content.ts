import { draftMode } from "next/headers";
import { getPayload } from "payload";
import config from "@payload-config";
import { deepMerge, unwrapCms } from "@/lib/cms/deep-merge";
import { normalizePath } from "@/lib/cms/path";
import { publicCollectionQuery, selectPublicDoc } from "@/lib/cms/public-read";
import { cmsConfigured, withCMS } from "@/lib/cms/safe";

type ContentDoc = {
  _status?: string | null;
  content?: Record<string, unknown> | null;
};

async function readContentSlot(path: string, slot: string): Promise<unknown> {
  const normalized = normalizePath(path);
  if (!normalized || !cmsConfigured()) return null;

  return withCMS(async () => {
    const payload = await getPayload({ config });
    const draft = await draftMode();
    const isDraft = draft.isEnabled;
    const result = await payload.find({
      collection: "pages",
      limit: 1,
      depth: 0,
      ...publicCollectionQuery(isDraft, { path: { equals: normalized } }),
    });
    const doc = selectPublicDoc(result.docs[0] as ContentDoc | undefined, {
      draftMode: isDraft,
      requiresStatus: true,
    });
    return doc?.content?.[slot] ?? null;
  }, null);
}

/**
 * Published CMS fields overlay the designed defaults. Empty or missing fields
 * stay on the default. Drafts are included only while draft mode is on.
 */
export async function getPageContent<T>(path: string, defaults: T, slot: string): Promise<T> {
  const stored = await readContentSlot(path, slot);
  if (stored == null) return defaults;
  return deepMerge(defaults, unwrapCms(stored));
}

export async function getPostContent<T>(path: string, defaults: T): Promise<T> {
  const normalized = normalizePath(path);
  if (!normalized || !cmsConfigured()) return defaults;
  const stored = await withCMS(async () => {
    const payload = await getPayload({ config });
    const draft = await draftMode();
    const isDraft = draft.isEnabled;
    const result = await payload.find({
      collection: "posts",
      limit: 1,
      depth: 0,
      ...publicCollectionQuery(isDraft, { path: { equals: normalized } }),
    });
    const doc = selectPublicDoc(
      result.docs[0] as { _status?: string | null; content?: unknown } | undefined,
      { draftMode: isDraft, requiresStatus: true },
    );
    return doc?.content ?? null;
  }, null);
  if (stored == null) return defaults;
  return deepMerge(defaults, unwrapCms(stored));
}
