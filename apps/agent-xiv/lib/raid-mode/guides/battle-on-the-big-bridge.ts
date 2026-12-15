import type { EncounterGuide } from "../types";

/**
 * Covers the level 50 Hildibrand trial. One Gilgamesh surface deliberately spans the run/add
 * transition; the control effects are the reactions most likely to prevent a confusing death.
 */
export const BATTLE_ON_THE_BIG_BRIDGE_GUIDE = {
  schemaVersion: 3,
  id: "battle-on-the-big-bridge-en-generated-1",
  dutyId: "cfc:76",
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
      id: "gilgamesh",
      order: 10,
      kind: "boss",
      name: "Gilgamesh",
      bossNameId: 2665,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Gilgamesh"],
            nameIds: [2665, 7573, 7577],
          },
        ],
      },
      cards: [
        {
          id: "toad-kite-enkidu",
          type: "lead",
          placement: "lead",
          mechanicName: "Toad",
          command: "As a toad, kite Enkidu until it ends.",
          see: "You are transformed into a toad and Enkidu pursues you",
          detail:
            "The form prevents actions, and Enkidu's hits are heavy. Keep moving rather than trying to fight; the effect lasts 20 seconds and can affect several players after the transition.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "gil-hunters"],
          },
        },
        {
          id: "confusion-heal-to-full",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rocket Punch",
          command: "Heal Confused players to full health.",
          see: "Rocket Punch leaves a player Confused and attacking allies",
          detail:
            "Confusion ends at full health, not from Esuna. Keep clear of the affected player until the healer tops them off.",
          cues: ["spread"],
          roleNotes: {
            healer: "Top them off promptly; Esuna does not remove this effect.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "gil-hunters"],
          },
        },
        {
          id: "minimum-run-from-bitter-end",
          type: "mechanic",
          placement: "support",
          mechanicName: "Minimum",
          command: "If Mini, run from Gilgamesh's repeated cleaves.",
          see: "You become tiny and Heavy while Gilgamesh follows you",
          detail:
            "Minimum slows you for 20 seconds. Gilgamesh chases the affected player with Bitter End, so use the bridge length to stay away from his front.",
          cues: ["cleave"],
          castBar: {
            abilityName: "Bitter End",
            sourceIds: ["cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gil-hunters"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Battle on the Big Bridge",
      url: "https://ffxiv.consolegameswiki.com/wiki/Battle_on_the_Big_Bridge",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV: Battle On The Big Bridge Gilgamesh Fight",
      url: "https://www.gameskinny.com/tips/ffxiv-battle-on-the-big-bridge-gilgamesh-fight/",
      kind: "article",
      author: "GabrielKross",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gil-hunters",
      title: "Battle on the Big Bridge Trial Guide for FFXIV Gil Hunters",
      url: "https://finalfantasy14account.com/ffxiv-gil-gilgamesh-trial-guide/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty",
      title: "AutoDuty: Battle on the Big Bridge route",
      url: "https://github.com/ffxivcode/AutoDuty",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
