import assert from "node:assert/strict";
import test from "node:test";

import { parseCsv } from "../lib/csv.mjs";

void test("parses quoted CSV fields and escaped quotes", () => {
  const rows = parseCsv('#,Singular\n1,"A, Boss"\n2,"The ""Quoted"" Boss"\n');
  assert.equal(rows[0].Singular, "A, Boss");
  assert.equal(rows[1].Singular, 'The "Quoted" Boss');
});

void test("keeps line breaks inside quoted fields", () => {
  const rows = parseCsv('#,Description\r\n1,"First\nSecond"\r\n');
  assert.deepEqual(rows, [{ "#": "1", Description: "First\nSecond" }]);
});
