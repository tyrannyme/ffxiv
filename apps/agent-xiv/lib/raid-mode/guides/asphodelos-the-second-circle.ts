import type { EncounterGuide } from "../types";

/**
 * Covers the normal-mode Second Circle. This deliberately covers only P2N mechanics; Savage
 * variants are not evidence for this guide.
 */
export const ASPHODELOS_THE_SECOND_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "asphodelos-the-second-circle-en-generated-1",
  dutyId: "cfc:810",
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
      id: "hippokampos",
      order: 10,
      kind: "boss",
      name: "Hippokampos",
      bossNameId: 10348,
      watch: {
        enterWhen: [{ type: "target", names: ["Hippokampos"], nameIds: [10348] }],
      },
      cards: [
        {
          id: "spoken-cataract-safe-quadrant",
          type: "lead",
          placement: "lead",
          mechanicName: "Spoken Cataract",
          command: "Take the quadrant behind the head and beside the body.",
          see: "The detached head and body point in different directions",
          detail:
            "The head cleaves the half of the arena it faces, while the body fires a line. The open quadrant is behind the head's arrow and off either side of the body's arrow. Use the drains to reach it when the arena is flooded.",
          cues: ["cleave", "lane"],
          castActionIds: [26615, 26616, 26617],
          castBar: {
            abilityName: "Spoken Cataract",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "sewage-deluge-safe-ground",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sewage Deluge",
          command: "Move onto a platform or drain; stay out of water.",
          see: "Water rises after the raidwide and most floor tiles flood",
          detail:
            "The raised platforms and connecting drains remain safe. Floodwater applies Dropsy, so plan every following movement through those paths until the arena drains.",
          cues: ["poison"],
          castActionIds: [26614],
          castBar: {
            abilityName: "Sewage Deluge",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "tainted-flood-predatory-sight",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tainted Flood → Predatory Sight",
          command: "Spread circles, then pair up for triangle markers.",
          see: "Personal circles resolve, then everyone gains a triangle marker",
          detail:
            "First leave space between marked players. Then regroup with at least one other player for Predatory Sight; on the flooded arena, use the same safe platform or a drain rather than crossing water.",
          cues: ["spread", "stack"],
          castActionIds: [26632, 26634],
          castBar: {
            abilityName: "Tainted Flood",
            followupAbilityNames: ["Predatory Sight"],
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "dissociation-shockwave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dissociation / Shockwave",
          command: "Get to the head's safe side; aim knockback across a drain.",
          see: "The detached head waits at an arena edge; a platform gains a knockback marker",
          detail:
            "Dissociation cleaves the half facing the detached head, so take the opposite half before it dashes. When Shockwave overlaps it, either negate the knockback or line up to land across a drain—not into floodwater.",
          cues: ["knockback", "sequence"],
          castActionIds: [26628, 26631],
          castBar: {
            abilityName: "Dissociation",
            followupAbilityNames: ["Shockwave"],
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "coherence-split-tank",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Coherence",
          command: "Party: stack together. Marked tank: separate and mitigate.",
          see: "One tank gains a proximity marker while another player has a line-stack marker",
          detail:
            "Keep the party with the line-stack target on one side of the boss. The proximity-marked tank runs to the other side and uses mitigation; heal both simultaneous hits.",
          cues: ["line-stack", "tankbuster"],
          castActionIds: [26625],
          castBar: {
            abilityName: "Coherence",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
          roleNotes: {
            tank: "The proximity-marked tank separates; both tanks mitigate their hit.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
        },
        {
          id: "doubled-impact-share",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Doubled Impact",
          command: "Tanks stack and mitigate the shared buster.",
          see: "Hippokampos begins casting Doubled Impact on the main tank",
          detail:
            "This hit is shared by both tanks. The non-targeted tank should move in promptly; keep other party members clear.",
          cues: ["tankbuster"],
          castActionIds: [26638],
          castBar: {
            abilityName: "Doubled Impact",
            sourceIds: ["icy-veins", "gamer-guides", "game-data"],
          },
          roleNotes: {
            tank: "Meet the main tank and use personal mitigation.",
          },
          trust: {
            facts: "verified",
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
      id: "icy-veins",
      title: "The Second Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-second-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2021-12-22",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "(P2N) The Hippokampos — Asphodelos: Second Circle",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/pandaemonium-raid/boss-fights-normal/p2n-the-hippokampos-asphodelos-second-circle",
      kind: "article",
      author: "Ben Chard",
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
