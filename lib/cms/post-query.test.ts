import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { resolveFeaturedImage } from "./featured-image";
import { withFeaturedImageQueryFallback } from "./post-query";

const COLUMN_MISSING = new Error(
  'Failed query: select "posts"."featured_image_id" from "posts"\ncause: column posts.featured_image_id does not exist',
);

describe("featured image fallback", () => {
  it("uses the SEO image when featuredImage is null", () => {
    assert.deepEqual(
      resolveFeaturedImage(null, { url: "/seo.jpg", alt: "SEO" }),
      { url: "/seo.jpg", alt: "SEO" },
    );
  });

  it("uses featuredImage when it is populated", () => {
    assert.deepEqual(
      resolveFeaturedImage(
        { url: "/featured.jpg", alt: "Featured" },
        { url: "/seo.jpg", alt: "SEO" },
      ),
      { url: "/featured.jpg", alt: "Featured" },
    );
  });

  it("ignores an unpopulated id and an object with no url", () => {
    assert.equal(resolveFeaturedImage(12, null), null);
    assert.equal(resolveFeaturedImage({ url: null }, { id: 4 }), null);
    assert.equal(resolveFeaturedImage(null, null), null);
  });
});

describe("posts find fallback", () => {
  it("returns the published doc when the full query succeeds with a null featured image", async () => {
    const calls: string[] = [];
    const doc = { title: "Inside an Anti-Aging Clinic", featuredImage: null, meta: { title: "What to Expect From an Anti-Aging Clinic Visit" } };
    const result = await withFeaturedImageQueryFallback(async (query) => {
      calls.push(`${query.depth}:${query.select ? "omit" : "all"}`);
      return { docs: [doc] };
    });
    assert.deepEqual(result, { docs: [doc] });
    assert.deepEqual(calls, ["2:all"]);
  });

  it("does not retry when the post is actually missing", async () => {
    let calls = 0;
    const result = await withFeaturedImageQueryFallback(async () => {
      calls += 1;
      return { docs: [] };
    });
    assert.deepEqual(result, { docs: [] });
    assert.equal(calls, 1);
  });

  it("retries without featuredImage when selecting the column throws", async () => {
    const calls: string[] = [];
    const doc = { title: "Inside an Anti-Aging Clinic", meta: { title: "What to Expect From an Anti-Aging Clinic Visit", description: "Learn how an anti-aging clinic in Los Gatos uses personalized care" } };
    const result = await withFeaturedImageQueryFallback(async (query) => {
      const key = `${query.depth}:${query.select ? "omit" : "all"}`;
      calls.push(key);
      if (!query.select) throw COLUMN_MISSING;
      return { docs: [doc] };
    });
    assert.equal(result.docs[0]?.title, "Inside an Anti-Aging Clinic");
    assert.equal(result.docs[0]?.meta.title, "What to Expect From an Anti-Aging Clinic Visit");
    assert.deepEqual(calls, ["2:all", "2:omit"]);
  });

  it("drops relation population when omitting featuredImage still throws", async () => {
    const calls: string[] = [];
    const result = await withFeaturedImageQueryFallback(async (query) => {
      calls.push(`${query.depth}:${query.select ? "omit" : "all"}`);
      if (query.depth !== 0) throw new Error("media._objectkey does not exist");
      return { docs: [{ title: "Still published", layout: [] }] };
    });
    assert.equal(result.docs[0]?.title, "Still published");
    assert.deepEqual(calls, ["2:all", "2:omit", "0:omit"]);
  });

  it("rethrows when every attempt fails", async () => {
    await assert.rejects(
      () => withFeaturedImageQueryFallback(async () => {
        throw COLUMN_MISSING;
      }),
      /featured_image_id does not exist/,
    );
  });
});
