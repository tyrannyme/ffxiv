import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Identity and listed cast actions are verified against local game sheets;
 * reaction advice is corroborated by current practitioner guides.
 */
export const THE_ABYSSAL_FRACTURE_GUIDE = {
  schemaVersion: 3,
  id: "the-abyssal-fracture-en-generated-1",
  dutyId: "cfc:964",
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
      id: "zeromus",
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
          id: "zeromus-abyssal-nox",
          type: "lead",
          placement: "lead",
          mechanicName: "Abyssal Nox",
          command: "Heal everyone to full, then take an unlit gap",
          see: "Abyssal Nox drops the party to 1 HP; light rays mark circles",
          detail:
            "The Doom is removed only at full HP. Avoid the large circles at the ends of the light rays while the party is healed.",
          cues: ["raidwide", "sequence"],
          castActionIds: [35575],
          castBar: {
            abilityName: "Abyssal Nox",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
        },
        {
          id: "zeromus-visceral-whirl",
          type: "mechanic",
          placement: "support",
          mechanicName: "Visceral Whirl",
          command: "Run into either small triangular safe spot",
          see: "Curved claws point out the perpendicular line attacks",
          detail:
            "Read the claw directions, not a fixed compass position. The safe triangles are at the arena edge and this also overlaps Void Bio later.",
          cues: ["lane", "sequence"],
          castActionIds: [35579, 35582],
          castBar: {
            abilityName: "Visceral Whirl",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
        },
        {
          id: "zeromus-big-bang-resolution",
          type: "mechanic",
          placement: "support",
          mechanicName: "Big Bang: still → stack → spread",
          command: "Stop completely, stack, then spread your circles",
          see: "Acceleration Bomb expires during the next Visceral Whirl",
          detail:
            "Do not move or attack as the countdown expires. The following stack marker resolves before the personal spread markers.",
          cues: ["sequence", "stack"],
          castActionIds: [35587],
          castBar: {
            abilityName: "Big Bang",
            sourceIds: ["consolegameswiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
        },
        {
          id: "zeromus-meteor-impact",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor Impact",
          command: "Spread out and stretch your tether fully",
          see: "The center meteor tethers every player with a blue line",
          detail:
            "Keep the tethers separate. A short, spiky tether kills its player; after Void Meteor, keep your line off the cracked meteors too.",
          cues: ["spread", "proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
        },
        {
          id: "zeromus-black-hole",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Black Hole",
          command: "Stay behind the rotating line; avoid the growing orb",
          see: "Arrowed line telegraph rotates while a corner orb expands",
          detail:
            "Follow behind the line as it turns, then pass through the opening to the corner away from the black hole. Contact with the orb is lethal.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
        },
        {
          id: "zeromus-flow-of-the-abyss",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Flow of the Abyss",
          command: "Move out of the tethered crack, then spread",
          see: "Zeromus tethers a white crack as every player is marked",
          detail:
            "The crack marks the broad line attack. Each player then drops a persistent circle, so do not place yours under the group.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
        },
        {
          id: "zeromus-chasmic-nails",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Chasmic Nails",
          command: "Dodge the first cone, then step into its cleared space",
          see: "Five cone telegraphs appear in a non-overlapping sequence",
          detail:
            "Each resolved cone becomes safe for the next hit. Move sideways into the neighboring cleared wedge rather than crossing later telegraphs.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "consolegameswiki",
      title: "The Abyssal Fracture",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Abyssal_Fracture",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Abyssal Fracture - Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-abyssal-fracture",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data mining: Action and BNpcName sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
