import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Brute Bomber's target identity is verified from BNpcName. Current
 * normal-mode guides corroborate the reaction advice; no objective index, action ID, cast-bar cue,
 * or arena orientation is claimed.
 */
export const AAC_LIGHT_HEAVYWEIGHT_M3_GUIDE = {
  schemaVersion: 3,
  id: "aac-light-heavyweight-m3-en-generated-1",
  dutyId: "cfc:989",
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
      id: "brute-bomber",
      order: 10,
      kind: "boss",
      name: "Brute Bomber",
      bossNameId: 13356,
      watch: {
        enterWhen: [{ type: "target", names: ["Brute Bomber"], nameIds: [13356] }],
      },
      cards: [
        {
          id: "fuses-of-fury-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Fuses of Fury",
          command: "Start by long fuses · Move into short-fuse gaps",
          see: "Eight bombs appear; half have short fuses and half long",
          detail:
            "The short-fuse bombs explode first. Wait with the long-fuse group, then use the space the short-fuse bombs vacated before the long fuses detonate.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamer-escape", "stingknight-video"],
          },
        },
        {
          id: "barbarous-barrage-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Barbarous Barrage",
          command: "Soak one tower · Aim its knockback away from fire",
          see: "Four evenly spaced soak towers appear",
          detail:
            "One player takes each tower. Its explosion knocks you away from that tower's center, so stand to land safely inside the ring; knockback immunity also works. After landing, get behind Brute Bomber for Murderous Mist.",
          cues: ["knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamer-escape"],
          },
        },
        {
          id: "lariat-combo-sides",
          type: "mechanic",
          placement: "support",
          mechanicName: "Brutal Lariat / Lariat Combo",
          command: "Take the safe flank · On Combo, read the second arm",
          see: "Brute Bomber charges one arm; Lariat Combo adds a second hit",
          detail:
            "The glowing arm's side and the space in front of him are unsafe. Brutal Lariat stops after that hit. Lariat Combo adds a second cleave that can be on either side, so read the arm again.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamer-escape", "stingknight-video"],
          },
        },
        {
          id: "infernal-spin-rings",
          type: "mechanic",
          placement: "support",
          mechanicName: "Infernal Spin",
          command: "Follow the rotating cone · Step through the ring gaps",
          see: "A spinning frontal cone begins as center-out rings expand",
          detail:
            "Keep ahead of or behind the cone according to its arrow. Alternate between the center circle and its donut gap as the rings expand, then keep moving for the following ground circles.",
          cues: ["sequence", "donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamer-escape", "stingknight-video"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "AAC Light-heavyweight M3",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M3",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "FFXIV Dawntrail Guide: AAC Light-heavyweight M3",
      url: "https://gamerescape.com/2024/07/21/ffxiv-dawntrail-guide-aac-light-heavyweight-m3/",
      kind: "article",
      author: 'Michelle "Xenedra" Folts',
      revision: "2024-07-21",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "stingknight-video",
      title: "AAC Light-Heavyweight M3 | Brute Bomber | Normal Raid Guide",
      url: "https://www.youtube.com/watch?v=bKmbRjWwhrU",
      kind: "video",
      author: "StingKnight",
      revision: "2024-07-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
