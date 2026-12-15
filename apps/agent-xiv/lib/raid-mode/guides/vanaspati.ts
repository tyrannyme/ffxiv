import type { EncounterGuide } from "../types";

export const VANASPATI_GUIDE = {
  schemaVersion: 3,
  id: "vanaspati-en-generated-3",
  dutyId: "cfc:789",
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
      id: "terminus-snatcher",
      order: 10,
      kind: "boss",
      name: "Terminus Snatcher",
      bossNameId: 10717,
      watch: {
        enterWhen: [{ type: "target", names: ["Terminus snatcher"], nameIds: [10717] }],
      },
      cards: [
        {
          id: "terminus-snatcher-mouths-and-arm",
          type: "lead",
          placement: "lead",
          mechanicName: "Mouth Off with What Is Left / Right",
          command: "Use a closed mouth outside the raised-arm side.",
          see: "Speaking mouths appear as the boss raises an arm",
          detail:
            "Speaking mouths explode; the closed mouths are safe. The raised arm tells which side of the boss will be cleaved, so choose a closed mouth on its other side.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
        {
          id: "terminus-snatcher-lost-hope",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lost Hope",
          command: "Wait for the hand to point safe, then move once.",
          see: "A spinning hand appears above your head",
          detail:
            "Moving locks you into the hand's current direction. Take a small, deliberate movement when it points toward a safe mouth rather than trying to run through it.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
      ],
    },
    {
      id: "terminus-wrecker",
      order: 20,
      kind: "boss",
      name: "Terminus Wrecker",
      bossNameId: 10718,
      watch: {
        enterWhen: [{ type: "target", names: ["Terminus wrecker"], nameIds: [10718] }],
      },
      cards: [
        {
          id: "terminus-wrecker-aether-spray",
          type: "lead",
          placement: "lead",
          mechanicName: "Aether Siphon / Aether Spray",
          command: "Fire: take a free bubble. Water: stay central.",
          see: "The boss siphons fire or water after bubbles spawn",
          detail:
            "Fire Aether Spray is a roomwide hit: enter an unoccupied water bubble for fire immunity. Water Aether Spray knocks out from center: stay near center and aim between bubbles so you are not thrown into one or the burning edge.",
          cues: ["knockback", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "gamer-guides", "bossmod"],
          },
        },
      ],
    },
    {
      id: "svarbhanu",
      order: 30,
      kind: "boss",
      name: "Svarbhanu",
      bossNameId: 10719,
      watch: {
        enterWhen: [{ type: "target", names: ["Svarbhanu"], nameIds: [10719] }],
      },
      cards: [
        {
          id: "svarbhanu-aetherial-disruption",
          type: "lead",
          placement: "lead",
          mechanicName: "Aetherial Disruption",
          command: "Stand on the tile color opposite your marker.",
          see: "Red circles and blue triangles mark the floor; you receive one color",
          detail:
            "The marked color explodes. Match your personal red-circle or blue-triangle indicator against the floor, then stand in a lane of the other color; later Crumbling Sky can add spread or knockback to this decision.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
        {
          id: "svarbhanu-meteor-lanes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor phase",
          command: "Move into the lane without a meteor each wave.",
          see: "Svarbhanu leaves and three meteors line up over the floor lanes",
          detail:
            "Each wave covers three of the four lanes. Read the open lane anew and keep moving between waves while avoiding the small ground AoEs.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Vanaspati",
      url: "https://ffxiv.consolegameswiki.com/wiki/Vanaspati",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Endwalker — Vanaspati guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-endwalker-vanaspati-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "Terminus Wrecker Boss (Vanaspati)",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/dungeons/vanaspati/terminus-wrecker-boss-vanaspati",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Vanaspati modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Dungeon/D03Vanaspati",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
