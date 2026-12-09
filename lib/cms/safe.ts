/** Public CMS reads give up quickly so a stalled database cannot hang a page or the build. */
export const CMS_FETCH_TIMEOUT_MS = 3000;

export async function withCMS<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const task = fn();
  // If the timeout wins, the original read can still reject later.
  task.catch(() => {});
  try {
    return await Promise.race([
      task,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error(`[cms] timed out after ${CMS_FETCH_TIMEOUT_MS}ms`));
        }, CMS_FETCH_TIMEOUT_MS);
      }),
    ]);
  } catch (error) {
    console.error("[cms]", error);
    return fallback;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** True when Payload can boot (secret + pooled Neon URL present). */
export function cmsConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.PAYLOAD_SECRET);
}
