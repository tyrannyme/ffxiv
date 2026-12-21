import assert from "node:assert/strict";
import { test } from "node:test";

import { linkItems } from "./items";
import { removeAppLinks } from "./places";
import type { Node } from "./link-phrases";
import {
  describeLeft,
  describeNext,
  describeStep,
  describeUnlock,
  foldUnlocks,
  readUnlock,
  readUnlocks,
  rowsOf,
  type UnlockStep,
} from "./unlock";

void test("only a duty, quest or job on its own gets a card", () => {
  for (const kind of ["duty", "quest", "job"]) {
    const href = `/unlock/${kind}/42`;
    const link = { type: "element", tagName: "a", properties: { href } };
    const mark = linkItems({});
    mark({ type: "element", tagName: "p", children: [link] });
    assert.deepEqual(readUnlock(link.properties.href), { kind, id: "42", isInline: false });
    mark({ type: "element", tagName: "p", children: [link, { type: "text", value: "." }] });
    assert.deepEqual(readUnlock(link.properties.href), { kind, id: "42", isInline: true });
    assert.equal(removeAppLinks(`See [Moon Harbor](${href}).`), "See Moon Harbor.");
  }
  for (const href of [undefined, "/unlock/item/42", "/unlock/job/name", "/unlock/duty/42/edit"])
    assert.equal(readUnlock(href), undefined);
});

void test("only the levels and kind the game gave appear under the name", () => {
  assert.equal(
    describeUnlock({ name: "Bay", kind: "Alliance Raid", level: 70, itemLevel: 305 }),
    "Alliance Raid, level 70, item level 305",
  );
  assert.equal(describeUnlock({ name: "Bay", level: 50 }), "level 50");
  assert.equal(describeUnlock({ name: "Bay" }), "");
});

void test("names quests, counts the story and says who to see or what to clear", () => {
  assert.equal(describeStep({ kind: "quest", name: "A Sail" }), "A Sail");
  assert.equal(
    describeStep({ kind: "story", name: "A Sail", count: 142 }),
    "142 main story quests",
  );
  assert.equal(describeStep({ kind: "story", name: "A Sail" }), "1 main story quest");
  assert.equal(describeStep({ kind: "person", name: "Moss" }), "Talk to Moss");
  assert.equal(describeStep({ kind: "machine", name: "Old Terminal" }), "Use the Old Terminal");
  assert.equal(describeStep({ kind: "duty", name: "Bay" }), "Clear Bay");
});

void test("folds the middle and keeps the same rows as earlier quests disappear", () => {
  const steps = Array.from(
    { length: 19 },
    (_, i): UnlockStep => ({ kind: "quest", name: `Step ${i % 8}` }),
  );
  const { rows, hidden } = rowsOf(steps, false);
  assert.equal(hidden, 14);
  assert.deepEqual(
    rows.map((r) => r.number),
    [1, 2, 3, 4, 19],
  );
  assert.equal(rowsOf(steps.slice(0, 8), false).rows.length, 8);
  const all = rowsOf(steps, true).rows.map((r) => r.key);
  assert.equal(new Set(all).size, 19);
  assert.deepEqual(
    rowsOf(steps.slice(1), true).rows.map((r) => r.key),
    all.slice(1),
  );
});

const text = (value: string): Node => ({ type: "text", value });
const element = (tagName: string, children: Node[], href?: string): Node => ({
  type: "element",
  tagName,
  properties: href ? { href } : {},
  children,
});
const read = (node: Node): string =>
  node.tagName === "br" ? "/" : (node.value ?? node.children?.map(read).join("") ?? "");

void test("a card right under its words doesn't need an empty line", () => {
  for (const line of [[element("br", []), text("\n")], [text("\n")]]) {
    const tree = element("div", [
      element("p", [
        text("Two quests."),
        ...line,
        element("a", [text("Moon Harbor")], "/item/42"),
        ...line,
        text("Then rest."),
        element("br", []),
        text("Or not."),
      ]),
    ]);
    linkItems({})(tree);
    assert.deepEqual(tree.children?.map(read), [
      "Two quests.",
      "Moon Harbor",
      "Then rest./Or not.",
    ]);
    assert.equal(tree.children?.[1].children?.[0].properties?.href, "/item/42");
  }
});

void test("a paragraph without a card of its own keeps its lines", () => {
  const link = element("a", [text("Moon Harbor")], "/unlock/duty/42");
  const words = element("p", [text("See\n"), link, text(" first.")]);
  const tree = element("div", [words]);
  linkItems({})(tree);
  assert.equal(tree.children?.[0], words);
  assert.equal(link.properties?.href, "/unlock/duty/42/inline");
});

void test("a list of things to unlock becomes one card, and another list stays a list", () => {
  const pick = (href: string, name: string, why: string) =>
    element("li", [element("a", [text(name)], href), text(why)]);
  const list = () => [
    pick("/unlock/quest/7", "Moon Harbor", ": Free tea."),
    pick("/unlock/duty/9", "Toad Keep", ""),
  ];
  const tree = element("div", [
    element("ul", list()),
    element("ul", [...list(), element("li", [text("Bread")])]),
  ]);
  linkItems({})(tree);
  assert.deepEqual(readUnlocks(tree.children?.[0].properties?.href as string), [
    "quest/7",
    "duty/9",
  ]);
  assert.deepEqual(tree.children?.[0].children?.[0].children?.map(read), [
    "Moon Harbor",
    "Free tea.",
  ]);
  assert.equal(tree.children?.[1].tagName, "ul");
  for (const href of [undefined, "/unlocks/quest/7,", "/unlocks/item/7", "/unlock/quest/7"])
    assert.equal(readUnlocks(href), undefined);
});

void test("large cards become rows when there are several", () => {
  const one = "Go.  \n[Moon Harbor](/unlock/quest/7)";
  assert.equal(foldUnlocks(one), one);
  assert.equal(
    foldUnlocks(`${one}\n\nSee [this](/unlock/duty/8) too.\n[Toad Keep](/unlock/duty/9)`),
    "Go.  \n[Moon Harbor](/unlocks/quest/7)\n\nSee [this](/unlock/duty/8) too.\n[Toad Keep](/unlocks/duty/9)",
  );
});

void test("a row says how far it is and what comes first", () => {
  const steps: UnlockStep[] = [
    {
      kind: "story",
      name: "A Sail",
      count: 3,
      person: "Moss",
      place: { zone: "Moon Harbor", x: 1, y: 2 },
    },
    { kind: "quest", name: "Tea" },
  ];
  assert.deepEqual(describeLeft({ name: "Bay", steps }), { count: 4, label: "quests left" });
  assert.deepEqual(describeLeft({ name: "Bay", steps: [{ kind: "duty", name: "Keep" }] }), {
    count: 1,
    label: "step left",
  });
  assert.deepEqual(describeNext({ name: "Bay", steps }), {
    label: "Next",
    name: "A Sail",
    note: "Moss in Moon Harbor",
  });
  assert.equal(
    describeNext({ name: "Bay", steps: [{ ...steps[1], isStarted: true }] })?.label,
    "In your journal",
  );
  assert.deepEqual(
    describeNext({ name: "Bay", needs: [{ title: "Level 70", isDone: false }], steps }),
    { label: "First", name: "Level 70", note: undefined },
  );
});
