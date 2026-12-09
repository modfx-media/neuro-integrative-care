import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import FinalCTA from "../../components/home/FinalCTA";
import ProofCards from "../../components/home/ProofCards";
import { homeDefaults } from "../../content/defaults/home";
import { contentForPath } from "./content-for-path";
import { deepMerge, unwrapCms } from "./deep-merge";

type ExportFile = {
  records: Array<{
    collection: "pages" | "posts";
    sourceUrl: string;
    data: { content?: unknown };
  }>;
};

const exported = JSON.parse(readFileSync("data/content-export.json", "utf8")) as ExportFile;

function rendered(node: ReactNode) {
  return renderToStaticMarkup(node);
}

function contentTree(value: unknown, key = "root"): ReactNode {
  if (typeof value === "string") return createElement("span", { key }, value);
  if (Array.isArray(value)) {
    return createElement(
      "ol",
      { key },
      value.map((item, index) => createElement("li", { key: index }, contentTree(item, String(index)))),
    );
  }
  if (value && typeof value === "object") {
    return createElement(
      "section",
      { key },
      Object.entries(value as Record<string, unknown>).map(([name, nested]) =>
        createElement("div", { key: name }, contentTree(nested, name)),
      ),
    );
  }
  return null;
}

const ONE_URL_PER_TEMPLATE = [
  "/",
  "/conditions/autoimmune-investigation",
  "/conditions/environmental-toxins/neuropathy-nerve-pain",
  "/conditions/environmental-toxins/neuropathy-nerve-pain/los-gatos",
  "/locations/los-gatos",
  "/tools/violet-laser",
  "/tools/violet-laser/los-gatos",
  "/resources/brain-fog-warning-signs",
  "/blog/understanding-dna-testing-for-personalized-wellness",
  "/about/dr-thomas-santucci",
  "/conditions",
  "/how-it-works",
  "/technology",
  "/programs",
  "/programs/virtual",
  "/out-of-town",
  "/locations",
  "/results",
  "/start",
  "/blog",
  "/resources",
  "/brain-assessment",
  "/brain-assessment/complete",
  "/brain-assessment/error",
  "/free-discovery-call",
  "/free-discovery-call/video",
  "/free-discovery-call/thank-you",
];

function mergedFromExport(path: string) {
  const spec = contentForPath(path);
  assert.ok(spec, path);
  const record = exported.records.find((item) => item.sourceUrl === path);
  assert.ok(record, path);
  const stored =
    record.collection === "posts"
      ? record.data.content
      : (record.data.content as Record<string, unknown> | undefined)?.[spec.slot];
  return { spec, merged: deepMerge(spec.content, unwrapCms(stored)) };
}

describe("designed HTML with empty CMS and with the export applied", () => {
  it("renders the homepage proof and closing CTA the same either way", () => {
    const { merged } = mergedFromExport("/");
    const filled = merged as typeof homeDefaults;
    const emptyHtml = rendered(
      createElement("div", null, createElement(ProofCards), createElement(FinalCTA)),
    );
    const filledHtml = rendered(
      createElement(
        "div",
        null,
        createElement(ProofCards, { copy: filled.proof } as never),
        createElement(FinalCTA, { copy: filled.finalCta } as never),
      ),
    );
    assert.equal(filledHtml, emptyHtml);
  });

  for (const path of ONE_URL_PER_TEMPLATE) {
    it(`keeps ${path} identical when its exported draft is applied`, () => {
      const { spec, merged } = mergedFromExport(path);
      assert.equal(rendered(contentTree(merged)), rendered(contentTree(spec.content)));
    });
  }
});
