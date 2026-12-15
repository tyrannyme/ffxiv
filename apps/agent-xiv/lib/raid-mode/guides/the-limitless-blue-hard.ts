import type { EncounterGuide } from "../types";

/**
 * Covers CFC 88. The platform interactions are the encounter's consequential cues; unverified add
 * and back-phase actors are not trackers.
 */
export const THE_LIMITLESS_BLUE_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-limitless-blue-hard-en-generated-1",
  dutyId: "cfc:88",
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
      id: "bismarck",
      order: 10,
      kind: "boss",
      name: "Bismarck",
      bossNameId: 3649,
      watch: {
        enterWhen: [{ type: "target", names: ["Bismarck"], nameIds: [3649] }],
      },
      cards: [
        {
          id: "field-generator-cetacean-rage",
          type: "lead",
          placement: "lead",
          mechanicName: "Cetacean Rage",
          command: "Use the Field Generator as Bismarck dives.",
          see: "Bismarck dips beneath the island before ramming it",
          detail:
            "A player must activate the central Magitek Field Generator just before the ram. Missing it, or using it too early, removes much more Island Integrity; the party wipes when the island fails.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamer-escape", "thonky"],
          },
        },
        {
          id: "dragonkillers-board-carapace",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dragonkillers → Chitin Carapace",
          command: "Fire both Dragonkillers, then board Bismarck.",
          see: "The duty announces that the Dragonkillers are readied",
          detail:
            "Use both harpoons promptly or they deactivate and the cycle repeats. Once Bismarck is chained alongside the island, jump onto his back; the Chitin Carapace can only be damaged while you have Whaleback there.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamer-escape", "thonky"],
          },
        },
        {
          id: "sanuwas-separate-and-burn",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ul'sanuwa and So'sanuwa",
          command: "Separate the Sanuwas; kill both before Breach Blast.",
          see: "The blue Ul'sanuwa and green So'sanuwa appear",
          detail:
            "Tanks keep one each apart and face their cleaves away. If the pair are too close, they gain defensive buffs; if either lives through Breach Blast, the hit is usually a wipe. Avoid the roaming tornadoes while burning them.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Take one Sanuwa each, keep them apart, and face both away.",
            healer: "Prepare party mitigation and recovery for Breach Blast.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "gamer-escape", "thonky"],
          },
        },
        {
          id: "vapor-bubbles-weather",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Vapor Bubbles",
          command: "Kill bubbles in rain; leave them in thunder.",
          see: "Vapor Bubbles appear as the weather changes",
          detail:
            "In rain, kill the bubbles before their water attacks cover the island. In thunderstorms, leave them alive: killing one calls a heavy lightning strike on a player, while the storm destroys the bubbles itself. Do not stack for the lightning.",
          cues: ["adds", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["consolegameswiki", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 88, TerritoryType 436, and BNpcName 3649",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "consolegameswiki",
      title: "The Limitless Blue (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Limitless_Blue_(Hard)",
      kind: "wiki",
      revision: "oldid 1439347",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Limitless Blue (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/The_Limitless_Blue_(Hard)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Limitless Blue (Hard) — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-limitless-blue-hard",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
