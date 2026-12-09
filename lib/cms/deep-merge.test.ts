import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { deepMerge, unwrapCms, wrapCms } from "./deep-merge";

const defaults = {
  h1: "Root-Cause Care, Right Here in Los Gatos",
  intro: "Our clinic sits on Santa Cruz Ave.",
  going: {
    heading: "What's going on",
    paragraphs: ["First paragraph.", "Second paragraph."],
  },
  faqs: [
    { question: "How long?", answer: "It depends on the workup." },
    { question: "Is it drug-free?", answer: "Yes." },
  ],
};

describe("deepMerge", () => {
  it("keeps defaults when the CMS value is empty", () => {
    assert.equal(deepMerge(defaults, null), defaults);
    assert.equal(deepMerge(defaults, {}), defaults);
    assert.equal(
      deepMerge(defaults, { h1: "", intro: "   ", going: { heading: "", paragraphs: [] }, faqs: [] }),
      defaults,
    );
  });

  it("replaces one field and keeps the rest", () => {
    const merged = deepMerge(defaults, { h1: "A new headline" });
    assert.equal(merged.h1, "A new headline");
    assert.equal(merged.intro, defaults.intro);
    assert.deepEqual(merged.faqs, defaults.faqs);
  });

  it("merges a FAQ answer without dropping the other FAQ", () => {
    const merged = deepMerge(defaults, {
      faqs: [{ question: "", answer: "Usually several visits." }],
    });
    assert.equal(merged.faqs[0].question, "How long?");
    assert.equal(merged.faqs[0].answer, "Usually several visits.");
    assert.deepEqual(merged.faqs[1], defaults.faqs[1]);
  });

  it("round-trips string arrays through Payload's value rows", () => {
    const wrapped = wrapCms(defaults);
    const unwrapped = unwrapCms(wrapped);
    assert.deepEqual(deepMerge(defaults, unwrapped), defaults);
  });
});
