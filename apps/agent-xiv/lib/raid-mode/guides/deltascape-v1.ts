import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Deltascape V1.0. Identity and action IDs are verified against game data and
 * cactbot's O1N triggers; visible priority remains unreviewed until a player validates it in the
 * live duty.
 */
export const DELTASCAPE_V1_GUIDE = {
  schemaVersion: 3,
  id: "deltascape-v1-en-generated-1",
  dutyId: "cfc:252",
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
      id: "alte-roite",
      order: 10,
      kind: "boss",
      name: "Alte Roite",
      bossNameId: 5629,
      watch: {
        enterWhen: [{ type: "target", names: ["Alte Roite"], nameIds: [5629] }],
      },
      cards: [
        {
          id: "classical-elements-recovery",
          type: "lead",
          placement: "lead",
          mechanicName: "The Classical Elements",
          command: "Clear the center. Take knockback, then slide in.",
          see: "Fire orbs, a frozen floor, and a tornado form together",
          detail:
            "Stay outside the center tornado until Downburst throws everyone and the orbs outward. Immediately slide back toward the newly safe center to escape the outer orbs, then spread for Levinbolt.",
          cues: ["knockback", "sequence"],
          castActionIds: [9184, 7896],
          castBar: {
            abilityName: "the Classical Elements",
            followupAbilityNames: ["Downburst"],
            sourceIds: ["game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "game8-jp", "cactbot", "game-data"],
          },
        },
        {
          id: "breath-wing-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Breath Wing",
          command: "Hug the boss; track where every fire orb lands.",
          see: "Alte Roite moves to an edge while fire orbs wait nearby",
          detail:
            "Breath Wing pushes both players and fire orbs away from the boss. Start beside Alte Roite to control your landing, then move out of the displaced orbs before they expand and explode.",
          cues: ["knockback", "sequence"],
          castActionIds: [9182],
          castBar: {
            abilityName: "Breath Wing",
            sourceIds: ["game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "accomp", "cactbot", "game-data"],
          },
        },
        {
          id: "thin-ice-stop",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flash Freeze / Thin Ice",
          command: "Stop moving before the floor freezes.",
          see: "White mist gathers around the arena edge",
          detail:
            "Any movement input on Thin Ice becomes a long slide. Set your position while the mist is visible; move again only when you have chosen a clear landing path.",
          cues: ["sequence"],
          castActionIds: [9183],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "ffxiv-guild", "game8-jp", "cactbot", "game-data"],
          },
        },
        {
          id: "charybdis-roar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Charybdis → Roar",
          command: "Heal immediately. Roar follows at 1 HP.",
          see: "Charybdis drops the entire party to 1 HP",
          detail:
            "Charybdis ignores mitigation and leaves everyone one hit from death. Restore the party before the following Roar resolves.",
          cues: ["raidwide"],
          castActionIds: [9179, 9180],
          castBar: {
            abilityName: "Charybdis",
            followupAbilityNames: ["Roar"],
            sourceIds: ["game-data"],
          },
          roleNotes: {
            healer:
              "Begin recovery as Charybdis resolves; Roar follows roughly seven seconds later.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "game8-jp", "cactbot", "game-data"],
          },
        },
        {
          id: "twin-bolt-off-tank",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Twin Bolt",
          command: "Off-tank: stand beside main tank for Twin Bolt.",
          see: "Alte Roite begins casting Twin Bolt on the main tank",
          detail:
            "The second hit selects the player nearest the main tank. Keep the rest of the party clear while the off-tank shares it.",
          cues: ["tankbuster"],
          castActionIds: [9175],
          castBar: {
            abilityName: "Twin Bolt",
            sourceIds: ["game-data"],
          },
          roleNotes: {
            tank: "Off-tank, stay closest to the main tank during the cast.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "game8-jp", "cactbot", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Deltascape V1.0",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8e7cf4fcca2/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Deltascape V1.0",
      url: "https://ffxiv.gamerescape.com/wiki/Deltascape_V1.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-pocket",
      title: "Omega: Deltascape V1.0 (Normal)",
      url: "https://ffxiv.guide/sb/o1",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "accomp",
      title: "FFXIV: Omega Deltascape Guide (Normal)",
      url: "https://accomp.me/omega-deltascape-guide-normal/",
      kind: "article",
      author: "Accomp",
      revision: "2017-07-05",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guild",
      title: "FFXIV 4.0 Omega: Deltascape (Normal) Quick Guide",
      url: "https://ffxivguild.com/ffxiv-current-raid-normal-difficulty/",
      kind: "article",
      author: "FFXIV Guild",
      revision: "2018-04-15",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8-jp",
      title: "Deltascape V1.0 (Normal) Strategy Guide",
      url: "https://game8.jp/ff14/312824",
      kind: "article",
      author: "Game8",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cactbot",
      title: "cactbot O1N triggers and timeline",
      url: "https://github.com/quisquous/cactbot/tree/8d12b650896aed42e56bcfe07c8580426ab2b9f8/ui/raidboss/data/04-sb/raid",
      kind: "code",
      author: "cactbot contributors",
      revision: "8d12b650896aed42e56bcfe07c8580426ab2b9f8",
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
