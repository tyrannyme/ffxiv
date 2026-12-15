import type { EncounterGuide } from "../types";

/** Reaction-first guide for the level 80 Normal trial, not The Cloud Deck (Extreme). */
export const THE_CLOUD_DECK_GUIDE = {
  schemaVersion: 3,
  id: "the-cloud-deck-en-generated-1",
  dutyId: "cfc:781",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "diamond-weapon",
      order: 10,
      kind: "boss",
      name: "The Diamond Weapon",
      bossNameId: 9953,
      watch: {
        enterWhen: [{ type: "target", names: ["the Diamond Weapon"], nameIds: [9953] }],
      },
      cards: [
        {
          id: "adamant-purge-change-decks",
          type: "lead",
          placement: "lead",
          mechanicName: "Adamant Purge",
          command: "Teleport to the platform opposite the glowing claw.",
          see: "A red claw glows on one side as Adamant Purge begins",
          detail:
            "That side is cut away for a lethal hit. Use the teleporter even when another mechanic is resolving; the safe platform can change during Articulated Bits.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Adamant Purge",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "digital-trends", "game-data"],
          },
        },
        {
          id: "photon-burst-tanks-isolate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Photon Burst",
          command: "Give each marked tank clear space from the party.",
          see: "Both tanks receive large circular Photon Burst markers",
          detail:
            "The tank hits are heavy and wide. Tanks can use the other platform; everyone else must stay out of both circles.",
          cues: ["tankbuster", "spread"],
          castBar: {
            abilityName: "Photon Burst",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "digital-trends", "game-data"],
          },
        },
        {
          id: "auri-cyclone-hug-marker",
          type: "mechanic",
          placement: "support",
          mechanicName: "Auri Cyclone",
          command: "Hug the blue circle to survive the knockback.",
          see: "A blue knockback circle appears on the platform",
          detail:
            "Stand just outside the circle, toward the long edge, or use knockback immunity. Being too far away sends you off the deck.",
          cues: ["knockback"],
          castBar: {
            abilityName: "Auri Cyclone",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "digital-trends", "game-data"],
          },
        },
        {
          id: "auri-arts-find-then-cross",
          type: "mechanic",
          placement: "support",
          mechanicName: "Auri Arts",
          command: "Wait in the open lane, then cross after the dashes.",
          see: "Zig-zag dash paths mark the deck beneath you",
          detail:
            "With the magitek field, the final straight dash covers one side beside the safe lane. Stay in that lane through the zig-zags, then immediately cross to the other side.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Auri Arts",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "digital-trends", "game-data"],
          },
        },
        {
          id: "diamond-shrapnel-kite-apart",
          type: "mechanic",
          placement: "support",
          mechanicName: "Diamond Shrapnel",
          command: "Marked players kite along edges away from everyone.",
          see: "Two players receive chasing AoEs",
          detail:
            "Keep moving through the repeated strikes and place the final large blasts in separated corners; use the other platform if that creates more room.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "digital-trends"],
          },
        },
        {
          id: "articulated-bits-safe-half",
          type: "mechanic",
          placement: "support",
          mechanicName: "Articulated Bits",
          command: "Move to the half not facing the articulated bits.",
          see: "Rows of small claws line one half of each platform",
          detail:
            "Their straight shots cover the half they face, then shift for another set. Watch the main weapon's claw too: Adamant Purge can require a platform swap mid-pattern.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Articulated Bits",
            sourceIds: ["cgwiki", "prima", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "digital-trends", "game-data"],
          },
        },
        {
          id: "adamant-sphere-soak-each",
          type: "mechanic",
          placement: "support",
          mechanicName: "Adamant Sphere",
          command: "Put one player in every meteor circle.",
          see: "Four meteor circles appear, two on each platform",
          detail:
            "Split across both platforms and do not leave a circle empty. The normal-mode pattern needs one player per circle.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "digital-trends"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Cloud Deck",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Cloud_Deck",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers — Cloud Deck/Diamond Weapon guide",
      url: "https://primagames.com/gaming/final-fantasy-diamond-weapon-guide",
      kind: "article",
      author: "Tim McDonald",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "digital-trends",
      title: "Here’s how to defeat the Diamond Weapon in Final Fantasy XIV patch 5.5",
      url: "https://www.digitaltrends.com/gaming/ffxiv-diamond-weapon-normal-guide-boss-strategy-attacks/",
      kind: "article",
      author: "Josh Brown",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 781, BNpcName 9953, and Diamond Weapon actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
