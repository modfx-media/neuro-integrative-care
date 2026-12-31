/**
 * Public blog slugs must be URL-safe. One published CMS post was saved as
 * `wellness-center-visit-to-refocus-health -hoals` (space + "hoals"), which
 * 404s and leaked into the blog cards and sitemap.
 */

export const WELLNESS_CENTER_POST_SLUG =
  "wellness-center-visit-to-refocus-health-goals";

const SLUG_ALIASES: Record<string, string> = {
  "wellness-center-visit-to-refocus-health -hoals": WELLNESS_CENTER_POST_SLUG,
  "wellness-center-visit-to-refocus-health-hoals": WELLNESS_CENTER_POST_SLUG,
  "wellness-center-visit-to-refocus-health--hoals": WELLNESS_CENTER_POST_SLUG,
};

export function decodeSlug(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function stripBlogPrefix(value: string): string {
  return value.replace(/^\/+/, "").replace(/^blog\//, "");
}

/** Canonical slug for a CMS or request value. Clean slugs are unchanged. */
export function canonicalizePostSlug(input: string | null | undefined): string {
  if (input == null) return "";
  let slug = stripBlogPrefix(decodeSlug(String(input)).trim());
  if (!slug) return "";
  const alias = SLUG_ALIASES[slug] ?? SLUG_ALIASES[slug.toLowerCase()];
  if (alias) return alias;
  slug = slug
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return SLUG_ALIASES[slug] ?? slug;
}

export function blogPathFromPostSlug(slug: string): string {
  return `/blog/${canonicalizePostSlug(slug)}`;
}

/** Paths that may still be stored on the CMS doc for a canonical public path. */
export function cmsLookupPathsForBlog(path: string): string[] {
  const decoded = decodeSlug(path);
  const slug = canonicalizePostSlug(decoded);
  const canonical = slug ? `/blog/${slug}` : decoded;
  const paths = new Set<string>([path, decoded, canonical]);
  if (slug === WELLNESS_CENTER_POST_SLUG) {
    paths.add("/blog/wellness-center-visit-to-refocus-health -hoals");
    paths.add("/blog/wellness-center-visit-to-refocus-health-hoals");
    paths.add("/blog/wellness-center-visit-to-refocus-health--hoals");
    paths.add("/blog/wellness-center-visit-to-refocus-health%20-hoals");
  }
  return [...paths].filter(Boolean);
}

export const BLOG_SLUG_REDIRECTS: Array<{ source: string; destination: string }> =
  [
    {
      source: "/blog/wellness-center-visit-to-refocus-health%20-hoals",
      destination: `/blog/${WELLNESS_CENTER_POST_SLUG}`,
    },
    {
      source: "/blog/wellness-center-visit-to-refocus-health -hoals",
      destination: `/blog/${WELLNESS_CENTER_POST_SLUG}`,
    },
    {
      source: "/blog/wellness-center-visit-to-refocus-health-hoals",
      destination: `/blog/${WELLNESS_CENTER_POST_SLUG}`,
    },
  ];
