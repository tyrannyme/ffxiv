import assert from "node:assert/strict";
import { test } from "node:test";

import { getThreadIcon } from "./thread-icons";

void test("a chat has the icon of its topic, or of the one thing it is about", () => {
  assert.equal(getThreadIcon("map"), "/game/icon/55.png");
  assert.equal(getThreadIcon("30412"), "/game/icon/30412.png");
  for (const unknown of [null, "nonsense", "12/../3"])
    assert.equal(getThreadIcon(unknown), "/game/icon/57.png");
});
