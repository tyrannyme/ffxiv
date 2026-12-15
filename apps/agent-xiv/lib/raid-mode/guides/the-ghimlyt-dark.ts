import type { EncounterGuide } from "../types";

/**
 * Stable target and action identities come from local game data and BossMod; current mechanic
 * priority is corroborated by current dungeon references after the 6.5 Duty Support encounter
 * adjustments.
 */
export const THE_GHIMLYT_DARK_GUIDE = {
  schemaVersion: 3,
  id: "the-ghimlyt-dark-en-generated-1",
  dutyId: "cfc:611",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
    prepSectionId: "battlefield-events",
  },
  sections: [
    {
      id: "battlefield-events",
      order: 5,
      kind: "prep",
      name: "Battlefield events",
      cards: [
        {
          id: "mark-ii-cermet-blade",
          type: "duty-note",
          placement: "lead",
          when: "Schola Mark II Colossus: Unbreakable Cermet Blade",
          severity: "wipe-risk",
          command: "Run under Kan-E-Senna's barrier",
          see: "Kan-E-Senna calls you to her as the colossus begins its long cast",
          detail:
            "The barrier is the safe area for the otherwise arena-wide blast. Do not remain outside to finish a cast.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "mark-iii-b-magitek-colossus",
      order: 10,
      kind: "boss",
      name: "Mark III-B magitek colossus",
      bossNameId: 7855,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Mark III-B magitek colossus"],
            nameIds: [7855],
          },
        ],
      },
      cards: [
        {
          id: "mark-iii-magitek-slash",
          type: "lead",
          placement: "lead",
          mechanicName: "Magitek Slash",
          command: "Stand beside the first cone, then follow it",
          see: "A wide cone appears and arrows around the boss show its rotation",
          detail:
            "The cone keeps rotating and leaves burning puddles behind. Let the first hit fade, then sidestep into that cleared wedge as the pattern moves.",
          cues: ["sequence", "cleave"],
          castActionIds: [14196, 14197, 14670, 14671],
          castBar: {
            abilityName: "Magitek Slash",
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamerescape", "bossmod"],
          },
        },
        {
          id: "mark-iii-stack-spread",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Magitek Ray / Wild Fire Beam",
          command: "Stack for Ray; spread for Wild Fire Beam",
          see: "One player gets a stack marker, or every player gets a large circle",
          cues: ["stack", "spread"],
          castActionIds: [14191, 14194],
          castBar: {
            abilityName: "Magitek Ray",
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamerescape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "prometheus",
      order: 20,
      kind: "boss",
      name: "Prometheus",
      bossNameId: 7856,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Prometheus"],
            nameIds: [7856],
          },
        ],
      },
      cards: [
        {
          id: "prometheus-tunnel-freezing-missiles",
          type: "lead",
          placement: "lead",
          mechanicName: "Tunnel / Freezing Missile",
          command: "Move center; find the glowing wall and sidestep",
          see: "Prometheus burrows, a wall glows red, and later four edge proximity markers appear",
          detail:
            "Take the proximity hits near the middle, then avoid the straight charge from the glowing wall. Its fiery path lingers after the dash.",
          cues: ["proximity", "lane"],
          castActionIds: [13403, 13404],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamerescape", "bossmod"],
          },
        },
        {
          id: "prometheus-oil-shower",
          type: "mechanic",
          placement: "support",
          mechanicName: "Oil Shower",
          command: "Move to Prometheus's front",
          see: "Oil Shower begins casting",
          detail: "The 270-degree rear and side cone leaves only the front safe.",
          cues: ["cleave"],
          castActionIds: [13398],
          castBar: {
            abilityName: "Oil Shower",
            sourceIds: ["gamerescape", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamerescape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "julia-quo-soranus",
      order: 30,
      kind: "boss",
      name: "Julia quo Soranus and Annia quo Soranus",
      bossNameId: 7857,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Julia quo Soranus", "Annia quo Soranus"],
            nameIds: [7857],
          },
        ],
      },
      cards: [
        {
          id: "soranus-crosshatch",
          type: "lead",
          placement: "lead",
          mechanicName: "Crosshatch",
          command: "Keep moving through the narrow line gaps",
          see: "Thin lines cross the arena as Crossbones projectiles pass back and forth",
          detail:
            "After one sister falls, the lines resolve in sequence; after the second, each player also receives Covering Fire, so spread while finding the next gap.",
          cues: ["lane", "sequence"],
          castActionIds: [14115, 14116, 14411, 14412, 14413, 14697, 14698, 14699],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "bossmod"],
          },
        },
        {
          id: "soranus-imperial-authority",
          type: "mechanic",
          placement: "support",
          mechanicName: "Imperial Authority",
          command: "Kill the sisters before the cast completes",
          see: "Both sisters return to center and begin a very long cast",
          detail: "This is the final wipe cast after the second Crosshatch sequence.",
          cues: ["raidwide"],
          castActionIds: [14129, 14130],
          castBar: {
            abilityName: "Imperial Authority",
            sourceIds: ["consolegameswiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Ghimlyt Dark",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/33a05f144e4/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "consolegameswiki",
      title: "The Ghimlyt Dark",
      url: "https://ffxiv.consolegameswiki.com/wiki/Ghimlyt_Dark",
      kind: "wiki",
      revision: "current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "The Ghimlyt Dark",
      url: "https://ffxiv.gamerescape.com/wiki/The_Ghimlyt_Dark",
      kind: "wiki",
      revision: "current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Ghimlyt Dark modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D15GhimlytDark",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
