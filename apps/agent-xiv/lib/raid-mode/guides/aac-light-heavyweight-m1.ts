import type { EncounterGuide } from "../types";

/**
 * Covers AAC Light-heavyweight M1 (normal). This intentionally omits the additional clone and
 * assignment mechanics from M1S.
 */
export const AAC_LIGHT_HEAVYWEIGHT_M1_GUIDE = {
  schemaVersion: 3,
  id: "aac-light-heavyweight-m1-en-generated-1",
  dutyId: "cfc:985",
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
      id: "black-cat",
      order: 10,
      kind: "boss",
      name: "Black Cat",
      bossNameId: 12686,
      watch: {
        enterWhen: [{ type: "target", names: ["Black Cat"], nameIds: [12686] }],
      },
      cards: [
        {
          id: "mouser-intact-tile",
          type: "lead",
          placement: "lead",
          mechanicName: "Mouser",
          command: "Take a tile hit at most once; avoid cracked landing tiles.",
          see: "Red square telegraphs mark Black Cat's route across the grid",
          detail:
            "A tile breaks after its second hit. A cracked tile is safe until one more hit, so track one quadrant and move after its first hit rather than stepping onto a tile that will break.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Mouser",
            sourceIds: ["icy-veins", "prima-games"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "prima-games"],
          },
        },
        {
          id: "elevate-and-eviscerate-landing",
          type: "mechanic",
          placement: "support",
          mechanicName: "Elevate and Eviscerate",
          command: "Aim your landing arrow at an intact tile.",
          see: "A tether and landing arrow point from Black Cat to you",
          detail:
            "The hit launches the targeted player one tile away from Black Cat and damages the landing tile. Turn so the arrow points to an uncracked square; a cracked landing tile breaks and drops you.",
          cues: ["knockback"],
          castBar: {
            abilityName: "Elevate and Eviscerate",
            sourceIds: ["icy-veins", "prima-games"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "prima-games"],
          },
        },
        {
          id: "one-two-paw-claw-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "One-two Paw",
          command: "Stand on the second glowing-claw side, then cross.",
          see: "Black Cat's left and right claws glow one after another",
          detail:
            "Each glowing claw signals a half-arena cleave in that order. The leaping version keeps her original facing, so judge the safe side from where she will land.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "One-two Paw",
            alternateAbilityNames: ["Leaping One-two Paw"],
            sourceIds: ["icy-veins", "prima-games"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "prima-games"],
          },
        },
        {
          id: "predaceous-pounce-reuse-space",
          type: "mechanic",
          placement: "support",
          mechanicName: "Predaceous Pounce",
          command: "Start late in the pawprint order; move into cleared space.",
          see: "Pawprints and large circles mark Black Cat's dash sequence",
          detail:
            "The pawprints resolve as line attacks followed by circles. Begin in a later marked area, then move into the first area after Black Cat has cleared it; spread for the following Grimalkin Gale.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Predaceous Pounce",
            sourceIds: ["icy-veins", "prima-games"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "prima-games"],
          },
        },
        {
          id: "shockwave-safe-knockback",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Shockwave",
          command: "Get knocked diagonally onto a safe tile, or use immunity.",
          see: "Black Cat begins casting a centre-out knockback",
          detail:
            "Line up from the centre so the knockback ends on an outer intact tile. Arm's Length and Surecast work; the arena is restored after this mechanic.",
          cues: ["knockback"],
          castBar: {
            abilityName: "Shockwave",
            sourceIds: ["icy-veins", "game8"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "AAC Light-heavyweight M1 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-light-heavyweight-m1-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-07-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima-games",
      title: "FFXIV AAC Light-heavyweight M1 raid guide: All mechanics and rewards explained",
      url: "https://primagames.com/gaming/ffxiv-aac-light-heavyweight-m1-raid-guide-all-mechanics-and-rewards-explained",
      kind: "article",
      author: "Diego Perez",
      revision: "2024-07-16",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "M1 Raid Guide (Normal)",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/463087",
      kind: "article",
      author: "Game8 Walkthrough Team",
      revision: "2024-08-09",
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
