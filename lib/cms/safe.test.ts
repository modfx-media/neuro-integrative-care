import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  isNextProductionBuild,
  markFallbackRenderUncached,
  withCMS,
} from "./safe";

const here = dirname(fileURLToPath(import.meta.url));

describe("CMS fallback cache safety", () => {
  const originalPhase = process.env.NEXT_PHASE;

  afterEach(() => {
    if (originalPhase === undefined) delete process.env.NEXT_PHASE;
    else process.env.NEXT_PHASE = originalPhase;
  });

  it("returns the live value when the cached read succeeds", async () => {
    assert.equal(await withCMS(async () => "live", "fallback"), "live");
  });

  it("returns the designed fallback during next build without requiring a request", async () => {
    process.env.NEXT_PHASE = "phase-production-build";
    assert.equal(isNextProductionBuild(), true);
    assert.equal(
      await withCMS(async () => {
        throw new Error("database unreachable");
      }, "fallback"),
      "fallback",
    );
    await markFallbackRenderUncached();
  });

  it("calls connection() on the runtime fallback path so the render is not stored", async () => {
    delete process.env.NEXT_PHASE;
    await assert.rejects(
      () =>
        withCMS(async () => {
          throw new Error("database unreachable");
        }, "fallback"),
      /connection|request|dynamic|static/i,
    );
  });

  it("keeps connection() on the fallback helper used by CMS and reviews", () => {
    const safe = readFileSync(join(here, "safe.ts"), "utf8");
    const reviews = readFileSync(join(here, "../google-reviews.ts"), "utf8");
    assert.match(safe, /await connection\(\)/);
    assert.match(safe, /markFallbackRenderUncached/);
    assert.match(reviews, /markFallbackRenderUncached/);
    assert.match(reviews, /throw new Error/);
  });
});
