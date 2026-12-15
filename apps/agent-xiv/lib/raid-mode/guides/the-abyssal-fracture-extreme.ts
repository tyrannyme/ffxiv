import type { EncounterGuide } from "../types";

/**
 * Covers CFC 965 (Extreme, level synced). Cast identities and the Zeromus target identity are
 * corroborated by current guides and local data.
 */
export const THE_ABYSSAL_FRACTURE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-abyssal-fracture-extreme-en-generated-1",
  dutyId: "cfc:965",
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
      id: "zeromus-extreme",
      order: 10,
      kind: "boss",
      name: "Zeromus",
      bossNameId: 12586,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Zeromus"],
            nameIds: [12586],
          },
        ],
      },
      cards: [
        {
          id: "zeromus-extreme-abyssal-nox",
          type: "lead",
          placement: "lead",
          mechanicName: "Abyssal Nox",
          command: "Heal to full, then move through an unlit gap",
          see: "Abyssal Nox leaves everyone at 1 HP as rays mark circles",
          detail:
            "Full HP removes Doom. The light rays show the two successive large circles, so move to the next unlit space after the first resolves.",
          cues: ["raidwide", "sequence"],
          castActionIds: [35647],
          castBar: {
            abilityName: "Abyssal Nox",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "zeromus-extreme-visceral-whirl",
          type: "mechanic",
          placement: "support",
          mechanicName: "Visceral Whirl",
          command: "Take a triangular safe spot, then read the X marks",
          see: "Zeromus's claws telegraph perpendicular lines, then three X marks",
          detail:
            "The first claw lines leave two triangles. The X marks immediately fire diagonal crosses, creating a new pair of triangular safe spots.",
          cues: ["lane", "sequence"],
          castActionIds: [35651, 35654],
          castBar: {
            abilityName: "Visceral Whirl",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "zeromus-extreme-meteor-impact",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor Impact",
          command: "Take your assigned tether lane; stretch without crossing",
          see: "Comets tether players in two successive sets",
          detail:
            "Resolve the first set fully stretched and clear of the second set's paths. A crossed or short tether causes the sequence to fail; use the party's agreed meteor order.",
          cues: ["sequence", "proximity"],
          castActionIds: [35670],
          castBar: {
            abilityName: "Meteor Impact",
            sourceIds: ["aether-pf-strats", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["aether-pf-strats", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "zeromus-extreme-flow-of-the-abyss",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flow of the Abyss",
          command: "Dodge the fissure line, then resolve your marker",
          see: "A side fissure tethers Zeromus while stack, spread, or pair markers appear",
          detail:
            "The fissure covers a broad line. In your assigned quadrant, take the eight-player stack, partner the enumeration, or drop your spread away from others as marked.",
          cues: ["lane", "sequence"],
          castActionIds: [36090],
          castBar: {
            abilityName: "Flow of the Abyss",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
        {
          id: "zeromus-extreme-chasmic-nails",
          type: "mechanic",
          placement: "support",
          mechanicName: "Chasmic Nails",
          command: "Move into an early cleared wedge",
          see: "Five conal telegraphs resolve in sequence",
          detail:
            "Use a wedge cleared by one of the early cones to avoid the later hits. This can overlap fissure lines and ground AoEs, so keep reading both.",
          cues: ["cleave", "sequence"],
          castActionIds: [35704],
          castBar: {
            abilityName: "Chasmic Nails",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Abyssal Fracture Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-abyssal-fracture-extreme-trial-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "The Abyssal Fracture (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Abyssal_Fracture_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "aether-pf-strats",
      title: "Aether PF Strats: The Abyssal Fracture",
      url: "https://www.thepfstrat.com/ex/zeromus",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Ex7Zeromus",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex7Zeromus",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
