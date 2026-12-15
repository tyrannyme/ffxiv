import type { EncounterGuide } from "../types";

/**
 * Covers the level 50 Hildibrand trial. Gilgamesh remains targetable through the Enkidu defeat and
 * the move inside, so one stable encounter surface is safer than an unverified phase-transition
 * watch.
 */
export const BATTLE_IN_THE_BIG_KEEP_GUIDE = {
  schemaVersion: 3,
  id: "battle-in-the-big-keep-en-generated-1",
  dutyId: "cfc:85",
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
      id: "gilgamesh-and-enkidu",
      order: 10,
      kind: "boss",
      name: "Gilgamesh & Enkidu",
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
          id: "enkidu-first",
          type: "lead",
          placement: "lead",
          mechanicName: "Open-air phase",
          command: "Kill Enkidu first; keep the two bosses apart.",
          see: "Gilgamesh and Enkidu are both targetable in the opening arena",
          detail:
            "Enkidu heals Gilgamesh, and defeating Enkidu begins the inside phase while resetting Gilgamesh's damage. Each tank should hold one boss apart while the party focuses Enkidu.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up one boss each and keep them separated.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mrhappy", "game-data"],
          },
        },
        {
          id: "minimum-pair-up",
          type: "mechanic",
          placement: "support",
          mechanicName: "Minimum",
          command: "Tethered players: meet to remove Minimum.",
          see: "Two players are tethered and become tiny",
          detail:
            "The debuff lowers damage dealt and increases damage taken. Moving the tethered pair together removes it; do not wait it out apart.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mrhappy"],
          },
        },
        {
          id: "chicken-clear-tornadoes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Chicken + Mini Tornado",
          command: "As a chicken, clear tornadoes for the party.",
          see: "You become a chicken while wind puddles remain on the floor",
          detail:
            "Chicken prevents skill use, but chickens take no damage from Mini Tornadoes. Run through the lingering puddles to clear space; the knock-up still happens.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mrhappy"],
          },
        },
        {
          id: "iron-chain-kill-it",
          type: "mechanic",
          placement: "support",
          mechanicName: "Iron Chain",
          command: "Kill the Iron Chain to free its player.",
          see: "A player is chained to Gilgamesh and cannot act or move",
          detail:
            "The chained player is bleeding and the targetable chain becomes harder to kill when Gilgamesh is close. Free the player promptly and keep Gilgamesh away from the chain when possible.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mrhappy"],
          },
        },
        {
          id: "dragon-heads-burn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dragon's Heads",
          command: "Burn at least three Dragon's Heads quickly.",
          see: "Four Dragon's Heads circle the arena edge",
          detail:
            "Heads left alive fly away and each adds to the incoming Dragonstrike raidwide. Their Dragonfire lines are hazards, but the priority is removing enough heads before the deadline.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "mrhappy"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Battle in the Big Keep",
      url: "https://ffxiv.consolegameswiki.com/wiki/Battle_in_the_Big_Keep",
      kind: "wiki",
      revision: "oldid 1435316",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mrhappy",
      title: "FFXIV ARR: Battle in the Big Keep Trial Guide",
      url: "https://www.youtube.com/watch?v=ChhvGna7t2I",
      kind: "video",
      author: "Mrhappy1227",
      revision: "published 2015-01-24",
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
      title: "AutoDuty: Battle in the Big Keep route",
      url: "https://github.com/ffxivcode/AutoDuty",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
