import assert from "node:assert/strict";
import test from "node:test";

import { getEtroBisForJob } from "../etro";

void test("Etro names use safe fallbacks for malformed upstream fields", async (t) => {
  t.mock.method(globalThis, "fetch", (url: string) => {
    if (url.endsWith("/api/jobs/")) {
      return Promise.resolve(Response.json([{ id: 21, abbrev: "WAR", name: "Warrior" }]));
    }
    if (url.endsWith("/api/gearsets/bis/")) {
      return Promise.resolve(
        Response.json([
          { id: "test-gearset", jobAbbrev: "WAR", name: { unexpected: true }, weapon: 123 },
        ]),
      );
    }
    if (url.endsWith("/api/gearsets/test-gearset/")) {
      return Promise.resolve(
        Response.json({
          id: "test-gearset",
          jobAbbrev: "WAR",
          name: null,
          weapon: 123,
        }),
      );
    }
    if (url.endsWith("/api/equipment/123/")) {
      return Promise.resolve(Response.json({ name: { unexpected: true }, itemLevel: 100 }));
    }
    throw new Error(`Unexpected request: ${url}`);
  });

  const result = await getEtroBisForJob({
    job: "WAR",
    nameFilter: "missing",
    signal: AbortSignal.timeout(1_000),
  });
  assert.equal(result.gearsets[0]?.id, "test-gearset");
  assert.equal(result.gearsets[0]?.name, "BiS");
  assert.equal(result.gearsets[0]?.weaponName, "Item 123");
  assert.equal(result.gearsets[0]?.slots[0]?.itemLevel, 100);
});
