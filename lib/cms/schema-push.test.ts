import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { payloadSchemaPushEnabled } from "./schema-push";

describe("payload schema push", () => {
  it("stays off unless PAYLOAD_PUSH=true", () => {
    assert.equal(payloadSchemaPushEnabled({}), false);
    assert.equal(payloadSchemaPushEnabled({ PAYLOAD_PUSH: "false" }), false);
    assert.equal(payloadSchemaPushEnabled({ PAYLOAD_PUSH: "1" }), false);
    assert.equal(payloadSchemaPushEnabled({ PAYLOAD_PUSH: "true" }), true);
  });

  it("stays off on Vercel even when opted in", () => {
    assert.equal(
      payloadSchemaPushEnabled({ PAYLOAD_PUSH: "true", VERCEL: "1" }),
      false,
    );
    assert.equal(payloadSchemaPushEnabled({ VERCEL: "1" }), false);
  });
});
