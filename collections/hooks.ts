import type { FieldHook } from "payload";
import { emptyToNull, normalizePath } from "@/lib/cms/path";
import { canonicalizePostSlug, decodeSlug } from "@/lib/cms/post-slug";

export const uniqueEmptyToNull: FieldHook = ({ value }) => emptyToNull(value);

export const canonicalizePostSlugHook: FieldHook = ({ value }) => {
  const raw = emptyToNull(value);
  if (raw == null) return null;
  const slug = canonicalizePostSlug(String(raw));
  return slug || null;
};

export const normalizePathHook: FieldHook = ({ value, siblingData, data, originalDoc }) => {
  const raw = emptyToNull(value);
  if (raw) return normalizePath(String(raw));

  const slug =
    (siblingData as { slug?: string })?.slug ??
    (data as { slug?: string })?.slug ??
    (originalDoc as { slug?: string } | undefined)?.slug;

  if (!slug || String(slug).trim() === "") return null;
  if (slug === "home" || slug === "index") return "/";
  return normalizePath(`/${String(slug).replace(/^\/+/, "")}`);
};

export const blogPathFromSlug: FieldHook = ({ value, siblingData, data, originalDoc }) => {
  const slugRaw =
    (siblingData as { slug?: string })?.slug ??
    (data as { slug?: string })?.slug ??
    (originalDoc as { slug?: string } | undefined)?.slug;
  const slug = slugRaw ? canonicalizePostSlug(String(slugRaw)) : "";

  const raw = emptyToNull(value);
  if (raw) {
    const normalized = normalizePath(String(raw));
    if (!normalized) return slug ? `/blog/${slug}` : null;
    const decoded = decodeSlug(normalized);
    const previousSlug = slugRaw ? decodeSlug(String(slugRaw)).replace(/^\/+/, "") : "";
    const pathFollowsSlug =
      decoded.includes(" ") ||
      decoded.includes("%20") ||
      (previousSlug !== "" &&
        (decoded === `/blog/${previousSlug}` ||
          decoded === `/blog/${canonicalizePostSlug(previousSlug)}`));
    if (slug && pathFollowsSlug) return `/blog/${slug}`;
    return normalized;
  }

  if (!slug) return null;
  return normalizePath(`/blog/${slug}`);
};
