import assert from "node:assert/strict";
import test from "node:test";

import { linkItems } from "./items";
import type { Node } from "./link-phrases";
import { removeAppLinks } from "./places";
import { gatherStory, readStory } from "./story";

const text = (value: string): Node => ({ type: "text", value });
const element = (tagName: string, children: Node[], href?: string): Node => ({
  type: "element",
  tagName,
  properties: href ? { href } : {},
  children,
});
const event = (id: number, title: string, told: string) =>
  element("li", [element("a", [text(title)], `/story/${id}`), text(told)]);
const read = (node: Node): string => node.value ?? node.children?.map(read).join("") ?? "";

void test("a list of events becomes one card", () => {
  const list = element("ul", [
    text("\n"),
    event(7, "You set out", ": The road was long."),
    element("li", [
      text("\n"),
      element("p", [
        element("strong", [element("a", [text("You arrived")], "/story/9")]),
        text(" — At last."),
      ]),
    ]),
  ]);
  const card = gatherStory(list);
  assert.deepEqual(readStory(card?.properties?.href as string), [7, 9]);
  assert.deepEqual(
    card?.children?.map((one) => one.children?.map(read)),
    [
      ["You set out", "The road was long."],
      ["You arrived", "At last."],
    ],
  );
});

void test("an event on its own is a card, and in a sentence only words", () => {
  const link = () => element("a", [text("You set out")], "/story/7");
  const tree = element("div", [
    element("p", [link()]),
    element("p", [text("Since "), link(), text(", it rained.")]),
  ]);
  linkItems({})(tree);
  assert.deepEqual(
    tree.children?.map(({ tagName }) => tagName),
    ["a", "p"],
  );
  assert.equal(tree.children?.[1].children?.[1].tagName, "span");
});

void test("another list stays a list", () => {
  assert.equal(
    gatherStory(element("ul", [event(7, "You set out", ""), element("li", [text("Bread")])])),
    undefined,
  );
  assert.equal(gatherStory(element("ul", [])), undefined);
});

void test("the events are words outside of the page", () => {
  assert.equal(
    removeAppLinks("- [You set out](/story/7): The road was long."),
    "- You set out: The road was long.",
  );
});
