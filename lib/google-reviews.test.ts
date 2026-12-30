import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { fetchLiveGoogleReviews } from "./google-reviews";

describe("Google Places cached read", () => {
  const originalFetch = globalThis.fetch;
  const originalPlacesKey = process.env.GOOGLE_PLACES_API_KEY;
  const originalApiKey = process.env.GOOGLE_API_KEY;
  const originalPlaceId = process.env.GOOGLE_PLACE_ID;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalPlacesKey === undefined) delete process.env.GOOGLE_PLACES_API_KEY;
    else process.env.GOOGLE_PLACES_API_KEY = originalPlacesKey;
    if (originalApiKey === undefined) delete process.env.GOOGLE_API_KEY;
    else process.env.GOOGLE_API_KEY = originalApiKey;
    if (originalPlaceId === undefined) delete process.env.GOOGLE_PLACE_ID;
    else process.env.GOOGLE_PLACE_ID = originalPlaceId;
  });

  it("throws when Places credentials are missing instead of returning fallback reviews", async () => {
    delete process.env.GOOGLE_PLACES_API_KEY;
    delete process.env.GOOGLE_API_KEY;
    await assert.rejects(
      () => fetchLiveGoogleReviews(),
      /credentials are not configured/,
    );
  });

  it("throws on a non-OK Places response instead of returning the static count", async () => {
    process.env.GOOGLE_PLACES_API_KEY = "test-key";
    process.env.GOOGLE_PLACE_ID = "ChIJtestplaceid";
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ error: { message: "quota" } }), {
        status: 503,
        statusText: "Unavailable",
      })) as typeof fetch;

    await assert.rejects(() => fetchLiveGoogleReviews(), /quota/);
  });

  it("throws when the live payload is missing userRatingCount", async () => {
    process.env.GOOGLE_PLACES_API_KEY = "test-key";
    process.env.GOOGLE_PLACE_ID = "ChIJtestplaceid";
    globalThis.fetch = (async () =>
      new Response(JSON.stringify({ rating: 4.9, reviews: [] }), {
        status: 200,
        headers: { "content-type": "application/json" },
      })) as typeof fetch;

    await assert.rejects(
      () => fetchLiveGoogleReviews(),
      /did not include a review count/,
    );
  });

  it("returns the live count on a successful Places read", async () => {
    process.env.GOOGLE_PLACES_API_KEY = "test-key";
    process.env.GOOGLE_PLACE_ID = "ChIJtestplaceid";
    globalThis.fetch = (async (_url, init) => {
      assert.ok(init?.signal, "Places fetch must use a timeout signal");
      return new Response(
        JSON.stringify({
          rating: 4.9,
          userRatingCount: 248,
          googleMapsUri: "https://maps.google.com/?cid=1",
          reviews: [
            {
              rating: 5,
              text: { text: "Excellent care from the whole team." },
              authorAttribution: { displayName: "Alex Patient" },
              relativePublishTimeDescription: "2 weeks ago",
            },
          ],
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    }) as typeof fetch;

    const payload = await fetchLiveGoogleReviews();
    assert.equal(payload.meta.reviewCount, 248);
    assert.equal(payload.meta.rating, 4.9);
    assert.ok(payload.reviews.some((review) => review.name === "Alex Patient"));
  });
});
