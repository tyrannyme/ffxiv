import type { EncounterGuide } from "../types";

/**
 * Covers the level 50 relic trial. The center movement for Fear Itself is the decisive reaction;
 * this deliberately omits uncertain casts and arena geometry.
 */
export const A_RELIC_REBORN_THE_HYDRA_GUIDE = {
  schemaVersion: 3,
  id: "a-relic-reborn-the-hydra-en-generated-1",
  dutyId: "cfc:75",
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
      id: "hydra",
      order: 10,
      kind: "boss",
      name: "Hydra",
      bossNameId: 2161,
      watch: {
        enterWhen: [{ type: "target", names: ["Hydra"], nameIds: [2161] }],
      },
      cards: [
        {
          id: "fear-itself-get-close",
          type: "lead",
          placement: "lead",
          mechanicName: "Fear Itself",
          command: "Run into Hydra's hitbox.",
          see: "Hydra runs to the center of the arena",
          detail:
            "Everyone, including tanks, gets into melee range. Players outside are hit hard and sent running in fear, often through the ice and fire patches.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-community"],
          },
        },
        {
          id: "ball-of-ice-fire-place-away",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ball of Ice / Ball of Fire",
          command: "Take the marker to an edge, then leave the puddle.",
          see: "A random player is targeted by ice or fire, leaving a ground patch",
          detail:
            "Keep the center clear for Fear Itself. Avoid the lingering ice and fire after the hit; ice inflicts Heavy and fire applies a damaging burn.",
          cues: ["poison", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-community"],
          },
        },
        {
          id: "wyvern-kill-before-bravery",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wyvern",
          command: "Swap to the Wyvern and kill it quickly.",
          see: "A Wyvern joins the fight",
          detail:
            "Do not leave it alive: it can use Bravery to increase Hydra's damage, while its attacks can poison its target.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-community"],
          },
        },
        {
          id: "triumvirate-share-frontal",
          type: "mechanic",
          placement: "support",
          mechanicName: "Triumvirate",
          command: "Both tanks share the frontal; everyone else stays clear.",
          see: "Hydra faces the tanks for its heavy frontal attack",
          detail:
            "Triumvirate's damage is reduced when more players are hit. Keep Hydra's front away from the party; avoid standing behind it too, where Mean Thrash strikes.",
          cues: ["tankbuster", "cleave"],
          roleNotes: {
            tank: "Stand together in front to share Triumvirate, then keep Hydra facing away from the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "lodestone-community"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "A Relic Reborn: The Hydra",
      url: "https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn%3A_The_Hydra",
      kind: "wiki",
      revision: "oldid 1434835",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-community",
      title: "Hydra Fight",
      url: "https://na.finalfantasyxiv.com/lodestone/freecompany/9234490298434869227/forum/95087/",
      kind: "community",
      author: "Lehad'er Mizhko",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
