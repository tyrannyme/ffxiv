import type { EncounterGuide } from "../types";

/**
 * Covers Abyssos: The Seventh Circle (normal, P7N). The authoring packet did not establish a
 * unique Agdistis BNpcName row, so the target-name fallback is intentional and no action IDs are
 * published.
 */
export const ABYSSOS_THE_SEVENTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "abyssos-the-seventh-circle-en-generated-1",
  dutyId: "cfc:876",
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
      id: "agdistis",
      order: 10,
      kind: "boss",
      name: "Agdistis",
      watch: {
        enterWhen: [{ type: "target", names: ["Agdistis"] }],
      },
      cards: [
        {
          id: "forbidden-fruit-platforms",
          type: "lead",
          placement: "lead",
          mechanicName: "Forbidden Fruit",
          command: "Avoid Io platforms and Stymphalide bridges.",
          see: "Seeds become horned Ios or birds on the three platforms",
          detail:
            "An Immature Io explodes its platform in a circle. An Immature Stymphalide fires along the bridge it faces. With movement restricted to platforms and bridges, identify both hazards before committing.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Forbidden Fruit",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "bough-of-attis-hand-tell",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bough of Attis",
          command: "Dodge the hand slam, then leave the arrow lane.",
          see: "Agdistis pulls her hands back or brings them over the platform",
          detail:
            "Hands pulled back slam the front, then a shaking hand sweeps in the displayed arrow direction. Hands brought forward slam the back without that follow-up; use the hand position, not the boss's facing.",
          cues: ["cleave", "lane"],
          castBar: {
            abilityName: "Bough of Attis",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "immortals-obol-platform-change",
          type: "mechanic",
          placement: "support",
          mechanicName: "Immortal's Obol",
          command: "Get away from the center; regroup on the platforms.",
          see: "A proximity marker forms in the arena center",
          detail:
            "The center is dangerous and the circular floor gives way to three platforms joined by bridges. Reassess your route immediately: later platform mechanics leave much less room to move.",
          cues: ["proximity", "sequence"],
          castBar: {
            abilityName: "Immortal's Obol",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "blades-of-attis-follow-behind",
          type: "mechanic",
          placement: "support",
          mechanicName: "Blades of Attis",
          command: "Dodge the first blast, then move into its wake.",
          see: "Arrowed AoEs begin at one edge and travel across the arena",
          detail:
            "The blasts progress in the arrow direction. Once the first wave has passed, its origin becomes the safe space for the next wave.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Blades of Attis",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
        },
        {
          id: "holy-glare-spread-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hemitheos's Holy / Glare III",
          command: "Spread for Holy, then take the center for Glare.",
          see: "Personal circles appear; Glare III follows on the circular arena",
          detail:
            "Do not overlap the personal circles. Hemitheos's Glare III leaves only the very center safe; if the platforms are still up, wait for the arena to be restored before moving into that center safe spot.",
          cues: ["spread", "donut"],
          castBar: {
            abilityName: "Hemitheos's Holy",
            followupAbilityNames: ["Hemitheos's Glare III"],
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "pro-game-guides"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Seventh Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-seventh-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2022-08-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pro-game-guides",
      title: "Final Fantasy XIV Pandaemonium: Abyssos raid guide",
      url: "https://progameguides.com/final-fantasy-xvi/final-fantasy-xiv-pandaemonium-abyssos-raid-guide/",
      kind: "article",
      author: "Jaret Knox",
      revision: "2022-08-24",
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
