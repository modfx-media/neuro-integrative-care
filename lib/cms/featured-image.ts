export type CmsImage = {
  url: string;
  alt: string | null;
};

/** A populated upload doc. Ids and nulls are not images. */
export function cmsImage(value: unknown): CmsImage | null {
  if (!value || typeof value !== "object") return null;
  const url = (value as { url?: unknown }).url;
  if (typeof url !== "string" || url.length === 0) return null;
  const alt = (value as { alt?: unknown }).alt;
  return { url, alt: typeof alt === "string" && alt.length > 0 ? alt : null };
}

/**
 * Post hero: featuredImage, then the SEO image.
 * A null featured image (or an unpopulated id) is not an error.
 */
export function resolveFeaturedImage(
  featuredImage: unknown,
  metaImage: unknown,
): CmsImage | null {
  return cmsImage(featuredImage) ?? cmsImage(metaImage);
}
