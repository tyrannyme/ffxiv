import type { EncounterGuide } from "../types";

/**
 * Covers the level 50 Hard dungeon (CFC 20), not the level 32 normal duty (CFC 8). Identity and
 * the Oversurge cast are verified from current game-sheet data; mechanic priority is synthesized
 * from current and independently corroborating practitioner guides.
 */
export const BRAYFLOXS_LONGSTOP_HARD_GUIDE = {
  schemaVersion: 3,
  id: "brayfloxs-longstop-hard-en-generated-1",
  dutyId: "cfc:20",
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
      id: "illuminati-commander",
      order: 10,
      kind: "boss",
      name: "Illuminati Commander",
      bossNameId: 2548,
      watch: {
        objectiveIndex: 0,
        enterWhen: [
          {
            type: "target",
            names: ["Illuminati Commander"],
            nameIds: [2548],
          },
        ],
      },
      cards: [
        {
          id: "commander-snipers-and-bombs",
          type: "lead",
          placement: "lead",
          mechanicName: "Snipers and spiked bombs",
          command: "Kill tethered Snipers; leave every bomb's cross.",
          see: "A Sniper tethers to a player while spiked bombs land",
          detail:
            "Snipers keep shooting their tethered target until killed; another player can intercept the tether. Each landed bomb fires thin lines in four directions, and more bombs overlap later in the fight.",
          cues: ["adds", "lane"],
          roleNotes: {
            tank: "Walk through a dangerous tether to take it while the party kills the Sniper.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "game8-jp", "beginner-jp"],
          },
        },
      ],
    },
    {
      id: "magitek-vangob-g-iii",
      order: 20,
      kind: "boss",
      name: "Magitek Vangob G-III",
      bossNameId: 2549,
      watch: {
        objectiveIndex: 2,
        enterWhen: [
          {
            type: "target",
            names: ["Magitek Vangob G-III"],
            nameIds: [2549],
          },
        ],
      },
      cards: [
        {
          id: "vangob-oversurge",
          type: "lead",
          placement: "lead",
          mechanicName: "Oversurge",
          command: "Pull onto clean ground; leave every blue puddle.",
          see: "Oversurge begins while blue ceruleum puddles cover the floor",
          detail:
            "Oversurge detonates any puddle touched by its small boss-centered AoE, and touching puddles can chain the explosion. Glider Bomb Toss circles can also set puddles off, so kill the adds and keep moving the boss onto dry floor.",
          cues: ["sequence", "adds"],
          castActionIds: [2177],
          castBar: {
            abilityName: "Oversurge",
            sourceIds: ["xivapi-action", "cgwiki"],
          },
          roleNotes: {
            tank: "Move the boss before Oversurge so its circle cannot touch ceruleum.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["xivapi-action", "cgwiki", "gamerescape", "game8-jp", "beginner-jp"],
          },
        },
      ],
    },
    {
      id: "swiftmake-checkgates",
      order: 30,
      kind: "trash",
      name: "Swiftmake Checkgates",
      cards: [
        {
          id: "footman-summons-beaks",
          type: "duty-note",
          placement: "lead",
          when: "An Illuminati Footman joins the final trash pull",
          severity: "important",
          command: "Kill the Footman before more Gobbie Beaks arrive.",
          see: "Gobbie Beaks keep joining while the Footman lives",
          detail:
            "The Footman repeatedly calls additional Gobbie Beaks. Focus it before clearing the summoned enemies so the pull stops growing.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["beginner-jp", "lodestone-community"],
          },
        },
      ],
    },
    {
      id: "gobmachine-g-vi",
      order: 40,
      kind: "boss",
      name: "Gobmachine G-VI",
      bossNameId: 2547,
      watch: {
        objectiveIndex: 4,
        enterWhen: [
          {
            type: "target",
            names: ["Gobmachine G-VI"],
            nameIds: [2547],
          },
        ],
      },
      cards: [
        {
          id: "gobmachine-bomb-carpet",
          type: "lead",
          placement: "lead",
          mechanicName: "Bomb intermission",
          command: "Stack mid; spam AoE to push every bomb outward.",
          see: "The boss laps the edge, adds spawn, then bombs fill the arena",
          detail:
            "Stay off the boss's outer path and kill the Sniper and Glider. When the bomb carpet lands, group near center and hit outward with AoE attacks until there is a wide clean pocket before the bombs explode.",
          cues: ["sequence", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "game8-jp", "beginner-jp"],
          },
        },
        {
          id: "gobmachine-giant-bomb",
          type: "mechanic",
          placement: "support",
          mechanicName: "Giant Bomb",
          command: "Burn the Giant Bomb; sidestep the center rushes.",
          see: "A Giant Bomb appears after the final bomb carpet",
          detail:
            "The Giant Bomb wipes the party if it survives. The untargetable machine repeatedly charges through the middle while you burn it, so keep attacking from outside each rush lane.",
          cues: ["adds", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "game8-jp", "beginner-jp"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Brayflox's Longstop (Hard)",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/40681f6c94a/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Brayflox's Longstop (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Brayflox%27s_Longstop_%28Hard%29",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Brayflox's Longstop (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/Brayflox%27s_Longstop_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8-jp",
      title: "Brayflox's Longstop (Hard) Strategy Guide",
      url: "https://game8.jp/ff14/328306",
      kind: "article",
      author: "Game8 FFXIV strategy team",
      revision: "2025-11-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "beginner-jp",
      title: "Brayflox's Longstop (Hard) Guide",
      url: "https://ff14beginnersite.com/dungeons-brayfloxs-longstop-hard/",
      kind: "article",
      author: "FF14 Beginner Strategy Summary",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-community",
      title: "Brayflox's Longstop (Hard) Notes",
      url: "https://jp.finalfantasyxiv.com/lodestone/character/1302030/blog/1015695",
      kind: "community",
      author: "Aji Nira",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "Current English BNpcName sheet: Brayflox (Hard) bosses",
      url: "https://v2.xivapi.com/api/search?sheets=BNpcName&fields=Singular&query=Singular~%22gobmachine%20G-VI%22",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-action",
      title: "Current English Action sheet: Oversurge (2177)",
      url: "https://v2.xivapi.com/api/sheet/Action/2177?fields=Name%2CCast100ms%2CEffectRange%2COmen",
      kind: "game-data",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
