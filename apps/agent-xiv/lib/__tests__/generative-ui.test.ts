import assert from "node:assert/strict";
import test from "node:test";

import {
  normalizeGenerativeUiSpec,
  presentUiInputSchema,
  uiDraftInputSchema,
} from "../generative-ui/catalog";
import { prepareGenerativeUiDraft } from "../generative-ui/validation";

void test("normalizes component defaults before a spec reaches the client", () => {
  const input = uiDraftInputSchema.parse({
    summary: "A small normalized interface.",
    spec: {
      root: "root",
      elements: {
        card: {
          children: ["copy"],
          props: { title: "Story" },
          type: "Card",
          visible: true,
        },
        copy: {
          children: [],
          props: { text: "Continue the main scenario." },
          type: "Text",
          visible: true,
        },
        root: {
          children: ["card"],
          props: {},
          type: "Flow",
          visible: true,
        },
      },
    },
  });

  const normalized = normalizeGenerativeUiSpec(input.spec);
  assert.deepEqual(normalized.issues, []);
  assert.deepEqual(normalized.spec.elements.root?.props, { gap: "default" });
  assert.deepEqual(normalized.spec.elements.card?.props, {
    emphasis: "default",
    iconAssetId: null,
    subtitle: null,
    title: "Story",
  });
  assert.deepEqual(normalized.spec.elements.copy?.props, {
    style: "body",
    text: "Continue the main scenario.",
    tone: "default",
  });
});

void test("normalizes an atomic visual list without manual layout nodes", () => {
  const input = uiDraftInputSchema.parse({
    summary: "A compact raid marker legend.",
    spec: {
      root: "VisualList",
      elements: {
        legend: {
          children: [],
          props: {
            items: [
              { icon: { assetId: "actor:tank", alt: "Tank" }, title: "Tank" },
              { icon: { assetId: "shape:ff-stack", alt: "Stack" }, title: "Stack" },
              { icon: { assetId: "marker:eye", alt: "Gaze" }, title: "Gaze" },
            ],
          },
          type: "VisualList",
          visible: true,
        },
      },
    },
  });

  const normalized = normalizeGenerativeUiSpec(input.spec);
  assert.deepEqual(normalized.issues, []);
  assert.equal(normalized.spec.root, "legend");
  assert.deepEqual(normalized.spec.elements.legend?.props, {
    items: [
      {
        badges: [],
        description: null,
        facts: [],
        icon: { alt: "Tank", assetId: "actor:tank" },
        meta: null,
        title: "Tank",
      },
      {
        badges: [],
        description: null,
        facts: [],
        icon: { alt: "Stack", assetId: "shape:ff-stack" },
        meta: null,
        title: "Stack",
      },
      {
        badges: [],
        description: null,
        facts: [],
        icon: { alt: "Gaze", assetId: "marker:eye" },
        meta: null,
        title: "Gaze",
      },
    ],
    layout: "auto",
    subtitle: null,
    title: null,
  });
});

void test("preserves player-facing ability timing instead of dropping natural fields", () => {
  const input = uiDraftInputSchema.parse({
    summary: "A Warrior defensive guide.",
    spec: {
      root: "AbilityGuide",
      elements: {
        guide: {
          children: [],
          props: {
            entries: [
              {
                title: "Holmgang",
                icon: { assetId: "game:266" },
                role: "Invulnerability",
                description: "HP cannot fall below 1 during the effect.",
                whenToPress: "Just before lethal damage resolves.",
                watchFor: "Healing is still required afterward.",
              },
              {
                title: "Bloodwhetting",
                icon: { assetId: "game:2569" },
                role: "Short mitigation",
                description: "Reduces damage and heals from landed weaponskills.",
                whenToPress: "Before sustained incoming hits while attacking.",
              },
            ],
            subtitle: "Match the cooldown to the danger.",
            title: "WAR defensives",
          },
          type: "AbilityGuide",
          visible: true,
        },
      },
    },
  });

  const normalized = normalizeGenerativeUiSpec(input.spec);
  assert.deepEqual(normalized.issues, []);
  assert.equal(normalized.spec.root, "guide");
  const guide = normalized.spec.elements.guide;
  assert.ok(guide);
  assert.equal(
    (guide.props as { entries: Array<{ whenToPress: string }> }).entries[0]?.whenToPress,
    "Just before lethal damage resolves.",
  );
});

void test("returns actionable field paths for an invalid ability shape", () => {
  const input = uiDraftInputSchema.parse({
    summary: "An invalid ability guide.",
    spec: {
      root: "guide",
      elements: {
        guide: {
          children: [],
          props: {
            entries: [
              {
                description: "Survive lethal damage.",
                icon: { assetId: "game:266" },
                timing: "Before the hit.",
                title: "Holmgang",
              },
              {
                description: "Short mitigation.",
                icon: { assetId: "game:2569" },
                timing: "Before repeated hits.",
                title: "Bloodwhetting",
              },
            ],
            title: "WAR defensives",
          },
          type: "AbilityGuide",
          visible: true,
        },
      },
    },
  });

  const normalized = normalizeGenerativeUiSpec(input.spec);
  assert.equal(normalized.issues.length, 1);
  assert.match(normalized.issues[0] ?? "", /entries\.0.*timing/i);
  assert.match(normalized.issues[0] ?? "", /use when or whenToPress instead of timing/i);
});

void test("rejects market fields that would otherwise disappear from the rendered answer", () => {
  const input = uiDraftInputSchema.parse({
    summary: "A current market snapshot.",
    spec: {
      root: "market",
      elements: {
        market: {
          children: [],
          props: {
            fetchedAt: "2026-08-11T12:02:48.469Z",
            freshness: "fresh",
            item: "Grade 4 Gemdraught of Strength",
            listings: [
              {
                hq: true,
                pricePerUnit: "3,413 gil",
                quantity: 99,
                retainer: "Ignored field",
                total: "337,887 gil",
                world: "Faerie",
              },
            ],
            sourceUrl: "https://universalis.app/market/49234",
            summary: [{ detail: "HQ", label: "Cheapest per unit", value: "3,413 gil" }],
            worldOrDc: "Aether",
          },
          type: "MarketBoard",
          visible: true,
        },
      },
    },
  });

  const normalized = normalizeGenerativeUiSpec(input.spec);
  assert.equal(normalized.issues.length, 1);
  assert.match(normalized.issues[0] ?? "", /retainer/i);
  assert.match(normalized.issues[0] ?? "", /not part of the player-facing MarketBoard listing/i);
});

void test("issues a deterministic receipt that gates the commit input", () => {
  const draft = uiDraftInputSchema.parse({
    summary: "A compact mechanic legend.",
    spec: {
      root: "legend",
      elements: {
        legend: {
          children: [],
          props: {
            items: [
              { icon: { assetId: "actor:tank" }, title: "Tank" },
              { icon: { assetId: "shape:ff-stack" }, title: "Stack" },
            ],
          },
          type: "VisualList",
          visible: true,
        },
      },
    },
  });

  const first = prepareGenerativeUiDraft(draft.summary, draft.spec);
  const second = prepareGenerativeUiDraft(draft.summary, draft.spec);
  assert.equal(first.receipt, second.receipt);
  assert.match(first.receipt, /^ui-v1:[a-f0-9]{64}$/);
  assert.equal(presentUiInputSchema.safeParse({ ...draft, receipt: first.receipt }).success, true);
  assert.equal(presentUiInputSchema.safeParse({ ...draft, receipt: "made-up" }).success, false);
});
