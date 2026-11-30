export type FeaturedImageQuery = {
  depth: number;
  select?: { featuredImage: false };
};

/**
 * Posts.featuredImage is selected on every posts read. If that column is
 * missing, or populating the upload throws, Payload rejects the whole find.
 * Callers that treat a thrown find as "no document" then 404 a post that is
 * actually published. Retry without the field, then without relation population.
 * An empty result is a real miss and is not retried.
 */
export async function withFeaturedImageQueryFallback<T>(
  run: (query: FeaturedImageQuery) => Promise<T>,
  fullDepth = 2,
): Promise<T> {
  const attempts: Array<{ query: FeaturedImageQuery; label: string }> = [
    {
      query: { depth: fullDepth },
      label: "selecting or populating featuredImage; retrying without that field",
    },
    {
      query: { depth: fullDepth, select: { featuredImage: false } },
      label: "loading the post without featuredImage; retrying without relations",
    },
    {
      query: { depth: 0, select: { featuredImage: false } },
      label: "loading the post without relations",
    },
  ];

  for (let index = 0; index < attempts.length; index += 1) {
    const attempt = attempts[index];
    try {
      return await run(attempt.query);
    } catch (error) {
      if (index === attempts.length - 1) throw error;
      console.error(`[cms] post query failed while ${attempt.label}`, error);
    }
  }

  throw new Error("post query fallback exhausted");
}
