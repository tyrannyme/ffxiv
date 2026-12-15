import type { EncounterGuide } from "../types";

/**
 * This is the level-50 Hard duty, not the reworked level-17 Copperbell Mines; live bridge tracking
 * is untested.
 */
export const COPPERBELL_MINES_HARD_GUIDE = {
  schemaVersion: 3,
  id: "copperbell-mines-hard-en-generated-1",
  dutyId: "cfc:18",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "hecatoncheir-mastermind",
      order: 10,
      kind: "boss",
      name: "Hecatoncheir Mastermind",
      bossNameId: 2282,
      watch: {
        objectiveIndex: 0,
        enterWhen: [
          {
            type: "target",
            names: ["Hecatoncheir Mastermind"],
            nameIds: [2282],
          },
        ],
      },
      cards: [
        {
          id: "mastermind-flambeau",
          type: "lead",
          placement: "lead",
          mechanicName: "Flambeau — Self-destruct",
          command: "Kill or stun the Flambeau immediately.",
          see: "A Flambeau spawns as another section of the track catches fire",
          detail:
            "Drop everything else for the bomb. Reaching the burning track or finishing Self-destruct can wipe the party; stun it only to buy the group more damage time.",
          cues: ["adds", "proximity"],
          castActionIds: [1680],
          castBar: {
            abilityName: "Self-destruct",
            sourceIds: ["xivapi-actions", "pocket-guide"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: [
              "xivapi-actions",
              "pocket-guide",
              "cgwiki",
              "ffxivinfo",
              "gameskinny-first",
            ],
          },
        },
      ],
    },
    {
      id: "gogmagolem-biggy",
      order: 20,
      kind: "boss",
      name: "Gogmagolem and Biggy",
      bossNameId: 2285,
      watch: {
        objectiveIndex: 1,
        enterWhen: [
          {
            type: "target",
            names: ["Gogmagolem", "Biggy"],
            nameIds: [2285, 2286],
          },
        ],
      },
      cards: [
        {
          id: "gogmagolem-waymaker-bombs",
          type: "lead",
          placement: "lead",
          mechanicName: "Improved Blasting Device",
          command: "Drop Waymaker Bombs in Gogmagolem's path.",
          see: "Normal attacks barely hurt the wandering golem",
          detail:
            "Have one player operate the device, pick up the spawned bomb, and place it a few seconds ahead of the moving golem. Everyone else should clear Kindling Sprites; kill Biggy normally after the rock suit breaks.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "ffxivinfo", "gameskinny-second"],
          },
        },
      ],
    },
    {
      id: "ouranos",
      order: 30,
      kind: "boss",
      name: "Ouranos",
      bossNameId: 2289,
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["Ouranos"], nameIds: [2289] }],
      },
      cards: [
        {
          id: "ouranos-feed-abyss-worm",
          type: "lead",
          placement: "lead",
          mechanicName: "The abyss worm is searching for fodder",
          command: "Carry one Crystallized Rock into the sand.",
          see: "The fodder message appears in the chat log",
          detail:
            "Drop the rock on the sand, then move away from it. A rock left on the rocky rim will not feed the worm; missing the feed lets Bottomless Desert pull the party in and deal heavy damage.",
          cues: ["adds", "push"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: [
              "cgwiki",
              "gamerescape",
              "ffxivinfo",
              "recent-practice",
              "pocket-guide",
              "xivapi-actions",
            ],
          },
        },
        {
          id: "ouranos-impact-roar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Impact Roar",
          command: "Stun Impact Roar to stop the add wave.",
          see: "Ouranos begins the long Impact Roar cast",
          detail:
            "The roar summons Hecatoncheir adds that fixate on party members. Repeated stuns build resistance, so save them for this cast if the adds are causing pressure.",
          cues: ["adds"],
          roleNotes: {
            tank: "Save a stun for Impact Roar when the group is under pressure.",
            melee: "Help stun Impact Roar if the tank's stun is unavailable.",
          },
          castActionIds: [1688],
          castBar: {
            abilityName: "Impact Roar",
            sourceIds: ["xivapi-actions", "pocket-guide"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["xivapi-actions", "pocket-guide", "gamerescape", "sqex-forum"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Copperbell Mines (Hard)",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/a780ca9b970/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-duty",
      title: "XIVAPI current ContentFinderCondition row 18",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/18?fields=Name%2CImage%2CTerritoryType%2CContentType%2CClassJobLevelRequired%2CItemLevelRequired&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "XIVAPI current Copperbell Mines (Hard) BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=2282%2C2285%2C2286%2C2289&fields=Singular&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI current Copperbell Mines (Hard) Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=337%2C1679%2C1680%2C1681%2C1682%2C1683%2C1684%2C1686%2C1687%2C1688%2C1689%2C1838&fields=Name%2CCast100ms%2CCastType%2CEffectRange&language=en",
      kind: "game-data",
      revision: "game c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Copperbell Mines (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Copperbell_Mines_%28Hard%29",
      kind: "wiki",
      revision: "oldid 1486356; 2026-07-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Copperbell Mines (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/Copperbell_Mines_%28Hard%29",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Copperbell Mines (Hard) Dungeon",
      url: "https://www.ffxivinfo.com/dungeons/copperbell-mines-hard",
      kind: "article",
      author: "Xenor",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny-first",
      title: "Copperbell Mines Hard Guide — First Boss",
      url: "https://www.gameskinny.com/tips/ffxiv-copperbell-mines-hard-guide-first-boss/",
      kind: "article",
      author: "GabrielKross",
      revision: "2013-12-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny-second",
      title: "Copperbell Mines Hard — Second Boss",
      url: "https://www.gameskinny.com/tips/ffxiv-copperbell-mines-hard-second-boss/",
      kind: "article",
      author: "GabrielKross",
      revision: "2013-12-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Copperbell Mines (Hard) action reference",
      url: "https://ffxivguide.akurosia.org/arr/copperbell-mines-hard.html",
      kind: "game-data",
      revision: "site updated 2026-06-02",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "recent-practice",
      title: "Current Copperbell Mines (Hard) practitioner discussion",
      url: "https://www.reddit.com/r/ffxiv/comments/1tr3re0/seriously_this_was_the_first_hard_mode_a_cocktail/",
      kind: "community",
      revision: "2026-07 discussion",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "sqex-forum",
      title: "Copperbell Mines (Hard) — Impact Roar practitioner advice",
      url: "https://forum.square-enix.com/ffxiv/threads/180485-Copperbell-mines-hard",
      kind: "community",
      revision: "2014-07-16 discussion",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
