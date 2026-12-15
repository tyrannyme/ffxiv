import type { EncounterGuide } from "../types";

/**
 * Covers Eden's Promise: Umbra (normal / E9N). The consequential normal-mode cues are arena-state,
 * tether, and add based; no cast-bar cue is published without live confirmation that it is useful.
 */
export const EDENS_PROMISE_UMBRA_GUIDE = {
  schemaVersion: 3,
  id: "edens-promise-umbra-en-generated-1",
  dutyId: "cfc:749",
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
      id: "cloud-of-darkness",
      order: 10,
      kind: "boss",
      name: "Cloud of Darkness",
      bossNameId: 9764,
      watch: {
        enterWhen: [{ type: "target", names: ["Cloud of Darkness"], nameIds: [9764] }],
      },
      cards: [
        {
          id: "empty-plane-tiles",
          type: "lead",
          placement: "lead",
          mechanicName: "Empty Plane",
          command: "Move off your tile when its purple fence appears.",
          see: "The arena becomes a grid and your tile gains a purple border",
          detail:
            "Tiles turn unsafe when players remain on them too long. Step onto a fresh tile between mechanics; the later floor attacks still require watching the arena around you.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamepur", "hungry-chad"],
          },
        },
        {
          id: "particle-concentration-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Particle Concentration",
          command: "Put at least one player in every meteor tower.",
          see: "Four columns appear with small meteors descending",
          detail:
            "Stay until the meteor resolves. An unsoaked tower damages the raid, so fill empty towers before returning to assigned positions.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "prima", "gamepur"],
          },
        },
        {
          id: "flood-of-obscurity-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flood of Obscurity",
          command: "Aim the knockback into a clear edge space.",
          see: "Edge circles appear while the center prepares a knockback",
          detail:
            "Choose a landing space without an edge circle before the push resolves, or use knockback immunity. Do not rely on an unverified cardinal safe spot.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamepur", "hungry-chad", "prima"],
          },
        },
        {
          id: "rejuvenating-balm",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rejuvenating Balm",
          command: "Stand midway between the two tethered walls.",
          see: "Purple tethers run from the boss toward opposite walls",
          detail:
            "The tethered sides erupt in large point-blank blasts. Move to the middle between them, then continue resolving any overlapping half-room attack.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamepur", "prima"],
          },
        },
        {
          id: "hypercharged-condensation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hypercharged Condensation",
          command: "Stand on the clouds, then kill them before they reach her.",
          see: "Two dark clouds appear at the arena edges, tethered to the boss",
          detail:
            "Standing on a cloud slows it but applies Heavy. Keep moving between safe tiles while the party destroys the clouds; one starts toward the boss before the other.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamepur", "prima"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "Eden's Promise: Umbra",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Umbra",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamepur",
      title: "How to beat Eden's Promise: Umbra (Normal) in Final Fantasy XIV",
      url: "https://www.gamepur.com/guides/how-to-beat-edens-promise-umbra-normal-in-final-fantasy-xiv",
      kind: "article",
      author: "Chanel Ferguson",
      revision: "2020-12-14",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungry-chad",
      title: "Eden's Promise: Umbra (Normal) E9 Guide",
      url: "https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-umbra-e9-guide.html",
      kind: "article",
      author: "Chad",
      revision: "2020-12-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers guide — Eden's Promise: Umbra",
      url: "https://primagames.com/gaming/final-fantasy-xiv-edens-promise-umbra-guide",
      kind: "article",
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
