import type { EncounterGuide } from "../types";

/**
 * Covers Anabaseios: The Twelfth Circle (normal, P12N). This deliberately excludes P12S-only
 * mechanics and phase-two material.
 */
export const ANABASEIOS_THE_TWELFTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "anabaseios-the-twelfth-circle-en-generated-1",
  dutyId: "cfc:942",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "athena",
      order: 10,
      kind: "boss",
      name: "Athena",
      bossNameId: 12377,
      watch: {
        enterWhen: [{ type: "target", names: ["Athena"], nameIds: [12377] }],
        phases: [
          {
            id: "athena-opening",
            order: 1,
            name: "Athena",
            enterWhen: [{ type: "target", names: ["Athena"], nameIds: [12377] }],
          },
          {
            id: "anthropoi",
            order: 2,
            name: "Anthropoi",
            enterWhen: [{ type: "target", names: ["anthropos"], nameIds: [12378] }],
          },
          {
            id: "athena-return",
            order: 3,
            name: "Athena Returns",
            enterWhen: [{ type: "target", names: ["Athena"], nameIds: [12377] }],
          },
        ],
      },
      cards: [
        {
          id: "trinity-of-souls-wing-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Trinity of Souls",
          command: "Dodge each glowing wing's half in its shown order.",
          see: "Athena's wings glow one after another",
          detail:
            "Each glow marks the half-room cleave that will resolve in that order. Move to the opposite half for the first wing, then cross after it resolves for the next wing.",
          cues: ["cleave", "sequence"],
          castActionIds: [33473, 33474],
          castBar: {
            abilityName: "Trinity of Souls",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "paradeigma-lines-and-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Paradeigma",
          command: "Dodge fixed lines; aim your tether away from everyone.",
          see: "Red and yellow orbs summon valkyries around the platform",
          detail:
            "Red-orb valkyries fire fixed lines across the arena. Yellow-orb valkyries tether players for aimed lines; tethered players separate and point their line away from both party and other tether targets.",
          cues: ["lane", "spread"],
          castActionIds: [33479],
          castBar: {
            abilityName: "Paradeigma",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "superchain-theory-ring-orb",
          type: "mechanic",
          placement: "support",
          mechanicName: "Superchain Theory",
          command: "Stand beneath the large orb tethered to a ring.",
          see: "Large orbs are tethered to small spheres or a ring",
          detail:
            "A small sphere becomes a point-blank explosion when it reaches its large orb; a ring becomes a donut. The ring-tethered large orb is safe for that resolution. When two rings have different tether lengths, use the short tether first, then move to the long tether.",
          cues: ["donut", "sequence"],
          castActionIds: [33468, 33469, 33470],
          castBar: {
            abilityName: "Superchain Theory",
            followupAbilityNames: ["Superchain Burst", "Superchain Coil"],
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "unnatural-enchainment-safe-panels",
          type: "mechanic",
          placement: "support",
          mechanicName: "Unnatural Enchainment",
          command: "Move onto an unchained panel before the floor breaks.",
          see: "Athena tethers to sections of the platform",
          detail:
            "The tethered sections disappear as the cast completes and the platform edge is lethal. Do not plan to jump across the missing panels; resolve the following mechanic from the remaining floor.",
          cues: ["sequence"],
          castActionIds: [33471],
          castBar: {
            abilityName: "Unnatural Enchainment",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "parthenos-sides",
          type: "mechanic",
          placement: "support",
          mechanicName: "Parthenos",
          command: "Move to either side of Athena's hitbox.",
          see: "A fast vertical line marker appears through Athena",
          detail:
            "The line down her center damages and lightly knocks back. On a reduced platform, take a side with enough room that the knockback cannot send you off the edge.",
          cues: ["lane", "knockback"],
          castActionIds: [33496],
          castBar: {
            abilityName: "Parthenos",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "anthropoi-kill-and-avoid",
          type: "mechanic",
          placement: "support",
          mechanicName: "Anthropoi",
          command: "Tank and kill the adds; dodge their frontals and circles.",
          see: "Athena vanishes and four anthropoi appear in a smaller arena",
          detail:
            "The adds use Ray of Light toward their tank and Clear Cut as a wide frontal. Players marked by Palladion move their circles to the edge so they do not clip the group.",
          cues: ["adds", "spread"],
          roleNotes: {
            tank: "Collect the anthropoi and keep their frontals off the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game-data"],
          },
        },
        {
          id: "dialogos-stack-then-spread",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Dialogos",
          command: "Share the stack marker, then spread for personal circles.",
          see: "A party stack marker appears before individual marked AoEs",
          detail:
            "Resolve the shared hit together, then immediately leave room between players for the following circles. This can overlap Paradeigma, so tethered players still aim their lines away.",
          cues: ["stack", "spread"],
          castActionIds: [33494, 33495],
          castBar: {
            abilityName: "Dialogos",
            sourceIds: ["icy-veins", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game-data"],
          },
        },
        {
          id: "glaukopis-tankbuster",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Glaukopis",
          command: "Tank: mitigate and face the line away from the party.",
          see: "Athena begins casting Glaukopis on the main tank",
          detail:
            "This is a line tankbuster. Keep Athena aimed away from the group and heal the tank afterward.",
          cues: ["tankbuster", "lane"],
          castActionIds: [33493],
          castBar: {
            abilityName: "Glaukopis",
            sourceIds: ["icy-veins", "game-data"],
          },
          roleNotes: {
            tank: "Use personal mitigation and keep the line clear of the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Twelfth Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-twelfth-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-05-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Condensed Raid Guides X: Twelve and Pandæmonium",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/5340624/",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
