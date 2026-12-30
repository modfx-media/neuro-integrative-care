import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

describe("strict CMS reads", () => {
  it("lets routed-content and sitemap cache misses throw instead of returning empty fallbacks", () => {
    const query = readFileSync(join(here, "query.ts"), "utf8");
    assert.match(query, /return cachedRoutedContent\(normalized\)/);
    assert.doesNotMatch(
      query,
      /withCMS\(\(\) => cachedRoutedContent\(normalized\), null\)/,
    );
    assert.match(query, /return await cachedSitemapEntries\(\)/);
    assert.doesNotMatch(query, /withCMS\(\(\) => cachedSitemapEntries\(\), \[\]\)/);
  });

  it("keeps designed CMS fallbacks on withCMS, which marks the render uncached", () => {
    const listed = readFileSync(join(here, "listed-posts.ts"), "utf8");
    const safe = readFileSync(join(here, "safe.ts"), "utf8");
    assert.match(listed, /withCMS\(\(\) => cachedPublishedPosts\(\)/);
    assert.match(safe, /await markFallbackRenderUncached\(\)/);
  });
});
