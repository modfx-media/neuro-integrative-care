import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { collectPagePaths, collectPostPaths } from "./revalidate-paths";

describe("page revalidation paths", () => {
  it("includes the current path and the previous path", () => {
    assert.deepEqual(
      collectPagePaths({ path: "/programs" }, { path: "/programs-old" }),
      ["/programs", "/programs-old"],
    );
  });

  it("normalizes the homepage path", () => {
    assert.deepEqual(collectPagePaths({ path: "/" }, { path: "" }), ["/"]);
  });
});

describe("post revalidation paths", () => {
  it("includes doc path, previous path, and both slugs", () => {
    assert.deepEqual(
      collectPostPaths(
        { path: "/blog/new-slug", slug: "new-slug" },
        { path: "/blog/old-slug", slug: "old-slug" },
      ),
      ["/blog/new-slug", "/blog/old-slug"],
    );
  });
});
