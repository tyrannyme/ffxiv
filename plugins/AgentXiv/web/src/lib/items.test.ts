import assert from "node:assert/strict";
import { test } from "node:test";

import { Items, linkItems, readItem } from "./items";
import type { Node } from "./link-phrases";

const items = new Items({
  items: {
    Potion: [1, 10, 0, 1, 0],
    "Moon Axe": [2, 20, 665, 0, 0],
    "Moon Axe of the Tide": [3, 30, 700, 0, 0],
    "Sailor's Cane": [4, 40, 90, 0, 0],
    "Grade 2 Tonic": [5, 50, 0, 1, 0],
    "Moon Knight": [6, 60, 0, 1, 1],
  },
  kinds: ["Marauder’s Arm", "Medicine"],
});
const found = (text: string) =>
  items.findAll(text).map(({ end, item, start }) => [text.slice(start, end), item.id]);

void test("finds whole names, the longest first, and leaves single words alone", () => {
  assert.deepEqual(found("Take the Moon Axe of the Tide, a Potion and the Moon Axe."), [
    ["Moon Axe of the Tide", 3],
    ["Moon Axe", 2],
  ]);
  assert.deepEqual(found("Your Sailor’s Cane (Grade 2 Tonic) isn't a moon axe"), [
    ["Sailor’s Cane", 4],
    ["Grade 2 Tonic", 5],
  ]);
  assert.deepEqual(found("The Moon Axe's stats"), [["Moon Axe", 2]]);
  assert.deepEqual(found("9 Moon Axes of the Tide"), [["Moon Axes of the Tide", 3]]);
  assert.deepEqual(found("a Moon Axel, the Moon, Axe, a Moon Knight"), []);
});

void test("knows an item by name and number", () => {
  assert.deepEqual(items.find("Moon Axe"), {
    id: 2,
    isShared: false,
    itemLevel: 665,
    kind: "Marauder’s Arm",
    name: "Moon Axe",
    picture: "/game/icon/20.png",
  });
  assert.equal(items.find(5)?.itemLevel, undefined);
});

const words = (value: string): Node => ({ type: "text", value });
const element = (tagName: string, ...children: Node[]): Node => ({
  children,
  tagName,
  type: "element",
});
const link = (href: string, text: string): Node => ({
  ...element("a", words(text)),
  properties: { href },
});
/** The tree in one line, with `[name]` for an item in the text and `{…}` around a row. */
const read = (node: Node): string => {
  if (node.value !== undefined) return node.value;
  const inside = (node.children ?? []).map(read).join("");
  const name = (node.properties?.className as string[] | undefined)?.[0];
  if (name === "sr-only") return "";
  if (name === "item-row") return `{${inside}}`;
  if (node.tagName !== "a") return inside;
  return readItem(node.properties?.href as string)?.isInline ? `[${inside}]` : `<${inside}>`;
};
const shown = (...nodes: Node[]) => {
  const tree = element("p", ...nodes);
  linkItems({ items })(tree);
  return read(tree);
};

void test("puts three or more that follow each other in a row", () => {
  assert.equal(
    shown(words("Old ones: Moon Axe, Sailor's Cane, and Grade 2 Tonic. Keep the rest.")),
    "Old ones: {[Moon Axe][Sailor's Cane][Grade 2 Tonic]}Keep the rest.",
  );
  assert.equal(
    shown(words("Moon Axe and Sailor's Cane stay.")),
    "[Moon Axe] and [Sailor's Cane] stay.",
  );
});

void test("makes a card only of a link with a line of its own", () => {
  assert.equal(shown(link("/item/2", "Moon Axe")), "<Moon Axe>");
  assert.equal(shown(words("Get "), link("/item/2", "Moon Axe")), "Get [Moon Axe]");
  assert.equal(shown(link("/craft/2/3", "Moon Axe")), "<Moon Axe>");
  assert.equal(shown(words("Make "), link("/craft/2/3", "Moon Axe")), "Make [Moon Axe]");
  assert.equal(shown(element("strong", words("Moon Axe"))), "[Moon Axe]");
});
