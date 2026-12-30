import { unstable_cache } from "next/cache";

export const CMS_CACHE_TAG = "cms";
export const CMS_REVALIDATE_SECONDS = 3600;

/**
 * Wraps a public Payload read in the Next data cache. Every entry carries the
 * shared "cms" tag so the collection and global hooks can invalidate all of
 * them at once. Errors throw through the wrapper and are never cached, so a
 * database outage cannot pin an empty nav or sitemap for an hour.
 * Callers that render a designed fallback must catch and call connection()
 * so the ISR page does not store that fallback either.
 */
export function cachedCmsRead<Args extends unknown[], T>(
  name: string,
  read: (...args: Args) => Promise<T>,
) {
  return unstable_cache(read, [name], {
    tags: [CMS_CACHE_TAG],
    revalidate: CMS_REVALIDATE_SECONDS,
  });
}
