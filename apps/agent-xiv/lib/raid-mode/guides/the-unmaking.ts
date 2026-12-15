import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Identity and action names are checked against local game data; mechanic
 * priority is synthesized from current normal-mode guide evidence.
 */
export const THE_UNMAKING_GUIDE = {
  schemaVersion: 3,
  id: "the-unmaking-en-generated-1",
  dutyId: "cfc:1115",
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
      id: "enuo",
      order: 10,
      kind: "boss",
      name: "Enuo",
      bossNameId: 14749,
      watch: {
        enterWhen: [{ type: "target", names: ["Enuo"], nameIds: [14749] }],
      },
      cards: [
        {
          id: "naught-grows-read-the-tether",
          type: "lead",
          placement: "lead",
          mechanicName: "Naught Grows",
          command: "Move far from the tethered voidgate",
          see: "A blue tether points from Enuo toward a voidgate",
          detail:
            "The large circle is centered on the tether's destination. Later, the tether can point into Enuo or two gates; stay clear of every tethered endpoint.",
          cues: ["proximity"],
          castActionIds: [49931, 49932],
          castBar: {
            abilityName: "Naught Grows",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
        },
        {
          id: "gaze-of-the-void-follow-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gaze of the Void",
          command: "Stand by the first cone · Follow the orb rotation",
          see: "Void orbs appear around Enuo in a clockwise or counterclockwise order",
          detail:
            "The cones fire away from Enuo in that appearance order. Start near the first resolved cone and move with the rotation into each new safe space.",
          cues: ["cleave", "sequence"],
          castActionIds: [49950],
          castBar: {
            abilityName: "Gaze of the Void",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
        },
        {
          id: "deep-freeze-separate-tanks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Deep Freeze",
          command: "Tanks separate · Everyone else stay far away",
          see: "Both tanks receive proximity markers",
          detail:
            "Use separate nearby edges or corners for the tank markers so their large blasts do not overlap the party or each other.",
          cues: ["proximity"],
          castActionIds: [49965],
          castBar: {
            abilityName: "Deep Freeze",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
        },
        {
          id: "dimension-zero-hold-line-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dimension Zero",
          command: "Stack in the line · Stay until all hits finish",
          see: "A player has a line-stack marker",
          detail:
            "This is a three-hit line stack. Keep the group with the marked player through the final hit, then heal before the next mechanic.",
          cues: ["line-stack"],
          castActionIds: [49969],
          castBar: {
            abilityName: "Dimension Zero",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Unmaking Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-unmaking-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2026-04-29",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Unmaking — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-unmaking",
      kind: "article",
      author: "Thonky",
      revision: "2026-05-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: Content Finder, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
