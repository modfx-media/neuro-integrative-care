import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { authenticatedOrPublished } from "../../collections/access";
import { publicCollectionQuery, selectPublicDoc } from "./public-read";

const draftHome = {
  path: "/",
  title: "Generic homepage",
  _status: "draft" as const,
  layout: [
    { blockType: "heading", text: "NeuroIntegrative Care of Los Gatos" },
    { blockType: "copy", body: "Functional medicine and root-cause investigation in Los Gatos, CA." },
  ],
};

describe("public collection queries", () => {
  it("asks for published rows and does not bypass access", () => {
    assert.deepEqual(publicCollectionQuery(false, { path: { equals: "/" } }), {
      draft: false,
      overrideAccess: false,
      where: {
        and: [{ path: { equals: "/" } }, { _status: { equals: "published" } }],
      },
    });
  });

  it("keeps drafts available in draft mode", () => {
    assert.deepEqual(publicCollectionQuery(true, { path: { equals: "/" } }), {
      draft: true,
      overrideAccess: true,
      where: { path: { equals: "/" } },
    });
  });
});

describe("public render path", () => {
  it("does not let a draft page replace the designed page", () => {
    assert.equal(
      selectPublicDoc(draftHome, { draftMode: false, requiresStatus: true }),
      null,
    );
  });

  it("still shows that draft in live preview", () => {
    assert.equal(
      selectPublicDoc(draftHome, { draftMode: true, requiresStatus: true }),
      draftHome,
    );
  });

  it("keeps a published page", () => {
    const published = { ...draftHome, _status: "published" as const };
    assert.equal(
      selectPublicDoc(published, { draftMode: false, requiresStatus: true })?.title,
      "Generic homepage",
    );
  });

  it("uses designed defaults for an unpublished global", () => {
    assert.equal(
      selectPublicDoc(
        { _status: "draft", navItems: [{ label: "Draft", href: "/draft" }] },
        { draftMode: false, requiresStatus: false },
      ),
      null,
    );
  });

  it("keeps a global that has no draft workflow", () => {
    const header = { navItems: [{ label: "Home", href: "/" }] };
    assert.deepEqual(
      selectPublicDoc(header, { draftMode: false, requiresStatus: false }),
      header,
    );
  });
});

describe("anonymous API access", () => {
  it("limits collection reads to published documents", () => {
    const access = authenticatedOrPublished({
      req: { user: null },
    } as Parameters<typeof authenticatedOrPublished>[0]);
    assert.deepEqual(access, { _status: { equals: "published" } });
  });

  it("lets a logged-in editor read drafts", () => {
    const access = authenticatedOrPublished({
      req: { user: { id: 1 } },
    } as Parameters<typeof authenticatedOrPublished>[0]);
    assert.equal(access, true);
  });
});
