import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import FinalCTA from "../../components/home/FinalCTA";
import ProofCards from "../../components/home/ProofCards";
import { homeDefaults } from "../../content/defaults/home";
import { contentForPath } from "./content-for-path";
import { deepMerge, unwrapCms, wrapCms } from "./deep-merge";

function rendered(node: ReturnType<typeof createElement>) {
  return renderToStaticMarkup(node);
}

describe("designed HTML with empty CMS and with the export applied", () => {
  it("renders the homepage proof and closing CTA the same either way", () => {
    const spec = contentForPath("/");
    assert.ok(spec);
    const merged = deepMerge(spec.content, unwrapCms(wrapCms(spec.content))) as typeof homeDefaults;
    const emptyHtml = rendered(
      createElement("div", null, createElement(ProofCards), createElement(FinalCTA)),
    );
    const filledHtml = rendered(
      createElement(
        "div",
        null,
        createElement(ProofCards, { copy: merged.proof } as never),
        createElement(FinalCTA, { copy: merged.finalCta } as never),
      ),
    );
    assert.equal(filledHtml, emptyHtml);
    assert.match(emptyHtml, /When the workup is right, the results are measurable/);
    assert.match(emptyHtml, /that&#x27;s exactly where we begin|that's exactly where we begin/);
  });

  it("keeps an article's designed copy when the exported draft is merged", () => {
    const spec = contentForPath("/conditions/environmental-toxins/neuropathy-nerve-pain");
    assert.ok(spec);
    const merged = deepMerge(spec.content, unwrapCms(wrapCms(spec.content)));
    assert.equal(JSON.stringify(merged), JSON.stringify(spec.content));
  });
});
