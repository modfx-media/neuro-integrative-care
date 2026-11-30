/**
 * Drizzle schema push rewrites the connected database to match this process.
 * It is off unless a developer sets PAYLOAD_PUSH=true, and it never runs on Vercel.
 * A local process with push on and the production DATABASE_URL dropped
 * posts.featured_image_id after the 20261021 migration.
 */
export function payloadSchemaPushEnabled(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return env.PAYLOAD_PUSH === "true" && !env.VERCEL;
}
