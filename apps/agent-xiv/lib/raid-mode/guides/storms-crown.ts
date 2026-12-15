import type { EncounterGuide } from "../types";

/**
 * Covers the level 90 Normal trial, not Storm's Crown (Extreme). Target IDs and objective indexes
 * are intentionally omitted: the authoring packet has no verified identity mapping for CFC 870.
 */
export const STORMS_CROWN_GUIDE = {
  schemaVersion: 3,
  id: "storms-crown-en-generated-1",
  dutyId: "cfc:870",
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
      id: "barbariccia",
      order: 10,
      kind: "boss",
      name: "Barbariccia",
      watch: {
        enterWhen: [{ type: "target", names: ["Barbariccia"] }],
      },
      cards: [
        {
          id: "savage-barbery-hair-raid",
          type: "lead",
          placement: "lead",
          mechanicName: "Savage Barbery → Hair Raid",
          command: "Dodge the first shape, then go beside the thrown sword.",
          see: "Rotating swords mean a donut; a flashing semicircle means a line",
          detail:
            "Savage Barbery throws the sword to a cardinal edge. After Barbariccia dashes to it for Hair Raid, the safe spots are beside the sword at that wall, not in front of her cone.",
          cues: ["donut", "sequence"],
          castBar: {
            abilityName: "Savage Barbery",
            followupAbilityNames: ["Hair Raid"],
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "void-aero-iii-tanks-share",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Aero III",
          command: "Tanks stack together; everyone else clear out.",
          see: "Void Aero III appears on Barbariccia's cast bar",
          detail:
            "This is a shared, small-radius tankbuster. Both tanks mitigate and take it together; non-tanks should not clip its AoE.",
          cues: ["tankbuster"],
          castBar: {
            abilityName: "Void Aero III",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "teasing-tangles-secret-breeze",
          type: "mechanic",
          placement: "support",
          mechanicName: "Teasing Tangles → Secret Breeze",
          command: "Stay in your circle; dodge into the first safe cone.",
          see: "Hair tethers pull you into a large circle, then cones begin to overlap",
          detail:
            "Leaving the circle pulls you back and applies damage over time. Movement is slowed, so take the first available safe cone and remain inside the boundary for the follow-up cones.",
          cues: ["sequence", "spread"],
          castBar: {
            abilityName: "Teasing Tangles",
            followupAbilityNames: ["Secret Breeze"],
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "boulder-break-tanks-separate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Boulder Break",
          command: "Tanks separate and mitigate; party stays clear.",
          see: "Boulder Break appears after Barbariccia's wind-form transition",
          detail:
            "Both tanks receive large tankbusters. Each tank takes one away from the group, with personal mitigation; overlap is lethal to the party.",
          cues: ["tankbuster", "spread"],
          castBar: {
            abilityName: "Boulder Break",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "touchdown-stay-off-border",
          type: "mechanic",
          placement: "support",
          mechanicName: "Touchdown while Tangled",
          command: "Move inward in your circle before the knockback.",
          see: "A knockback marker appears while hair still tethers you to a circle",
          detail:
            "The wind wall now damages players. Stay inside your Tangles circle but use its inward side so Touchdown cannot push you into the arena edge; knockback immunity is also effective.",
          cues: ["knockback", "sequence"],
          castBar: {
            abilityName: "Touchdown",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "pro-game-guides"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Storm's Crown",
      url: "https://ffxiv.consolegameswiki.com/wiki/Storm%27s_Crown",
      kind: "wiki",
      revision: "oldid 1439082",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Storm's Crown Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/storms-crown-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2022-08-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pro-game-guides",
      title: "Final Fantasy XIV Storm's Crown Normal guide",
      url: "https://progameguides.com/final-fantasy/final-fantasy-xiv-storms-crown-normal-guide/",
      kind: "article",
      author: "Michael Hassall",
      revision: "2022-11-29",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 870 and Storm's Crown territory",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
