import assert from "node:assert/strict";
import { test } from "node:test";

import { finishedLength, removeLooseMark } from "./finished-text";

const shown = (text: string, paused = false) => text.slice(0, finishedLength(text, paused));

void test("a paragraph is shown once the next line is blank", () => {
  assert.equal(shown("It opens on Tuesday. It"), "");
  assert.equal(shown("It opens on Tuesday.\n"), "");
  assert.equal(shown("It opens on Tuesday.\n\nBring"), "It opens on Tuesday.\n\n");
});

void test("a heading waits for the text under it", () => {
  assert.equal(shown("Done.\n\n## Where"), "Done.\n\n");
  assert.equal(shown("Done.\n\n## Where\n\n"), "Done.\n\n");
  assert.equal(shown("Done.\n\n## Where\n\nTalk"), "Done.\n\n## Where\n\n");
  assert.equal(shown("## Where\nTalk"), "## Where\n");
  assert.equal(shown("**Where**\n\n"), "");
  assert.equal(shown("**Where**\n\nTalk"), "**Where**\n\n");
});

void test("list items arrive one at a time, each of them whole", () => {
  assert.equal(shown("Bring:\n- a pot"), "Bring:\n");
  assert.equal(shown("- a potion\n-"), "");
  assert.equal(shown("- a potion\n- a m"), "- a potion\n");
  assert.equal(shown("1. Stand back\n   - Say so\n2. W"), "1. Stand back\n   - Say so\n");
});

void test("tables and code are never split", () => {
  const table = "| a | b |\n| --- | --- |\n| 1. | 2. |\n";
  assert.equal(shown(table), "");
  assert.equal(shown(table, true), "");
  assert.equal(shown(`${table}\nThat`), `${table}\n`);
  assert.equal(shown("Use this:\n```\n/ac one\n\n- two. \n"), "Use this:\n");
  assert.equal(shown("```\n/ac one\n\n- two. \n", true), "");
  assert.equal(shown("```\n/ac one\n```\nT"), "```\n/ac one\n```\n");
});

void test("a pause shows whole sentences", () => {
  assert.equal(shown("It opens at 8.5. Bring a", true), "It opens at 8.5.");
  assert.equal(shown("It is **here.** And", true), "It is **here.**");
  assert.equal(shown("It opens at", true), "");
});

void test("what is shown never shrinks while the answer grows", () => {
  const answer =
    "Buy it.\n\n## Where\n\nTalk to them.\n\n- One\n- Two\n\n| a |\n| - |\n| 1 |\n\n```\nx\n```\nEnd.";
  let before = 0;
  for (let length = 0; length <= answer.length; length++) {
    const next = finishedLength(answer.slice(0, length));
    assert.ok(next >= before, answer.slice(0, length));
    before = next;
  }
});

void test("drops the mark of a list item that never came", () => {
  assert.equal(removeLooseMark("Buy these:\n\n- Iron\n- "), "Buy these:\n\n- Iron");
  assert.equal(removeLooseMark("1. Go\n2."), "1. Go");
  assert.equal(removeLooseMark("It costs 2."), "It costs 2.");
  assert.equal(removeLooseMark("- Iron"), "- Iron");
});
