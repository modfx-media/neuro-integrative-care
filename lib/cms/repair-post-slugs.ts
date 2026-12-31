import { revalidatePath, revalidateTag } from "next/cache";
import type { Payload } from "payload";
import { CMS_CACHE_TAG } from "./cache";
import { blogPathFromPostSlug, canonicalizePostSlug } from "./post-slug";

type PostSlugDoc = {
  id: number | string;
  slug?: string | null;
  path?: string | null;
  _status?: "draft" | "published" | null;
};

/**
 * Persist URL-safe slugs for posts that were saved with spaces or the
 * health-hoals typo. Idempotent: clean posts are left untouched.
 */
async function repairPostSlugBatch(
  payload: Payload,
  draft: boolean,
): Promise<number> {
  const result = await payload.find({
    collection: "posts",
    limit: 1000,
    depth: 0,
    draft,
    overrideAccess: true,
  });

  let updated = 0;
  for (const raw of result.docs) {
    const doc = raw as PostSlugDoc;
    const currentSlug = typeof doc.slug === "string" ? doc.slug : "";
    if (!currentSlug) continue;
    const nextSlug = canonicalizePostSlug(currentSlug);
    if (!nextSlug) continue;
    const nextPath = blogPathFromPostSlug(nextSlug);
    if (nextSlug === currentSlug && doc.path === nextPath) continue;

    await payload.update({
      collection: "posts",
      id: doc.id,
      data: { slug: nextSlug, path: nextPath },
      draft,
      overrideAccess: true,
      context: { disableRevalidate: true },
    });
    updated += 1;
    payload.logger.info(
      `[cms] repaired post slug ${JSON.stringify(currentSlug)} -> ${nextSlug}`,
    );
  }
  return updated;
}

export async function repairPostSlugs(payload: Payload): Promise<number> {
  const updated =
    (await repairPostSlugBatch(payload, false)) +
    (await repairPostSlugBatch(payload, true));

  if (updated > 0) {
    try {
      revalidateTag(CMS_CACHE_TAG, "max");
      revalidatePath("/blog");
      revalidatePath("/blog/[slug]", "page");
      revalidatePath("/sitemap.xml");
    } catch (error) {
      payload.logger.error({
        err: error,
        msg: "[cms] post slug repair revalidation failed",
      });
    }
  }
  return updated;
}
