import type { EncounterGuide } from "../types";

/**
 * Identity and action data are verified against local game sheets and BossMod; current
 * player-facing responses are corroborated with two post-rework practitioner guides.
 */
export const THE_DROWNED_CITY_OF_SKALLA_GUIDE = {
  schemaVersion: 3,
  id: "the-drowned-city-of-skalla-en-generated-1",
  dutyId: "cfc:279",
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
      id: "kelpie",
      order: 10,
      kind: "boss",
      name: "Kelpie",
      bossNameId: 6907,
      watch: {
        enterWhen: [{ type: "target", names: ["Kelpie"], nameIds: [6907] }],
      },
      cards: [
        {
          id: "kelpie-hydro-pull-push",
          type: "lead",
          placement: "lead",
          mechanicName: "Hydro Pull / Hydro Push",
          command: "Pull: run away. Push: run to Kelpie.",
          see: "Kelpie moves to an edge and casts Hydro Pull or Hydro Push",
          detail:
            "Read the cast name before moving: both displace the party toward the dangerous water around the platform.",
          cues: ["knockback", "push"],
          castActionIds: [9809, 9810],
          castBar: {
            abilityName: "Hydro Pull",
            alternateAbilityNames: ["Hydro Push"],
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "kelpie-bloody-puddle",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bloody Puddle",
          command: "Spread the puddles, then kite your tethered orb clear.",
          see: "Two players receive large circle markers and water-orb tethers",
          detail:
            "Use open platform space and keep moving if tethered; handle the next Pull or Push before optimizing the orb path.",
          cues: ["spread", "sequence"],
          castActionIds: [9812, 9755],
          castBar: {
            abilityName: "Bloody Puddle",
            sourceIds: ["gamer-escape", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "gamer-escape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "the-old-one",
      order: 20,
      kind: "boss",
      name: "the Old One",
      bossNameId: 6908,
      watch: {
        enterWhen: [{ type: "target", names: ["the Old One"], nameIds: [6908] }],
      },
      cards: [
        {
          id: "old-one-order-to-detonate",
          type: "lead",
          placement: "lead",
          mechanicName: "Order to Detonate",
          command: "Switch to every Subservient; kill them before detonation.",
          see: "The Old One becomes invulnerable and begins Order to Detonate",
          detail:
            "The first add wave dies to normal attacks. In the transformed second wave, use the Spriggan action on the adds instead of normal attacks.",
          cues: ["adds", "raidwide"],
          castActionIds: [9819],
          castBar: {
            abilityName: "Order to Detonate",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "hrodric-poisontongue",
      order: 30,
      kind: "boss",
      name: "Hrodric Poisontongue",
      bossNameId: 6910,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Hrodric Poisontongue"],
            nameIds: [6910],
          },
        ],
      },
      cards: [
        {
          id: "hrodric-text-tells",
          type: "lead",
          placement: "lead",
          mechanicName: "Claws, tail, and Spin",
          command: "Read the text: leave front, rear, or run to edge.",
          see: "The claws or tail message appears, or Hrodric goes to centre",
          detail:
            "These have no cast bar: claws cleave the front, tail hits the rear, and The Spin is a centre proximity hit.",
          cues: ["cleave", "proximity"],
          castActionIds: [9825, 9827, 9828],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "hrodric-chaos-marks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cross / Circle of Chaos",
          command: "Cross: freeze. Circle: take it away from party.",
          see: "A player receives a cross-shaped or circular Chaos marker",
          detail:
            "The marked Cross player holds still so everyone else can dodge its arms. The marked Circle player moves away before the circle detonates.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "hrodric-eye-of-the-fire",
          type: "mechanic",
          placement: "support",
          mechanicName: "Eye of the Fire",
          command: "Turn away from Hrodric before the gaze resolves.",
          see: "Hrodric casts Eye of the Fire",
          detail: "Looking at the boss applies Confusion.",
          castActionIds: [9829],
          castBar: {
            abilityName: "Eye of the Fire",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Console Games Wiki: The Drowned City of Skalla",
      url: "https://ffxiv.consolegameswiki.com/wiki/Skalla",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Eorzean Tavern: The Drowned City of Skalla Dungeon Guide",
      url: "https://eorzeantavern.com/the-drowned-city-of-skalla/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Gamer Escape: The Drowned City of Skalla",
      url: "https://ffxiv.gamerescape.com/wiki/The_Drowned_City_of_Skalla",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Drowned City of Skalla modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D09DrownedCityOfSkalla",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
