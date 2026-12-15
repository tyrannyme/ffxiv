import type { EncounterGuide } from "../types";

/**
 * Covers Eden's Gate: Descent (normal / E2N). The durable normal-mode cues are marker, telegraph,
 * and arena-state based; no cast-bar cue is published pending live confirmation.
 */
export const EDENS_GATE_DESCENT_GUIDE = {
  schemaVersion: 3,
  id: "edens-gate-descent-en-generated-1",
  dutyId: "cfc:684",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "voidwalker",
      order: 10,
      kind: "boss",
      name: "Voidwalker",
      bossNameId: 8382,
      watch: {
        enterWhen: [{ type: "target", names: ["Voidwalker"], nameIds: [8382] }],
      },
      cards: [
        {
          id: "spell-in-waiting",
          type: "lead",
          placement: "lead",
          mechanicName: "Spell-in-Waiting",
          command: "Keep the original assignment; execute only when its countdown ends.",
          see: "A mechanic marker changes to a clock, then counts down",
          detail:
            "The delayed marker does not resolve at the usual time. Keep its spread, stack, or gaze assignment in mind while handling the next mechanic; the five-second countdown is the execution cue.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "game8", "prima"],
          },
        },
        {
          id: "doomvoid-and-nyx",
          type: "mechanic",
          placement: "support",
          mechanicName: "Doomvoid + Nyx",
          command: "Dodge the telegraph, then dodge the moving Nyx.",
          see: "A full line or donut resolves, followed by Nyx demons",
          detail:
            "Guillotine is a line through Voidwalker; Slicer is a donut with the hitbox safe. Nyx spawn after either attack and travel across the arena, so do not re-enter their path after the first dodge.",
          cues: ["lane", "donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "game8", "prima"],
          },
        },
        {
          id: "hand-of-erebos",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hand of Erebos",
          command: "Get beside the Hand, or use knockback immunity.",
          see: "A giant hand and arena-wide directional arrows appear",
          detail:
            "Position close enough to the Hand that its push carries you across the platform, not off it. Keep the lethal edge in mind while this overlaps Nyx or other delayed mechanics.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "game8", "prima"],
          },
        },
        {
          id: "punishing-ray",
          type: "mechanic",
          placement: "support",
          mechanicName: "Punishing Ray",
          command: "Put one player in each purple circle.",
          see: "Purple circles appear with descending meteors",
          detail:
            "Soak the circles before returning for any delayed stack. Prioritize safe knockback positioning first when the circles overlap Hand of Erebos.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "prima", "lodestone"],
          },
        },
        {
          id: "shadoweye",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Shadoweye",
          command: "Face away from the eye-marked player.",
          see: "One player gains the gaze marker",
          detail:
            "The marked player should face away from the group. If the marker is delayed, turn away when its countdown resolves rather than when it first appears.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "game8", "prima"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "Eden's Gate: Descent",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Descent",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "E2 Raid Guide (Normal)",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/468236",
      kind: "article",
      author: "Game8 FFXIV Walkthrough Team",
      revision: "Updated 2024-08-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers – Eden's Gate: Descent Guide",
      url: "https://primagames.com/gaming/final-fantasy-14-shadowbringers-eden-descent-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2019-08-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone",
      title: "Condensed Raid Guides VIII: YoRHa + Eden",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4293081",
      kind: "community",
      author: "Tiercel Noire",
      revision: "Patch 5.3",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
