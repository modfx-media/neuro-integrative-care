import type { Where } from "payload";

/**
 * Payload 3 keeps a draft on the main collection row with `_status: "draft"`.
 * `draft: false` does not hide that row, and the local API defaults
 * `overrideAccess` to true, which skips the published-only access rule.
 * Public reads have to ask for published documents and leave access on.
 */

const publishedStatus = { _status: { equals: "published" } } satisfies Where;

export function publicCollectionQuery(draftMode: boolean, where?: Where) {
  if (draftMode) {
    return {
      draft: true as const,
      overrideAccess: true as const,
      ...(where ? { where } : {}),
    };
  }

  return {
    draft: false as const,
    overrideAccess: false as const,
    where: (where ? { and: [where, publishedStatus] } : publishedStatus) satisfies Where,
  };
}

/**
 * Last gate before a CMS document can affect public HTML.
 * Draft mode (live preview) keeps drafts. Otherwise a draft is dropped so the
 * designed defaults render. Globals without a draft workflow have no
 * `_status` and stay visible.
 */
export function selectPublicDoc<T>(
  doc: T | null | undefined,
  options: { draftMode: boolean; requiresStatus?: boolean },
): T | null {
  if (!doc || typeof doc !== "object") return null;
  if (options.draftMode) return doc;
  const status = (doc as { _status?: string | null })._status;
  if (status === "published") return doc;
  if (!options.requiresStatus && (status == null || status === "")) return doc;
  return null;
}
