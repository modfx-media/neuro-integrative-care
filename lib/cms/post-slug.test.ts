import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  WELLNESS_CENTER_POST_SLUG,
  blogPathFromPostSlug,
  canonicalizePostSlug,
  cmsLookupPathsForBlog,
} from "./post-slug";

describe("canonicalizePostSlug", () => {
  it("rewrites the published typo slug to health-goals", () => {
    assert.equal(
      canonicalizePostSlug("wellness-center-visit-to-refocus-health -hoals"),
      WELLNESS_CENTER_POST_SLUG,
    );
    assert.equal(
      canonicalizePostSlug("wellness-center-visit-to-refocus-health%20-hoals"),
      WELLNESS_CENTER_POST_SLUG,
    );
    assert.equal(
      canonicalizePostSlug("wellness-center-visit-to-refocus-health-hoals"),
      WELLNESS_CENTER_POST_SLUG,
    );
  });

  it("turns spaces into hyphens and leaves clean slugs alone", () => {
    assert.equal(canonicalizePostSlug("space slug post"), "space-slug-post");
    assert.equal(
      canonicalizePostSlug("cold-weather-travel-aggravate-nerve-pain"),
      "cold-weather-travel-aggravate-nerve-pain",
    );
  });

  it("builds the public blog path from a slug", () => {
    assert.equal(
      blogPathFromPostSlug("wellness-center-visit-to-refocus-health -hoals"),
      `/blog/${WELLNESS_CENTER_POST_SLUG}`,
    );
  });
});

describe("cmsLookupPathsForBlog", () => {
  it("includes the stored typo path when looking up the corrected URL", () => {
    const paths = cmsLookupPathsForBlog(`/blog/${WELLNESS_CENTER_POST_SLUG}`);
    assert.ok(paths.includes(`/blog/${WELLNESS_CENTER_POST_SLUG}`));
    assert.ok(
      paths.includes("/blog/wellness-center-visit-to-refocus-health -hoals"),
    );
  });
});
