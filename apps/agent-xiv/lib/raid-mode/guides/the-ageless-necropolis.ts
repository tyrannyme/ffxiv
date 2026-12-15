import type { EncounterGuide } from "../types";

/** Sparse normal-mode guide; the solo recovery segment is intentionally foregrounded. */
export const THE_AGELESS_NECROPOLIS_GUIDE = {
  schemaVersion: 3,
  id: "the-ageless-necropolis-en-generated-1",
  dutyId: "cfc:1061",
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
      id: "necron",
      order: 10,
      kind: "boss",
      name: "Necron",
      bossNameId: 14093,
      watch: {
        enterWhen: [{ type: "target", names: ["Necron"], nameIds: [14093] }],
      },
      cards: [
        {
          id: "abyss-solo-hands",
          type: "lead",
          placement: "lead",
          mechanicName: "Darkness of Eternity",
          command: "Kill your three hands; take the pads up.",
          see: "You are alone on a platform with a 40-second Doom",
          detail:
            "This is an individual recovery check. Killing all three Icy Hands unlocks the teleport circle; use its pads to climb back and clear Doom before it expires.",
          cues: ["adds"],
          castActionIds: [44541],
          castBar: {
            abilityName: "Darkness of Eternity",
            sourceIds: ["cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
        {
          id: "fear-of-death-hands",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fear of Death",
          command: "Stand clear of puddles, then leave each line.",
          see: "Purple circles become arms that aim line AoEs",
          detail:
            "The initial circles hurt on spawn. Each Icy Hand then telegraphs Choking Grasp in its chosen direction, so move out of the indicated line.",
          cues: ["lane", "raidwide"],
          castActionIds: [44521, 44523],
          castBar: {
            abilityName: "Fear of Death",
            followupAbilityNames: ["Choking Grasp"],
            sourceIds: ["cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
        {
          id: "relentless-reaping-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Relentless Reaping",
          command: "Memorize the in/out order; resolve its diamonds.",
          see: "Four circle or donut tells are stored as numbered diamonds",
          detail:
            "Crop Rotation changes which stored symbol resolves first. Read the diamond order after the ring rotates, then alternate between close for donuts and away for point-blank circles.",
          cues: ["donut", "sequence"],
          castActionIds: [44531],
          castBar: {
            abilityName: "Relentless Reaping",
            followupAbilityNames: ["Crop Rotation"],
            sourceIds: ["cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
        {
          id: "mass-macabre-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mass Macabre",
          command: "Fill each tower with four players.",
          see: "Four large summoning circles appear on the floor",
          detail:
            "Each circle needs four people at once. An unsoaked tower creates an add that explodes in unavoidable party-wide damage.",
          cues: ["adds", "raidwide"],
          castActionIds: [44548],
          castBar: {
            abilityName: "Mass Macabre",
            sourceIds: ["cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
        {
          id: "specter-safe-third",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Specter of Death",
          command: "Take the third not covered by the hands.",
          see: "Two edge tethers become hands and telegraph wide lines",
          detail:
            "The two looming specters cover two horizontal thirds; use the remaining lane. A hit drags you into the abyss and sends you through the solo-hand recovery again.",
          cues: ["lane"],
          castActionIds: [44605, 44545],
          castBar: {
            abilityName: "Specter of Death",
            followupAbilityNames: ["Invitation"],
            sourceIds: ["cgwiki", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Ageless Necropolis",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/8fc44efcf27/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.3",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Ageless Necropolis",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Ageless_Necropolis",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Ageless Necropolis Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-ageless-necropolis-trial-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
