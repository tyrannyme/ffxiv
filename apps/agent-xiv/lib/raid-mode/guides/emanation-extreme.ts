import type { EncounterGuide } from "../types";

/**
 * Covers CFC 264 only (Extreme, level synced). Vril discipline, not routine damage, is the
 * meaningful wipe gate; an unsynced group can skip rotations.
 */
export const EMANATION_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "emanation-extreme-en-generated-1",
  dutyId: "cfc:264",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "synced-vril",
  },
  sections: [
    {
      id: "synced-vril",
      order: 10,
      kind: "prep",
      name: "Synced Extreme · Vril",
      cards: [
        {
          id: "synced-extreme-three-vril",
          type: "duty-note",
          placement: "reference",
          when: "Before a synced Extreme pull",
          severity: "wipe-risk",
          command: "Budget all 3 Vril charges for assigned mechanics.",
          see: "The Vril Bubble duty action has three charges",
          detail:
            "This is not normal Emanation: Extreme starts with three charges and restores them only at limited scripted opportunities. An unsynced burn may skip this rotation; if a Vril mechanic resolves, use the action normally.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "lakshmi",
      order: 20,
      kind: "boss",
      name: "Lakshmi",
      watch: {
        enterWhen: [{ type: "target", names: ["Lakshmi"] }],
      },
      cards: [
        {
          id: "chanchala-spend-vril-on-enhanced-hit",
          type: "lead",
          placement: "lead",
          mechanicName: "Chanchala",
          command: "Use Vril for your blue-and-black-flame hit.",
          see: "Blue and black flames engulf Lakshmi",
          detail:
            "Chanchala-enhanced attacks demand Vril from the player they target. Do not spend charges on routine damage: the next mandatory all-party uses are Divine Denial, Divine Desire, and later enhanced raid damage.",
          cues: ["sequence", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki"],
          },
        },
        {
          id: "divine-denial-vril-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Divine Denial",
          command: "Use Vril · Move close to Lakshmi.",
          see: "Lakshmi moves to center during Chanchala",
          detail:
            "Everyone uses Vril. The protected knockback is still enough to ring out a player standing near the platform edge.",
          cues: ["knockback", "raidwide"],
          castActionIds: [9349],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-data"],
          },
        },
        {
          id: "divine-desire-vril-edge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Divine Desire",
          command: "Use Vril · Stay away from Lakshmi.",
          see: "A bleeding puddle appears under Lakshmi",
          detail:
            "This pulls the raid inward. Vril limits the pull and avoids the severe penalty; leave room from the center so the residual draw-in does not drag you through the puddle.",
          cues: ["push", "raidwide"],
          castActionIds: [8523],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-data"],
          },
        },
        {
          id: "divine-doubt-pair-up",
          type: "mechanic",
          placement: "support",
          mechanicName: "Divine Doubt",
          command: "Use Vril · Pair with exactly one player.",
          see: "Lakshmi moves to center after Chanchala",
          detail:
            "Vril only halves the Confused duration. Spread the raid into pairs before control is lost; a stack lets several confused players hit the same person.",
          cues: ["spread", "sequence"],
          castActionIds: [8522],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-data"],
          },
        },
        {
          id: "blissful-spear-refill-vril",
          type: "mechanic",
          placement: "support",
          mechanicName: "Blissful Spear",
          command: "Take a bubble, then leave its AoE.",
          see: "Blue Vril bubbles appear inside large ground AoEs",
          detail:
            "These scripted bubbles refill Vril. Collect one while avoiding the resolving AoE; refill here before the later Chanchala sequence instead of saving an empty action bar.",
          cues: ["sequence"],
          castActionIds: [8532, 8534],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-data"],
          },
        },
        {
          id: "alluring-arm-place-markers",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Alluring Arm",
          command: "Place your marker at an empty edge.",
          see: "Cross columns or circular puddle markers appear",
          detail:
            "Keep column markers separated and stop moving once placed. Put the growing circular puddles beside each other at the edge; Chanchala-enhanced Hand of Beauty also requires Vril from healers.",
          cues: ["lane", "spread"],
          castActionIds: [9352],
          roleNotes: {
            healer: "Use Vril for Chanchala-enhanced Hand of Beauty before placing the puddle.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "pocket-guide",
      title: "Emanation (Extreme)",
      url: "https://ffxiv.guide/sb/sri-lakshmi-extreme",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Emanation (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Emanation_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Datamining: Content Finder, Action, and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
