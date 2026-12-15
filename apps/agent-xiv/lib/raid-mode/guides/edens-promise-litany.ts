import type { EncounterGuide } from "../types";

/**
 * Covers Eden's Promise: Litany (normal). The guide keeps only the fast reads corroborated by
 * independent normal-mode guides; live tracking and arena orientation still need checking in the
 * game.
 */
export const EDENS_PROMISE_LITANY_GUIDE = {
  schemaVersion: 3,
  id: "edens-promise-litany-en-generated-1",
  dutyId: "cfc:747",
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
      id: "shadowkeeper",
      order: 10,
      kind: "boss",
      name: "Shadowkeeper",
      bossNameId: 9769,
      watch: {
        enterWhen: [{ type: "target", names: ["Shadowkeeper"], nameIds: [9769] }],
      },
      cards: [
        {
          id: "shadow-implosion-facing",
          type: "lead",
          placement: "lead",
          mechanicName: "Shadow Implosion",
          command: "Wait center; dodge the named half from the shadow's facing.",
          see: "A Forward or Backward Shadow Implosion cast and a shadow-tail marker",
          detail:
            "The tail is the shadow's rear, so it reveals the facing used at the hit. Forward hits in front of that facing; Backward hits behind it. Ordinary Implosions use the boss's current facing instead.",
          cues: ["cleave"],
          castActionIds: [22197, 22200],
          castBar: {
            abilityName: "Forward Shadow Implosion",
            alternateAbilityNames: ["Backward Shadow Implosion"],
            sourceIds: ["console-games-wiki", "hungrychad", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "hungrychad", "ravens-reminders", "game-data"],
          },
        },
        {
          id: "shadow-warrior-tether",
          type: "mechanic",
          placement: "support",
          mechanicName: "Spawn Shadow → Shadow Warrior",
          command: "Mark the tethered clone; get behind it after it shifts.",
          see: "Three clones appear and one is tethered before they start jumping",
          detail:
            "The tether vanishes during the clockwise shuffle. Keep track of that clone's destination, then stand behind it to avoid its large cone.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "hungrychad", "ravens-reminders"],
          },
        },
        {
          id: "sword-transition-leave-boss",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sword transition",
          command: "Run out when Shadowkeeper stands up.",
          see: "Shadowkeeper rises onto its hind legs to draw its sword",
          detail:
            "The transition has no cast bar and immediately fires a point-blank AoE. Leave the boss, then prepare for sword attacks.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "hungrychad", "ravens-reminders"],
          },
        },
        {
          id: "giga-slash-named-side",
          type: "mechanic",
          placement: "support",
          mechanicName: "Giga Slash",
          command: "Move to the side opposite the named Giga Slash.",
          see: "A Left or Right Giga Slash cast in sword form",
          detail:
            "Left and right are relative to Shadowkeeper. For the shadow version, first use the tail marker to find its eventual facing, then take the opposite named side.",
          cues: ["cleave"],
          castActionIds: [22190, 22193],
          castBar: {
            abilityName: "Left Giga Slash",
            alternateAbilityNames: ["Right Giga Slash"],
            sourceIds: ["console-games-wiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "hungrychad", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "Eden's Promise: Litany",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Promise%3A_Litany",
      kind: "wiki",
      revision: "oldid 1436157",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens-reminders",
      title: "Eden's Promise: Litany (E10)",
      url: "https://ravensreminders.com/tldrguide/edens-promise-litany-e10/",
      kind: "article",
      author: "Raven's Reminders",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Eden's Promise: Litany (Normal) E10 Guide",
      url: "https://www.hungrychad.com/2020/12/final-fantasy-xiv-edens-promise-litany-e10-guide.html",
      kind: "article",
      author: "Chad",
      revision: "2020-12-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
