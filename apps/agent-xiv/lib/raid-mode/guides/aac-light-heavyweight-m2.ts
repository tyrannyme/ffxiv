import type { EncounterGuide } from "../types";

/**
 * Covers AAC Light-heavyweight M2 (Normal). It focuses on the heart gauge and the visible movement
 * calls that prevent it from filling.
 */
export const AAC_LIGHT_HEAVYWEIGHT_M2_GUIDE = {
  schemaVersion: 3,
  id: "aac-light-heavyweight-m2-en-generated-1",
  dutyId: "cfc:987",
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
      id: "honey-b-lovely",
      order: 10,
      kind: "boss",
      name: "Honey B. Lovely",
      bossNameId: 12685,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Honey B. Lovely"],
            nameIds: [12685],
          },
        ],
      },
      cards: [
        {
          id: "honey-b-live-protect-hearts",
          type: "lead",
          placement: "lead",
          mechanicName: "Honey B. Live",
          command: "Avoid every hit while the heart gauge is up.",
          see: "Honey B. Live gives everyone three empty hearts overhead",
          detail:
            "Each avoidable hit adds a heart and strengthens the damage-over-time effect. At three hearts, Fatal Attraction stops you and makes follow-up damage dangerous. Honey B. Finale removes the gauge.",
          cues: ["raidwide"],
          castActionIds: [37234],
          castBar: {
            abilityName: "Honey B. Live",
            sourceIds: ["normal-wiki", "game8-jp", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["normal-wiki", "game8-jp", "game-data"],
          },
        },
        {
          id: "beeline-twist-read-spears",
          type: "mechanic",
          placement: "support",
          mechanicName: "Honey Beeline / Tempting Twist",
          command: "Get under Twist; take Beeline's flanks.",
          see: "Spears circle her for Twist or hover over her facing for Beeline",
          detail:
            "Tempting Twist is a donut, so stand beneath the boss. Honey Beeline is a wide line through her facing; move well to either flank. Venom versions add poison globs after the first hit.",
          cues: ["donut", "lane"],
          castActionIds: [37221, 37222],
          castBar: {
            abilityName: "Honey Beeline",
            alternateAbilityNames: ["Tempting Twist"],
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
        },
        {
          id: "love-me-tender-soak-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Love Me Tender",
          command: "Spread, then make sure every tower is covered.",
          see: "Personal circles resolve before Fracture towers appear",
          detail:
            "The personal circles and soaking a tower each add one heart. An unsoaked tower damages the party and adds a heart to everyone, so cover it even if that means sharing a tower. Later, split the two stack markers evenly, ideally four and four.",
          cues: ["spread", "stack"],
          castActionIds: [37236],
          castBar: {
            abilityName: "Love Me Tender",
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
        },
        {
          id: "venom-globs-then-marker",
          type: "mechanic",
          placement: "support",
          mechanicName: "Splash of Venom / Drop of Venom",
          command: "Dodge the poison globs, then spread or stack.",
          see: "Honey B. Lovely coats her stinger before Beeline or Twist",
          detail:
            "After the line or donut, yellow globs explode before the delayed player marker. Splash of Venom means spread; Drop of Venom means stack. Do not overlap the spread, and return to the group for the stack only after the globs resolve.",
          cues: ["spread", "stack"],
          castActionIds: [37225, 37226],
          castBar: {
            abilityName: "Splash of Venom",
            alternateAbilityNames: ["Drop of Venom"],
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
        },
        {
          id: "alarm-pheromones-follow-safe-lines",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Alarm Pheromones",
          command: "Follow the bees' line AoEs into cleared space.",
          see: "Groupbees at the edge show green arrow indicators",
          detail:
            "The first bees fire in sequence, so move behind the line that just resolved. Later tethers make two opposite quadrants unsafe; use either adjacent quadrant. A line hit damages and knocks you back.",
          cues: ["lane", "sequence"],
          castActionIds: [37245],
          castBar: {
            abilityName: "Alarm Pheromones",
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["normal-wiki", "game8-jp", "clutchpoints", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "normal-wiki",
      title: "AAC Light-heavyweight M2",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Light-heavyweight_M2",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8-jp",
      title: "AAC Light-heavyweight M2 (Normal) Strategy Guide",
      url: "https://game8.jp/ff14/625673",
      kind: "article",
      author: "Game8 FF14 strategy team",
      revision: "2026-03-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "clutchpoints",
      title: "Arcadion M2 Guide – Honey B. Lovely Raid Mechanics in FFXIV",
      url: "https://clutchpoints.com/gaming/arcadion-m2-guide-honey-b-lovely-raid-mechanics-in-ffxiv",
      kind: "article",
      author: "Jesseyriche Cortez",
      revision: "2024-07-22",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
