import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced only. The normal-mode trial is CFC 738; this guide deliberately
 * covers CFC 739's coordination checks.
 */
export const THE_SEAT_OF_SACRIFICE_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-seat-of-sacrifice-extreme-en-generated-1",
  dutyId: "cfc:739",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "assignments",
  },
  sections: [
    {
      id: "assignments",
      order: 10,
      kind: "prep",
      name: "Before the pull",
      cards: [
        {
          id: "assign-clock-pairs-light-parties",
          type: "duty-note",
          placement: "lead",
          when: "Before engaging",
          severity: "wipe-risk",
          command: "Assign clocks, support-DPS pairs, and light parties.",
          detail:
            "Keep the same pair and light-party assignments for Meteors, Desperado, towers, tethers, and later stacks. Do not stand in the glowing perimeter.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
      ],
    },
    {
      id: "warrior-of-light",
      order: 20,
      kind: "boss",
      name: "Warrior of Light",
      bossNameId: 9462,
      watch: {
        enterWhen: [{ type: "target", names: ["Warrior of Light"], nameIds: [9462] }],
      },
      cards: [
        {
          id: "terror-unleashed-heal-check",
          type: "lead",
          placement: "lead",
          mechanicName: "Terror Unleashed",
          command: "Heal everyone to full before True Walking Dead ends.",
          see: "The party drops to 1 HP and gains True Walking Dead",
          detail:
            "This is an immediate heal check, not ordinary raid damage: anyone below full health when the debuff expires dies. Healers should plan cooldowns before the pull.",
          cues: ["raidwide"],
          roleNotes: {
            healer: "Use fast party healing immediately; verify every player reaches full HP.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
        {
          id: "imbued-saber-coruscance",
          type: "mechanic",
          placement: "support",
          mechanicName: "Imbued Saber → Imbued Coruscance",
          command: "Remember elements; read sword in/out, then resolve them.",
          see: "Elemental charges appear on the sword, then its Coruscance glow",
          detail:
            "Stone spreads, Holy stacks, Fire means stop moving, and Blizzard means keep moving. Rings around the sword mean move out for a donut; no rings means move in for the point-blank circle. Stored elements resolve together with the sword AoE.",
          cues: ["sequence", "donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
        {
          id: "limit-break-assignments",
          type: "mechanic",
          placement: "support",
          mechanicName: "To the Limit → Limit Break",
          command: "Read the LB bars; use the matching assigned formation.",
          see: "One, two, or three Limit Break bars appear above the boss",
          detail:
            "Three bars: each support pairs with a DPS at separate corners for Meteors. Two: split into two light parties for the healer line stacks. One: make separate tank, healer, and DPS stacks on different sides.",
          cues: ["sequence", "line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
        {
          id: "bitter-end-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "The Bitter End",
          command: "Mitigate, then swap tanks after the buster.",
          see: "The Bitter End follows the one-bar Limit Break sequence",
          detail:
            "The hit applies Physical Vulnerability Up. The other tank should take enmity promptly so the debuffed tank is not hit again.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use strong mitigation; provoke after the hit and confirm the swap.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
        {
          id: "ultimate-crossover-tank-lb",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ultimate Crossover",
          command: "Use Tank LB3 on “For victory, I render up my all!”",
          see: "Elidibus speaks the victory line after the Specters die",
          detail:
            "This hit requires Tank Limit Break 3; ordinary mitigation and healing do not replace it. Reserve the party gauge through the Specter interlude.",
          cues: ["raidwide"],
          roleNotes: {
            tank: "One tank must hold and use LB3 for this exact check.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
        {
          id: "specter-interrupts-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Specter interlude",
          command: "Split tanks; interrupt Berserks and aim tethers outward.",
          see: "The two tank Specters begin Berserk as Egi tethers appear",
          detail:
            "Keep the Warrior and Dark Knight apart. Supports take the Egi tethers and point them to their closest assigned corner; DPS have Fire Resistance Down after towers and cannot safely take them.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Separate the two tank Specters and use Interject on Berserk.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
        {
          id: "quintuplecast-memory",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Quintuplecast",
          command: "Memorize the five icons and resolve them in order.",
          see: "Five mechanic icons appear over players during Quintuplecast",
          detail:
            "The stored sequence is Stone, Holy, Fire, Blizzard, and Flash in a random order. The gaze-marked player pre-positions behind and away from the party; the following Sword of Light is faster than earlier versions.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pcgamer"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Seat of Sacrifice (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Seat_of_Sacrifice_%28Extreme%29",
      kind: "wiki",
      revision: "oldid 1518954",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pcgamer",
      title: "FFXIV Seat of Sacrifice Extreme: How to complete the 5.3 trial",
      url: "https://www.pcgamer.com/ffxiv-seat-of-sacrifice-extreme/",
      kind: "article",
      author: "Santi Leguiza",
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
