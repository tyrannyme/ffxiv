import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Local sheets establish duty, target, and action identity; the reaction
 * cues are corroborated by current normal guides.
 */
export const THE_INTERPHOS_GUIDE = {
  schemaVersion: 3,
  id: "the-interphos-en-generated-1",
  dutyId: "cfc:984",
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
      id: "queen-eternal",
      order: 10,
      kind: "boss",
      name: "Queen Eternal",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Queen Eternal"],
            nameIds: [13029, 13611],
          },
        ],
      },
      cards: [
        {
          id: "aethertithe-distorted-cone",
          type: "lead",
          placement: "lead",
          mechanicName: "Aethertithe",
          command: "Leave the distorted cone; move into the cleared side.",
          see: "The green arena grid bends into a cone toward the Queen",
          detail:
            "The distorted sector pulls players in and kills them. The three cones cover left, right, and middle in a variable order; staying near the boss keeps the next safe side reachable.",
          cues: ["sequence"],
          castActionIds: [36604],
          castBar: {
            abilityName: "Aethertithe",
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins"],
          },
        },
        {
          id: "legitimate-force-hands",
          type: "mechanic",
          placement: "support",
          mechanicName: "Legitimate Force",
          command: "Dodge the first high hand; read the second independently.",
          see: "One raised hand glows above the arena",
          detail:
            "The first half-wide strike is followed by another. Read each hand: the same side can be struck twice, so do not assume the follow-up swaps sides.",
          cues: ["cleave", "sequence"],
          castActionIds: [36638, 36639, 36640, 36641],
          castBar: {
            abilityName: "Legitimate Force",
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins"],
          },
        },
        {
          id: "castellation-elevation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Castellation",
          command: "Align with a wall gap at your current height.",
          see: "Two castle walls with high and low openings approach",
          detail:
            "Use a high opening while floating and a low opening while grounded. Gravity changes before the second wall, so check your height again or be pushed off the platform.",
          cues: ["lane", "sequence"],
          castActionIds: [36613],
          castBar: {
            abilityName: "Castellation",
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins"],
          },
        },
        {
          id: "absolute-authority-priorities",
          type: "mechanic",
          placement: "support",
          mechanicName: "Absolute Authority",
          command: "Flares out; pair triangles; then stop and look away.",
          see: "DPS receive Flare arrows, then all players receive red triangles",
          detail:
            "Take the four Flares to separate edges, return to pair for Abandonment while dodging circles, then stop for Authority's Hold. During the final gaze, face away from the marked healers; sustained raid damage needs mitigation and healing throughout.",
          cues: ["proximity", "sequence"],
          castActionIds: [36619, 36626],
          castBar: {
            abilityName: "Absolute Authority",
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins"],
          },
        },
        {
          id: "dynastic-diadem-front",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dynastic Diadem",
          command: "Run into the front-center safe circle.",
          see: "Queen Eternal begins the Dynastic Diadem cast after the cutscene",
          detail:
            "This final-phase donut leaves its safe area directly in front of the boss. Keep party mitigation ready for the following Royal Banishment pulses and cones.",
          cues: ["donut", "raidwide"],
          castActionIds: [40058],
          castBar: {
            abilityName: "Dynastic Diadem",
            followupAbilityNames: ["Royal Banishment"],
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "official-lodestone",
      title: "Eorzea Database: Queen Eternal",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/npc/enemy/fe4cfcea1c8/",
      kind: "official",
      revision: "current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Interphos — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-interphos",
      kind: "article",
      author: "Thonky",
      revision: "current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Interphos Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-interphos-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-07-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
