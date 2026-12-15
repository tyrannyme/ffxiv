import assert from "node:assert/strict";
import { test } from "node:test";

import { stepHistory } from "./message-history";

const sent = ["first", "second"];

void test("goes back through what was sent, and stays at the first", () => {
  const last = stepHistory(sent, undefined, "", -1);
  assert.deepEqual(last, { position: { index: 1, text: "second" }, text: "second" });
  const first = stepHistory(sent, last?.position, "second", -1);
  assert.equal(first?.text, "first");
  assert.equal(stepHistory(sent, first?.position, "first", -1), undefined);
});

void test("goes forward to an empty composer again", () => {
  assert.equal(stepHistory(sent, { index: 0, text: "first" }, "first", 1)?.text, "second");
  assert.deepEqual(stepHistory(sent, { index: 1, text: "second" }, "second", 1), { text: "" });
});

void test("leaves a text that the player wrote or changed alone", () => {
  assert.equal(stepHistory(sent, undefined, "mine", -1), undefined);
  assert.equal(stepHistory(sent, { index: 1, text: "second" }, "second!", -1), undefined);
  assert.equal(stepHistory(sent, undefined, "", 1), undefined);
  assert.equal(stepHistory([], undefined, "", -1), undefined);
});
