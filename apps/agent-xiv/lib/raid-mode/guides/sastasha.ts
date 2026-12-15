import type { EncounterGuide } from "../types";

/**
 * Covers current Sastasha (territory 1036). Captain Madison's two appearances deliberately share
 * one section because both expose the same BNpcName identity and no stable phase signal is known.
 */
export const SASTASHA_GUIDE = {
  schemaVersion: 3,
  id: "sastasha-en-generated-1",
  dutyId: "cfc:4",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T10:33:19.000Z",
  tracking: {
    mode: "sequence",
    prepSectionId: "coral-trigger",
  },
  sections: [
    {
      id: "coral-trigger",
      order: 1,
      kind: "prep",
      name: "Coral trigger",
      cards: [
        {
          id: "coral-memo-color",
          type: "duty-note",
          placement: "lead",
          when: "Three colored coral formations block the route",
          severity: "important",
          command: "Use the memo's coral color, then press the switch.",
          see: "A Bloody Memo before the clam room names red, green, or blue",
          detail:
            "The matching coral reveals the Inconspicuous Switch. A wrong coral only summons a weak Cave Aurelia, so try another color if the memo was skipped.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "chopper",
      order: 10,
      kind: "boss",
      name: "Chopper",
      bossNameId: 1204,
      watch: {
        enterWhen: [{ type: "target", names: ["Chopper"], nameIds: [1204] }],
      },
      cards: [
        {
          id: "chopper-charged-whisker",
          type: "lead",
          placement: "lead",
          mechanicName: "Charged Whisker",
          command: "Leave the circle before the cast finishes.",
          see: "Chopper casts Charged Whisker inside a large orange circle",
          detail:
            "The hit deals little or no damage but inflicts Paralysis, which can repeatedly interrupt your actions.",
          castBar: {
            abilityName: "Charged Whisker",
            sourceIds: ["action-sheet", "cgwiki", "thonky", "cast-observation"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["action-sheet", "cgwiki", "thonky", "cast-observation"],
          },
        },
      ],
    },
    {
      id: "captain-madison",
      order: 20,
      kind: "boss",
      name: "Captain Madison",
      bossNameId: 1382,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Captain Madison"],
            nameIds: [1382],
          },
        ],
      },
      cards: [
        {
          id: "madison-second-fight-dogs",
          type: "lead",
          placement: "lead",
          mechanicName: "Second encounter: Scurvy Dogs",
          command: "Tank the dogs together · burn them with the Reavers.",
          see: "Madison calls several Scurvy Dogs near half health",
          detail:
            "Madison escapes again, so control the adds instead of chasing him. The tank should gather the dogs; the party can defeat them with the two starting Reavers.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up the dogs as soon as they enter the fight.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "pocket-guide"],
          },
        },
        {
          id: "madison-first-fight-reavers",
          type: "mechanic",
          placement: "support",
          mechanicName: "First encounter",
          command: "Defeat the two Reavers, then pressure Madison.",
          see: "Madison begins the fight beside two Shallowtail Reavers",
          detail: "He flees at half health; there is no mechanic to stop the escape.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "pocket-guide"],
          },
        },
      ],
    },
    {
      id: "denn-the-orcatoothed",
      order: 30,
      kind: "boss",
      name: "Denn the Orcatoothed",
      bossNameId: 1206,
      watch: {
        objectiveIndex: 4,
        enterWhen: [
          {
            type: "target",
            names: ["Denn the Orcatoothed"],
            nameIds: [1206],
          },
        ],
      },
      cards: [
        {
          id: "denn-bubbling-grates",
          type: "lead",
          placement: "lead",
          mechanicName: "Unnatural Ripples",
          command: "Close bubbling grates · kill any add that escapes.",
          see: "Water bubbles over one or more corner grates",
          detail:
            "Interact with a bubbling grate to prevent its Baleen Guard from spawning. Most groups can keep attacking Denn and simply gather any guards that hatch, but do not let loose adds attack the healer or casters.",
          cues: ["adds"],
          roleNotes: {
            tank: "Gather spawned Baleen Guards without dragging Denn around the room.",
            healer: "Bring a loose guard to the tank instead of kiting it away.",
            caster: "Bring a loose guard to the tank so casts are not interrupted.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "pocket-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone-duty",
      title: "Eorzea Database: Sastasha",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/b229b89b3a8/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "patch-6-1",
      title: "FINAL FANTASY XIV Patch 6.1 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 6.1",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "xivapi-cfc",
      title: "XIVAPI: ContentFinderCondition 4",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/4?fields=Name,Image,TerritoryType,ContentType,ClassJobLevelRequired,ItemLevelRequired",
      kind: "game-data",
      author: "XIVAPI",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "bnpc-name-sheet",
      title: "FFXIV game data: BNpcName.csv",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "action-sheet",
      title: "XIVAPI: Action 26709 (Charged Whisker)",
      url: "https://v2.xivapi.com/api/sheet/Action/26709?fields=Name,Cast100ms,CastType,EffectRange,Range,Omen",
      kind: "game-data",
      author: "XIVAPI",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "cgwiki",
      title: "Sastasha",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sastasha",
      kind: "wiki",
      revision: "oldid 1489668",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "gamer-escape",
      title: "Sastasha",
      url: "https://ffxiv.gamerescape.com/wiki/Sastasha",
      kind: "wiki",
      author: "Gamer Escape contributors",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "thonky",
      title: "Sastasha Guide — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/sastasha",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "pocket-guide",
      title: "Sastasha (Normal)",
      url: "https://ffxiv.guide/arr/sastasha",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "cast-observation",
      title: "Player observation: Chopper's Charged Whisker",
      url: "https://www.reddit.com/r/ShitpostXIV/comments/1cel1nk/how_the_hell_do_i_do_the_charged_whisker_phase/",
      kind: "community",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Sastasha zone module",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D01Sastasha/D01Sastasha.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T10:33:19.000Z",
    },
  ],
} as const satisfies EncounterGuide;
