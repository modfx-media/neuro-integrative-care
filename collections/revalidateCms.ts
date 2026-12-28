import { revalidatePath, revalidateTag } from "next/cache";
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";
import { CMS_CACHE_TAG } from "@/lib/cms/cache";

type StatusDoc = {
  path?: string | null;
  _status?: "draft" | "published" | null;
};

export function affectsPublished(doc: StatusDoc | undefined, previousDoc: StatusDoc | undefined) {
  return doc?._status === "published" || previousDoc?._status === "published";
}

export function revalidateCmsPaths(paths: Array<string | null | undefined>) {
  try {
    revalidateTag(CMS_CACHE_TAG, "max");
    for (const path of new Set(paths)) {
      if (path) revalidatePath(path);
    }
  } catch (error) {
    console.error("[cms] revalidation failed", error);
  }
}

export const revalidateCmsPageChange: CollectionAfterChangeHook = ({
  doc,
  previousDoc,
  req,
}) => {
  if (req.context?.disableRevalidate) return doc;
  if (!affectsPublished(doc, previousDoc)) return doc;
  revalidateCmsPaths([doc.path, previousDoc?.path]);
  return doc;
};

export const revalidateCmsPageDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  if (req.context?.disableRevalidate) return doc;
  revalidateCmsPaths([doc?.path]);
  return doc;
};

export const revalidateCmsGlobal: GlobalAfterChangeHook = ({ req }) => {
  if (req.context?.disableRevalidate) return;
  try {
    revalidateTag(CMS_CACHE_TAG, "max");
    revalidatePath("/", "layout");
  } catch (error) {
    console.error("[cms] global revalidation failed", error);
  }
};
