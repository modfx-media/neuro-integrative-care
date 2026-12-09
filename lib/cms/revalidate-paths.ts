import { normalizePath } from "@/lib/cms/path";

export type RevalidatePathDoc = {
  path?: string | null;
  slug?: string | null;
  _status?: "draft" | "published" | null;
};

function addPath(paths: Set<string>, value: string | null | undefined) {
  const path = normalizePath(value ?? undefined);
  if (path) paths.add(path);
}

export function collectPagePaths(
  doc?: RevalidatePathDoc | null,
  previousDoc?: RevalidatePathDoc | null,
): string[] {
  const paths = new Set<string>();
  addPath(paths, doc?.path);
  addPath(paths, previousDoc?.path);
  return [...paths];
}

export function collectPostPaths(
  doc?: RevalidatePathDoc | null,
  previousDoc?: RevalidatePathDoc | null,
): string[] {
  const paths = new Set<string>();
  addPath(paths, doc?.path);
  addPath(paths, previousDoc?.path);
  if (doc?.slug) addPath(paths, `/blog/${doc.slug}`);
  if (previousDoc?.slug) addPath(paths, `/blog/${previousDoc.slug}`);
  return [...paths];
}

export function affectsPublished(
  doc?: RevalidatePathDoc | null,
  previousDoc?: RevalidatePathDoc | null,
) {
  return doc?._status === "published" || previousDoc?._status === "published";
}
