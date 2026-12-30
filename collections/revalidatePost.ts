import { revalidatePath, revalidateTag } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";
import { CMS_CACHE_TAG } from "@/lib/cms/cache";
import { affectsPublished } from "./revalidateCms";

type StatusDoc = {
  path?: string | null;
  slug?: string | null;
  _status?: "draft" | "published" | null;
};

async function revalidatePublishedPost(docs: Array<StatusDoc | undefined>) {
  const slugs = new Set<string>();
  const paths = new Set<string>();
  for (const doc of docs) {
    if (doc?.slug) slugs.add(doc.slug);
    if (doc?.path) paths.add(doc.path);
  }

  try {
    revalidateTag(CMS_CACHE_TAG, "max");
    revalidatePath("/blog");
    revalidatePath("/blog/[slug]", "page");
    revalidatePath("/sitemap.xml");
    for (const slug of slugs) revalidatePath(`/blog/${slug}`);
    for (const path of paths) revalidatePath(path);
  } catch (error) {
    console.error("[cms] blog revalidation failed", error);
  }
}

export const revalidatePost: CollectionAfterChangeHook = async ({
  doc,
  previousDoc,
  req,
}) => {
  if (req.context?.disableRevalidate) return doc;
  if (!affectsPublished(doc, previousDoc)) return doc;
  await revalidatePublishedPost([doc, previousDoc]);
  return doc;
};

export const revalidatePostDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
  if (req.context?.disableRevalidate) return doc;
  await revalidatePublishedPost([doc]);
  return doc;
};
