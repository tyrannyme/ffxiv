import type { EncounterGuide } from "../types";

/** Reaction-first, normal-mode guide for Phoinix (P3N). */
export const ASPHODELOS_THE_THIRD_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "asphodelos-the-third-circle-en-generated-1",
  dutyId: "cfc:806",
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
      id: "phoinix",
      order: 10,
      kind: "boss",
      name: "Phoinix",
      bossNameId: 10720,
      watch: {
        enterWhen: [{ type: "target", names: ["phoinix"], nameIds: [10720] }],
        phases: [
          {
            id: "phoinix-opening",
            order: 1,
            name: "Phoinix",
            enterWhen: [{ type: "target", names: ["phoinix"], nameIds: [10720] }],
          },
          {
            id: "sunbird-interment",
            order: 2,
            name: "Sunbirds",
            enterWhen: [
              {
                type: "target",
                names: ["sunbird"],
                nameIds: [10722, 10723, 10724],
              },
            ],
          },
          {
            id: "phoinix-rebirth",
            order: 3,
            name: "Phoinix Reborn",
            enterWhen: [{ type: "target", names: ["phoinix"], nameIds: [10720] }],
          },
        ],
      },
      cards: [
        {
          id: "experimental-fireplume-orbs",
          type: "lead",
          placement: "lead",
          mechanicName: "Experimental Fireplume",
          command: "One orb: go out. Many: go center, then out.",
          see: "One huge orb or many small orbs rise around Phoinix",
          detail:
            "The huge orb explodes in the center. Small orbs resolve around the edge before the final blast under Phoinix: wait in the center, then move into an edge space cleared by the first explosions.",
          cues: ["sequence"],
          castActionIds: [26262, 26264],
          castBar: {
            abilityName: "Experimental Fireplume",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "darkened-fire-brightened-fire",
          type: "mechanic",
          placement: "support",
          mechanicName: "Darkened Fire → Brightened Fire",
          command: "Marked players cover a fire; everyone else spread.",
          see: "Four dark flames appear and four players receive black markers",
          detail:
            "Put each marked AoE on a darkened fire to destroy it before Darkened Blaze finishes. Unmarked players stay clear of the marked players' circles.",
          cues: ["adds", "spread"],
          castActionIds: [26297, 26300],
          castBar: {
            abilityName: "Darkened Fire",
            followupAbilityNames: ["Brightened Fire"],
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "cinderwing-opposite-side",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cinderwing",
          command: "Move to Phoinix's opposite side.",
          see: "Phoinix casts Left Cinderwing or Right Cinderwing",
          detail:
            "The named side of Phoinix is cleaved. Right Cinderwing is safe on its left; Left Cinderwing is safe on its right.",
          cues: ["cleave"],
          castActionIds: [26292, 26293],
          castBar: {
            abilityName: "Right Cinderwing",
            alternateAbilityNames: ["Left Cinderwing"],
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "sunbirds-separate-and-kill",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sunbirds",
          command: "Tanks split the sunbirds; kill them apart.",
          see: "Two targetable sunbirds appear during the Phoinix Fire gauge",
          detail:
            "Take one to each side so their large circles do not overlap. After they die, place the next pair in empty spaces; their death circles leave the center safe for Dead Rebirth.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up one each and keep the two sunbirds apart.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "fledgling-flight-spawn-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fledgling Flight",
          command: "Start at the last bird; follow the first blast.",
          see: "Sparkfledged appear one at a time around the arena",
          detail:
            "Their inward cones resolve in spawn order. Stand by the last bird, then move into the space cleared by the first cone.",
          cues: ["sequence"],
          castActionIds: [26282, 26283],
          castBar: {
            abilityName: "Fledgling Flight",
            followupAbilityNames: ["Ashen Eye"],
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "devouring-brand-intercardinals",
          type: "mechanic",
          placement: "support",
          mechanicName: "Devouring Brand",
          command: "Use an intercardinal quadrant; leave it for puddles.",
          see: "Flame lines advance inward from the cardinal edges",
          detail:
            "The lines form a plus through the center, leaving intercardinal quadrants safe. If Searing Breeze follows, move as the ground AoEs are placed rather than staying in the quadrant.",
          cues: ["lane", "spread"],
          castActionIds: [26270, 26271],
          castBar: {
            abilityName: "Devouring Brand",
            followupAbilityNames: ["Searing Breeze"],
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "trail-of-condemnation-side",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Trail of Condemnation",
          command: "Find Phoinix and stand beside its flight path.",
          see: "Phoinix leaves the arena and appears at an edge",
          detail:
            "It dashes across the arena in a damaging line. Spread if purple Flare of Condemnation markers appear during the dash.",
          cues: ["lane", "spread"],
          castActionIds: [26285, 26286, 26287, 26288],
          castBar: {
            abilityName: "Trail of Condemnation",
            followupAbilityNames: ["Flare of Condemnation"],
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "heat-of-condemnation-tanks",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Heat of Condemnation",
          command: "Tanks separate and mitigate.",
          see: "Phoinix casts Heat of Condemnation",
          detail:
            "Both tanks receive an AoE tankbuster. Keep the circles apart from each other and the party.",
          cues: ["tankbuster"],
          castActionIds: [26290, 26291],
          castBar: {
            abilityName: "Heat of Condemnation",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          roleNotes: {
            tank: "Separate before the cast resolves and use personal mitigation.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: Content Finder, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Third Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-third-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "(P3N) The Phoinix — Asphodelos: Third Circle",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/pandaemonium-raid/boss-fights-normal/p3n-the-phoinix-asphodelos-third-circle",
      kind: "article",
      author: "Matt Chard",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
