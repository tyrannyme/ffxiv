import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs come from the current authoring packet and BossMod; visual priorities
 * are corroborated by current practitioner guides. Cast bars are deliberately omitted until they
 * are checked in the game.
 */
export const THE_UNDERKEEP_GUIDE = {
  schemaVersion: 3,
  id: "the-underkeep-en-generated-1",
  dutyId: "cfc:1027",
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
      id: "gargant",
      order: 10,
      kind: "boss",
      name: "Gargant",
      bossNameId: 13753,
      watch: {
        enterWhen: [{ type: "target", names: ["Gargant"], nameIds: [13753] }],
      },
      cards: [
        {
          id: "gargant-aerial-ambush",
          type: "lead",
          placement: "lead",
          mechanicName: "Aerial Ambush",
          command: "Track its pipe · Move out of the charge lane",
          see: "Gargant climbs into a pipe and disappears behind falling sand",
          detail:
            "Follow the pipe it takes. It charges straight across the arena from the pipe where it reappears; the later Earthsong overlap makes losing track especially costly.",
          cues: ["lane", "sequence"],
          castActionIds: [42542, 42543],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "digital-phablet", "bossmod"],
          },
        },
        {
          id: "gargant-earthsong-debris",
          type: "mechanic",
          placement: "support",
          mechanicName: "Earthsong + Sedimentary Debris",
          command: "Find a sphere gap · Then spread your marker",
          see: "Sand spheres appear, followed by circular markers on players",
          detail:
            "Avoid both waves from the sand spheres before placing the marked circles apart. This can overlap Aerial Ambush, so retain the charge lane first.",
          cues: ["sequence", "spread"],
          castActionIds: [42544, 43135, 43160],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "digital-phablet", "bossmod"],
          },
        },
      ],
    },
    {
      id: "soldier-s0",
      order: 20,
      kind: "boss",
      name: "Soldier S0",
      bossNameId: 13757,
      watch: {
        enterWhen: [{ type: "target", names: ["Soldier S0"], nameIds: [13757] }],
      },
      cards: [
        {
          id: "soldier-s0-sector-bisector",
          type: "lead",
          placement: "lead",
          mechanicName: "Sector Bisector",
          command: "Watch the last clone · Go to its safe half",
          see: "A ring of clones vanishes one by one; its sword side glows blue",
          detail:
            "Only the final remaining clone resolves the half-room cleave. Use the glowing sword side to identify the dangerous half, then take the other side.",
          cues: ["cleave", "sequence"],
          castActionIds: [42562, 42563, 42566, 42567],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "digital-phablet", "bossmod"],
          },
        },
        {
          id: "soldier-s0-ordered-fire-static-force",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ordered Fire + Static Force",
          command: "Take the open corner · Keep your cone away",
          see: "Corner cannon lines appear as each player is marked for a cone",
          detail:
            "Use the corner outside both cannon lanes, then spread your cones so they do not clip the party. Do not solve the cones by stepping into a cannon lane.",
          cues: ["lane", "spread"],
          castActionIds: [42572, 42573, 42574, 42575],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "digital-phablet", "bossmod"],
          },
        },
      ],
    },
    {
      id: "valia-pira",
      order: 30,
      kind: "boss",
      name: "Valia Pira",
      bossNameId: 13749,
      watch: {
        enterWhen: [{ type: "target", names: ["Valia Pira"], nameIds: [13749] }],
      },
      cards: [
        {
          id: "valia-pira-coordinate-march",
          type: "lead",
          placement: "lead",
          mechanicName: "Coordinate March",
          command: "Follow the orb path · Leave each cross before it fires",
          see: "Purple moving spheres approach pink orbs on the floor grid",
          detail:
            "Each collision creates a cross-shaped blast on that tile. Read the purple sphere's route, move for its next collision, then re-check before the following one resolves.",
          cues: ["sequence", "lane"],
          castActionIds: [42513, 42514, 42737],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "digital-phablet", "bossmod"],
          },
        },
        {
          id: "valia-pira-electric-field",
          type: "mechanic",
          placement: "support",
          mechanicName: "Electric Field",
          command: "Claim a wide gap · Spread before the cones grow",
          see: "Large conal telegraphs cover the floor and point at players",
          detail:
            "The cones expand after a delay. Choose one of the larger safe regions early and give other players room for their own conal marker.",
          cues: ["spread", "sequence"],
          castActionIds: [42519, 42521, 43261],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "digital-phablet", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Underkeep Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/the-underkeep-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-03-28",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "digital-phablet",
      title: "Completing the Underkeep Dungeon Guide for Final Fantasy XIV",
      url: "https://www.digitalphablet.com/gaming/completing-the-underkeep-dungeon-guide-for-final-fantasy-xiv/",
      kind: "article",
      author: "Emily Smith",
      revision: "2025-03-26",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Underkeep modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Dungeon/D10Underkeep",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition 1027",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
