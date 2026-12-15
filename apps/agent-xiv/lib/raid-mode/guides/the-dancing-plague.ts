import type { EncounterGuide } from "../types";

/**
 * The CFC, territory, target identity, and cast IDs are checked against local game sheets;
 * normal-mode reactions are corroborated by current player guides.
 */
export const THE_DANCING_PLAGUE_GUIDE = {
  schemaVersion: 3,
  id: "the-dancing-plague-en-generated-1",
  dutyId: "cfc:657",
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
      id: "titania",
      order: 10,
      kind: "boss",
      name: "Titania",
      bossNameId: 8361,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Titania"],
            nameIds: [8361],
          },
        ],
      },
      cards: [
        {
          id: "titania-water-flame-rune",
          type: "lead",
          placement: "lead",
          mechanicName: "Water Rune → Flame Rune",
          command: "Fill every water puddle, then stack in one",
          see: "Four timed water puddles appear, followed by a flaming fist and stack marker",
          detail:
            "Put at least one player in each puddle before it resolves. Stay in a puddle to gain Fire Resistance, then stack the Flame Rune marker there so the group can share and survive it.",
          cues: ["stack", "sequence"],
          castActionIds: [15687],
          castBar: {
            abilityName: "Flame Rune",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "titania-phantom-rune",
          type: "mechanic",
          placement: "support",
          mechanicName: "Phantom Rune",
          command: "Read the floor: go in for donut, out for circle",
          see: "The telegraph forms either a donut with a safe center or a circle around Titania",
          detail:
            "Stay close enough to change sides quickly. The donut's only safe space is beneath Titania; the circle instead requires moving away from her.",
          cues: ["donut"],
          castActionIds: [15692, 15693],
          castBar: {
            abilityName: "Phantom Rune",
            sourceIds: ["cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "titania-frost-mist-rune",
          type: "mechanic",
          placement: "support",
          mechanicName: "Frost Rune → Mist Rune",
          command: "Move into cleared ice gaps, then spread markers",
          see: "Delayed ice circles cover the arena before individual water markers appear",
          detail:
            "The ice circles resolve in their creation order, so move into a space that has just cleared. Immediately separate the Mist Rune markers so their hits do not overlap.",
          cues: ["sequence", "spread"],
          castActionIds: [15658, 15685],
          castBar: {
            abilityName: "Frost Rune",
            followupAbilityNames: ["Mist Rune"],
            sourceIds: ["cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game-data"],
          },
        },
        {
          id: "titania-add-gauge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Puck, Peaseblossom, and Mustardseed",
          command: "Defeat every add before Titania's Power fills",
          see: "Titania disappears and the three named adds enter as the power gauge rises",
          detail:
            "The adds return as large edge-bound versions after their first defeat. Finish the second set before the gauge fills, or Being Mortal wipes the party.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game-data"],
          },
        },
        {
          id: "titania-pucks-rebuke",
          type: "mechanic",
          placement: "support",
          mechanicName: "Puck's Rebuke",
          command: "Stand near the center, outside the blue circle",
          see: "A lethal blue circle appears in center with arrows pointing outward",
          detail:
            "The arrows push outward. Start as close to the center as possible without entering the blue circle, reducing the push distance while avoiding its instant kill.",
          cues: ["push"],
          castActionIds: [15683, 15684],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Dancing Plague",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Dancing_Plague",
      kind: "wiki",
      revision: "oldid 1439267",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Dancing Plague — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-dancing-plague",
      kind: "article",
      author: "Thonky",
      revision: "accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Dancing Plague",
      url: "https://ffxiv.gamerescape.com/wiki/The_Dancing_Plague",
      kind: "wiki",
      revision: "accessed 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
