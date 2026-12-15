import type { EncounterGuide } from "../types";

/**
 * CFC, territory, and BNpcName identities are verified from current game data; action identities
 * and shapes are cross-checked in BossMod.
 */
export const LAPIS_MANALIS_GUIDE = {
  schemaVersion: 3,
  id: "lapis-manalis-en-generated-1",
  dutyId: "cfc:896",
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
      id: "albion",
      order: 10,
      kind: "boss",
      name: "Albion",
      bossNameId: 11992,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Albion"],
            nameIds: [11992],
          },
        ],
      },
      cards: [
        {
          id: "albion-roar-pillars",
          type: "lead",
          placement: "lead",
          mechanicName: "Roar of Albion",
          command: "Hide behind an intact ice pillar",
          see: "The platform is covered by the Roar telegraph; ice pillars remain",
          detail:
            "Keep away from the pillar tethered for Icebreaker so at least one blocker survives. Albion's roar is line-of-sight damage; do not stand in the open.",
          cues: ["raidwide"],
          castActionIds: [31364],
          castBar: {
            abilityName: "Roar of Albion",
            sourceIds: ["gamespot", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamespot", "icy-veins", "bossmod"],
          },
        },
        {
          id: "albion-stampede-slam",
          type: "mechanic",
          placement: "support",
          mechanicName: "Call of the Mountain + Slam",
          command: "Use an open lane; dodge Albion's shown side",
          see: "Snowy stampede bands form at both sides as Albion readies a left or right slam",
          detail:
            "The slam is Albion's left or right, relative to his facing. Re-check both stampede lanes during the overlap.",
          cues: ["lane", "cleave"],
          castActionIds: [31356, 32813, 32814],
          castBar: {
            abilityName: "Call of the Mountain",
            followupAbilityNames: ["Left Slam", "Right Slam"],
            sourceIds: ["gamespot", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamespot", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "galatea-magna",
      order: 20,
      kind: "boss",
      name: "Galatea Magna",
      bossNameId: 10308,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Galatea Magna"],
            nameIds: [10308],
          },
        ],
      },
      cards: [
        {
          id: "galatea-tenebrism",
          type: "lead",
          placement: "lead",
          mechanicName: "Tenebrism",
          command: "Soak one tower; turn away before the gaze",
          see: "Four purple towers appear and Glassy Eyed is applied",
          detail:
            "Each tower needs one player. Spread your facing before Glassy Eyed resolves so you do not petrify another player.",
          cues: ["spread"],
          castActionIds: [31382],
          castBar: {
            abilityName: "Tenebrism",
            sourceIds: ["gamespot", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamespot", "icy-veins", "bossmod"],
          },
        },
        {
          id: "galatea-scarecrow-chase",
          type: "mechanic",
          placement: "support",
          mechanicName: "Scarecrow Chase",
          command: "Read portal numbers; dodge each cross in order",
          see: "Portals display one to four dots before Galatea jumps between them",
          detail:
            "Each numbered portal projects a cross-shaped line AoE when she arrives. A hit applies Doom, so healers should Esuna anyone clipped.",
          cues: ["sequence", "lane"],
          castActionIds: [31387, 32703],
          castBar: {
            abilityName: "Scarecrow Chase",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamespot", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "cagnazzo",
      order: 30,
      kind: "boss",
      name: "Cagnazzo",
      bossNameId: 11995,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Cagnazzo"],
            nameIds: [11995],
          },
        ],
      },
      cards: [
        {
          id: "cagnazzo-cursed-tide-flotsam",
          type: "lead",
          placement: "lead",
          mechanicName: "Cursed Tide + Fearsome Flotsam",
          command: "Kill Flotsam; stack Spring Tide and spread Neap Tide",
          see: "Cagnazzo casts Cursed Tide, then four Fearsome Flotsam appear",
          detail:
            "The add phase ends in Tsunami: any surviving Flotsam wipes the party. Resolve the delayed stack/spread markers while attacking the adds.",
          cues: ["adds", "stack"],
          castActionIds: [31130],
          castBar: {
            abilityName: "Cursed Tide",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
        },
        {
          id: "cagnazzo-hydraulic-ram",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hydraulic Ram",
          command: "Claim an unmarked safe corner; avoid its bomb",
          see: "Red charge lanes and circular bomb telegraphs cover the arena",
          detail:
            "A marked corner and its opposite are unsafe. The charge resolves after the telegraphs vanish and the cast finishes, so adjust if your chosen safe corner has a circle.",
          cues: ["lane", "sequence"],
          castActionIds: [32692],
          castBar: {
            abilityName: "Hydraulic Ram",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "ffxiv-datamining: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Lapis Manalis modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D11LapisManalis",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamespot",
      title: "Final Fantasy XIV 6.3 Lapis Manalis Dungeon Guide",
      url: "https://www.gamespot.com/articles/final-fantasy-xiv-6-3-lapis-manalis-dungeon-guide/1100-6510581/",
      kind: "article",
      author: "Jenny Zheng",
      revision: "2023-01-13",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Lapis Manalis Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/lapis-manalis-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-01-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Lapis Manalis — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/lapis-manalis",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
