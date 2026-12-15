import assert from "node:assert/strict";
import { test } from "node:test";

import {
  findPlaces,
  flagAddress,
  linkPlaces,
  readFlag,
  readPlaceName,
  removeAppLinks,
  repairFlagLinks,
  Zones,
} from "./places";

const zones = new Zones([
  "Radz-at-Han",
  "Old Sharlayan",
  "Ul'dah - Steps of Nald",
  "Southern Thanalan",
  "Thanalan",
  "Garlemald",
  "Solution Nine",
  "Mist",
]);
const found = (text: string) =>
  findPlaces(text, zones).map(({ end, spot, start }) => [
    text.slice(start, end),
    spot.zone,
    spot.x,
    spot.y,
  ]);

const words = (value: string) => ({ type: "text", value });
const element = (tagName: string, ...children: object[]) => ({
  children,
  tagName,
  type: "element",
});
const read = (node: any): string => node.value ?? node.children.map(read).join("");
const readName = (text: string) => readPlaceName(text, "Radz-at-Han");

void test("a person, a zone and coordinates are one phrase", () => {
  const phrases: [string, string][] = [
    [
      "Go to Cihanti in Radz-at-Han (X: 10.8, Y: 10.4).",
      "Cihanti in Radz-at-Han (X: 10.8, Y: 10.4)",
    ],
    ["Visit Cihanti in Radz-at-Han (10.8, 10.4).", "Cihanti in Radz-at-Han (10.8, 10.4)"],
    ["Cihanti (Radz-at-Han, X: 10.8, Y: 10.4) has it.", "Cihanti (Radz-at-Han, X: 10.8, Y: 10.4)"],
    ["It is in Radz-at-Han at X 10.8, Y 10.4.", "Radz-at-Han at X 10.8, Y 10.4"],
    ["It is at (x10.8, y10.4) in Radz-at-Han now.", "(x10.8, y10.4) in Radz-at-Han"],
  ];
  for (const [text, phrase] of phrases)
    assert.deepEqual(found(text), [[phrase, "Radz-at-Han", 10.8, 10.4]], text);
});

void test("the longer name of a zone wins, and its apostrophe can be a curly one", () => {
  assert.equal(found("Southern Thanalan (23.3, 14.2)")[0]?.[1], "Southern Thanalan");
  assert.equal(found("Ul’dah - Steps of Nald (9, 8)")[0]?.[1], "Ul'dah - Steps of Nald");
});

void test("several places each have their own", () => {
  assert.deepEqual(
    found("Nodes in Garlemald: (12.1, 30), then (14, 5.5), and one in Old Sharlayan (5, 9)."),
    [
      ["(12.1, 30)", "Garlemald", 12.1, 30],
      ["(14, 5.5)", "Garlemald", 14, 5.5],
      ["Old Sharlayan (5, 9)", "Old Sharlayan", 5, 9],
    ],
  );
});

void test("coordinates without a zone that we know stay plain", () => {
  assert.deepEqual(found("Go to (10.8, 10.4)."), []);
  assert.deepEqual(found("From Mist go to the Goblin Cellar (10.8, 10.4)."), []);
  assert.deepEqual(found("Radz-at-Han has 10, 12 and 14."), []);
  assert.deepEqual(found("Radz-at-Han (2021, 12)"), []);
});

void test("an address finds its zone, and a made-up one doesn't", () => {
  const spot = { x: 9.1, y: 8, zone: "Ul'dah - Steps of Nald" };
  assert.deepEqual(readFlag(flagAddress(spot), zones), spot);
  assert.deepEqual(readFlag("/flag/Uldah-Steps-of-Nald/9.1/8", zones), spot);
  assert.equal(readFlag("/flag/Nowhere/9.1/8", zones), "unknown");
  assert.equal(readFlag("/flag/Mist", zones), "unknown");
  assert.equal(readFlag("/item/5", zones), undefined);
  const pier = new Zones(["Wolves' Den Pier"]);
  assert.deepEqual(readFlag("/flag/Wolves%27%20Den%20Pier/4.4/6.0", pier), {
    x: 4.4,
    y: 6,
    zone: "Wolves' Den Pier",
  });
});

void test("copying leaves the plain words", () => {
  assert.equal(
    removeAppLinks(
      "See [Cihanti in Radz-at-Han (X: 10.8, Y: 10.4)](/flag/Radz-at-Han/10.8/10.4), [Axe](/item/5).",
    ),
    "See Cihanti in Radz-at-Han (X: 10.8, Y: 10.4), Axe.",
  );
  assert.equal(repairFlagLinks("[a](/flag/Old Sharlayan/5/9)"), "[a](/flag/Old-Sharlayan/5/9)");
});

void test("links go around bold words, into list items and across a table's row", () => {
  const tree = element(
    "div",
    element(
      "p",
      words("Ask "),
      element("strong", words("Cihanti")),
      words(" in Radz-at-Han (10.8, 10.4)."),
    ),
    element("li", element("strong", words("First: Garlemald (3, 4) now")), words(" ok")),
    element(
      "tr",
      element("td", words("Solution Nine")),
      element("td", words("8.6, 13.6")),
      element("td", words("X 8.6, Y 13.6")),
    ),
    element("p", element("code", words("Mist (3, 4)"))),
  );
  linkPlaces({ zones })(tree as never);
  const links: string[] = [];
  const walk = (node: any) => {
    if (node.tagName === "a") links.push(`${read(node)} → ${node.properties.href}`);
    node.children?.forEach(walk);
  };
  walk(tree);
  assert.deepEqual(links, [
    "Cihanti in Radz-at-Han (10.8, 10.4) → /flag/Radz-at-Han/10.8/10.4",
    "Garlemald (3, 4) → /flag/Garlemald/3/4",
    "X 8.6, Y 13.6 → /flag/Solution-Nine/8.6/13.6",
  ]);
  assert.equal(read(tree.children[0]), "Ask Cihanti in Radz-at-Han (10.8, 10.4).");
});

void test("the words of a place leave its coordinates out, unless nothing else tells it apart", () => {
  assert.equal(readName("Cihanti in Radz-at-Han (X: 10.8, Y: 10.4)"), "Cihanti in Radz-at-Han");
  assert.equal(readName("Cihanti (Radz-at-Han, X: 10.8, Y: 10.4)"), "Cihanti (Radz-at-Han)");
  assert.equal(readName("Cihanti in Radz-at-Han at X 10.8, Y 10.4"), "Cihanti in Radz-at-Han");
  assert.equal(readName("the second node (10.8, 10.4)"), "the second node");
  assert.equal(readName("Cihanti"), "Cihanti");
  assert.equal(readName("Radz-at-Han (X: 10.8, Y: 10.4)"), undefined);
  assert.equal(readName("(10.8, 10.4)"), undefined);
});
