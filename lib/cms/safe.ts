import { unstable_rethrow } from "next/navigation";
import { connection } from "next/server";

/** True while `next build` is prerendering. Used so an unreachable CMS cannot fail the build. */
export function isNextProductionBuild(): boolean {
  return process.env.NEXT_PHASE === "phase-production-build";
}

/**
 * Marks this render dynamic so fallback HTML is not stored in the ISR cache.
 * During ISR background regeneration, `connection()` fails the regeneration
 * and Next keeps serving the last good page.
 *
 * `next build` skips this: prerendering has no request, and a dummy or
 * unreachable DATABASE_URL must still produce a successful build. Those
 * build-time fallbacks keep the route's existing `revalidate` (3600s) and
 * the CMS `revalidatePath` / `revalidateTag` hooks; Next has no per-render
 * revalidate override without Cache Components.
 */
export async function markFallbackRenderUncached(): Promise<void> {
  if (isNextProductionBuild()) return;
  await connection();
}

export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    unstable_rethrow(error);
    console.error("[cms]", error);
    await markFallbackRenderUncached();
    return fallback;
  }
}

/** True when Payload can boot (secret + pooled Neon URL present). */
export function cmsConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.PAYLOAD_SECRET);
}
