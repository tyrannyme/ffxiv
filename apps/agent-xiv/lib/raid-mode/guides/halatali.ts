import type { EncounterGuide } from "../types";

/**
 * Covers the Patch 7.1-reworked Halatali. Boss and action IDs are verified against the current
 * English game sheets.
 */
export const HALATALI_GUIDE = {
  schemaVersion: 3,
  id: "halatali-en-generated-1",
  dutyId: "cfc:7",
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
      id: "opening-trash",
      order: 1,
      kind: "trash",
      name: "Opening trash and chain winches",
      cards: [
        {
          id: "gas-bomb-self-destruct",
          type: "duty-note",
          placement: "lead",
          when: "A Gas Bomb begins Self-destruct",
          severity: "wipe-risk",
          command: "Leave its orange circle immediately.",
          see: "A Gas Bomb swells inside a wide circular telegraph",
          detail:
            "Gas Bombs patrol the opening route, and a chain winch can spawn another. The winch-spawned bomb explodes and disappears on its own, so do not chase it back into the circle.",
          cues: ["adds"],
          castBar: {
            abilityName: "Self-destruct",
            sourceIds: ["cgwiki", "ff14-beginner"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "crystal-universe", "ff14-beginner"],
          },
        },
      ],
    },
    {
      id: "firemane",
      order: 10,
      kind: "boss",
      name: "Firemane",
      bossNameId: 1194,
      watch: {
        objectiveIndex: 0,
        enterWhen: [{ type: "target", names: ["Firemane"], nameIds: [1194] }],
      },
      cards: [
        {
          id: "firemane-fireflow",
          type: "lead",
          placement: "lead",
          mechanicName: "Fireflow",
          command: "Step into the first cones after they erupt.",
          see: "Two sets of four cone telegraphs form around Firemane",
          detail:
            "Wait outside the first set. As soon as those cones resolve, move into their cleared spaces before the second set erupts.",
          cues: ["sequence", "cleave"],
          castActionIds: [40587],
          castBar: {
            abilityName: "Fireflow",
            sourceIds: ["cgwiki", "poppoco", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "crystal-universe", "poppoco", "game-data"],
          },
        },
      ],
    },
    {
      id: "thunderclap-guivre",
      order: 20,
      kind: "boss",
      name: "Thunderclap Guivre",
      bossNameId: 1196,
      watch: {
        objectiveIndex: 2,
        enterWhen: [
          {
            type: "target",
            names: ["Thunderclap Guivre"],
            nameIds: [1196],
          },
        ],
      },
      cards: [
        {
          id: "guivre-hydroelectric-shock",
          type: "lead",
          placement: "lead",
          mechanicName: "Hydroelectric Shock",
          command: "Climb onto dry dirt before the water discharges.",
          see: "The pool crackles and glows purple",
          detail:
            "Any dirt slope around the pool is safe. Stay out of the water until the discharge finishes; ranged attacks can continue from the slope.",
          castActionIds: [40593],
          castBar: {
            abilityName: "Hydroelectric Shock",
            sourceIds: ["cgwiki", "poppoco", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "crystal-universe", "poppoco", "game-data"],
          },
        },
      ],
    },
    {
      id: "tangata",
      order: 30,
      kind: "boss",
      name: "Tangata",
      bossNameId: 1197,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Tangata"], nameIds: [1197] }],
      },
      cards: [
        {
          id: "tangata-burning-ward",
          type: "lead",
          placement: "lead",
          mechanicName: "Burning Ward",
          command: "Kill the wisps before they reach Tangata.",
          see: "Tangata becomes invulnerable and two torches ignite",
          detail:
            "Fire wisps stream in from both sides. Each wisp that reaches Tangata explodes across the party; clearing the waves removes his ward.",
          cues: ["adds", "raidwide"],
          castActionIds: [40596],
          castBar: {
            abilityName: "Burning Ward",
            sourceIds: ["cgwiki", "poppoco", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "crystal-universe", "poppoco", "game-data"],
          },
        },
        {
          id: "tangata-plain-pound",
          type: "mechanic",
          placement: "support",
          mechanicName: "Plain Pound",
          command: "Wait outside, then move into the cleared center.",
          see: "A center circle appears before two outward donut rings",
          detail:
            "Let the center circle resolve, then step into it. The following two rings expand outward, leaving that center safe.",
          cues: ["donut", "sequence"],
          castActionIds: [40599],
          castBar: {
            abilityName: "Plain Pound",
            sourceIds: ["cgwiki", "poppoco", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "crystal-universe", "poppoco", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Halatali",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/98319325b98/",
      kind: "official",
      author: "Square Enix",
      revision: "current 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "patch-7-1",
      title: "Patch 7.1 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/4ae80e9471306053afa281e8704dd0ed13ce530a/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.1",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Halatali",
      url: "https://ffxiv.consolegameswiki.com/mediawiki/index.php?title=Halatali&oldid=1487918",
      kind: "wiki",
      revision: "oldid 1487918",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "crystal-universe",
      title: "FFXIV: Dungeon Guide — Halatali",
      url: "https://crystaluniverse.de/guides/final-fantasy/ffxiv-dungeon-guide-halatali/",
      kind: "article",
      author: "Crystal Universe",
      revision: "Patch 7.1 update",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "poppoco",
      title: "FF14 7.1: Halatali update information",
      url: "https://poppoco.com/ff14-7-1-halatali-9079/",
      kind: "article",
      author: "pyonnyan",
      revision: "2024-12-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ff14-beginner",
      title: "Halatali strategy guide",
      url: "https://ff14beginnersite.com/dungeons-halatali/",
      kind: "article",
      revision: "pre-7.1 bosses; unchanged trash only",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV English game sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
