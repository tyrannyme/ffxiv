import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Duty, target, and action identities are checked against the local
 * game-data mirror; priority is synthesized from current normal-mode guide evidence.
 */
export const RECOLLECTION_GUIDE = {
  schemaVersion: 3,
  id: "recollection-en-generated-1",
  dutyId: "cfc:1030",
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
      id: "zelenia",
      order: 10,
      kind: "boss",
      name: "Zelenia",
      bossNameId: 13861,
      watch: {
        enterWhen: [{ type: "target", names: ["Zelenia"], nameIds: [13861] }],
      },
      cards: [
        {
          id: "roseblood-bloom-open-tile",
          type: "lead",
          placement: "lead",
          mechanicName: "Roseblood Bloom",
          command: "Use an unlit tile · Keep clear of the center puddle",
          see: "The arena splits into slices and some gain a rose pattern",
          detail:
            "A hit on a rose tile spreads across that tile and connected rose tiles. First find an open tile, then resolve the paired in/out, sword cleave, or cone sequence from there.",
          cues: ["sequence", "lane"],
          castActionIds: [43091, 43093],
          castBar: {
            abilityName: "Roseblood Bloom",
            sourceIds: ["icy-veins", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-escape", "thonky", "game-data"],
          },
        },
        {
          id: "thunder-slash-read-rings",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thunder Slash",
          command: "Resolve in or out first · Then step through the opening cones",
          see: "Two rings and six cone telegraphs appear from the boss",
          detail:
            "The rings resolve in their appearance order while the cones fire one at a time. Prioritize the first in/out dodge, then move into a cone lane as it becomes safe.",
          cues: ["donut", "sequence"],
          castActionIds: [43078, 43079, 43082, 43083, 43084, 43085],
          castBar: {
            abilityName: "Thunder Slash",
            followupAbilityNames: ["Alexandrian Thunder IV"],
            sourceIds: ["icy-veins", "gamer-escape", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-escape", "thonky", "game-data"],
          },
        },
        {
          id: "shock-then-stock-break",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shock → Stock Break",
          command: "Spread the countdowns · Then stack until Stock Break finishes",
          see: "Everyone has a countdown circle, followed by a party stack marker",
          detail:
            "Move late to separate the repeated Shock puddles and leave room for others to escape. Stock Break hits four times, so remain with the marked player for every hit.",
          cues: ["spread", "stack"],
          castActionIds: [43056, 43086],
          castBar: {
            abilityName: "Shock",
            followupAbilityNames: ["Stock Break"],
            sourceIds: ["icy-veins", "gamer-escape", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-escape", "thonky", "game-data"],
          },
        },
        {
          id: "power-break-holy-hazard",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Power Break / Holy Hazard",
          command: "Use the sword's safe half · Move to the second cone gap",
          see: "The sword leans to one side, or two sets of broad cone telegraphs appear",
          detail:
            "Power Break cleaves the half indicated by the sword. Holy Hazard's first and second cone sets resolve in their displayed order; keep the second safe gap in mind before the first fires.",
          cues: ["cleave", "sequence"],
          castActionIds: [43112, 43113, 43120, 43121],
          castBar: {
            abilityName: "Power Break",
            alternateAbilityNames: ["Holy Hazard"],
            sourceIds: ["icy-veins", "gamer-escape", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-escape", "thonky", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Recollection Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/recollection-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-03-30",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "FFXIV Dawntrail Guide: Recollection",
      url: "https://gamerescape.com/2025/03/29/ffxiv-dawntrail-guide-recollection/",
      kind: "article",
      author: 'Michelle "Xenedra" Folts',
      revision: "2025-03-29",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Recollection — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/recollection",
      kind: "article",
      author: "Thonky",
      revision: "2025-03-26",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: Action and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
