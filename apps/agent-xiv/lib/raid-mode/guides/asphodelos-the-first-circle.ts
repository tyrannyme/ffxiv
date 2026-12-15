import type { EncounterGuide } from "../types";

/**
 * Covers Asphodelos: The First Circle (normal, P1N). The authoring packet did not verify a unique
 * BNpcName row, so tracking uses the encounter's displayed name rather than an unverified ID.
 */
export const ASPHODELOS_THE_FIRST_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "asphodelos-the-first-circle-en-generated-1",
  dutyId: "cfc:808",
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
      id: "erichthonios",
      order: 10,
      kind: "boss",
      name: "Erichthonios",
      watch: {
        enterWhen: [{ type: "target", names: ["Erichthonios"] }],
      },
      cards: [
        {
          id: "aetherchain-safe-color",
          type: "lead",
          placement: "lead",
          mechanicName: "Shining Cells / Aetherchain",
          command: "Stand on the floor color opposite the orbiting orbs.",
          see: "Shining Cells changes the floor red and blue; colored orbs circle the boss",
          detail:
            "Fire orbs make red panels erupt, and shining aether orbs make blue panels erupt. The transformed arena is circular; do not use its outer edge as a safe position.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Aetherchain",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
        },
        {
          id: "aetherflail-double-check",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetherflail",
          command: "Dodge the flail side, then take the safe floor color.",
          see: "Aetherflail casts while the red-and-blue floor is active",
          detail:
            "This combines the side cleave with Aetherchain. Read the swinging arm for the safe half, then make sure that half has a panel opposite the orbiting-orb color.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Aetherflail",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
        },
        {
          id: "intemperance-opposite-cubes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Intemperance / Intemperate Torment",
          command: "Take the quadrant whose next cube opposes your debuff.",
          see: "You receive a fire or ice debuff; three colored cubes rise in each quadrant",
          detail:
            "The cubes detonate bottom, middle, then top. Each safe, opposite-element hit changes your debuff, so move to an opposite next cube before every detonation. A later repeat overlaps a Gaoler's Flail: finish the cube first, then dodge the cleave.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Intemperate Torment",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
        },
        {
          id: "gaolers-flail-sides",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gaoler's Flail",
          command: "Move to the un-swung side; cross for the next swing.",
          see: "The boss swings a flail from one arm during the cast",
          detail:
            "The arm that swings cleaves its half of the arena. The opening sequence has two swings, one from each side; the cast animation tells you where to stand.",
          cues: ["cleave"],
          castBar: {
            abilityName: "Gaoler's Flail",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
        },
        {
          id: "pitiless-flail-line-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Pitiless Flail / True Holy",
          command: "Aim the line away; stay inboard, then stack.",
          see: "One player is followed by a line AoE, then receives a stack marker",
          detail:
            "The line knocks back anyone it hits. Its target should point it away from the party and leave room before the lethal boundary; the party then groups on that target for True Holy.",
          cues: ["line-stack", "knockback"],
          castBar: {
            abilityName: "Pitiless Flail",
            followupAbilityNames: ["True Holy"],
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
        },
        {
          id: "heavy-hand-tankbuster",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Heavy Hand",
          command: "Tank: mitigate the heavy single-target hit.",
          see: "Heavy Hand appears on the cast bar",
          detail: "Use personal mitigation and heal the target after the hit.",
          cues: ["tankbuster"],
          castBar: {
            abilityName: "Heavy Hand",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          roleNotes: {
            tank: "Use a personal cooldown; this is a single-target tankbuster.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
        },
        {
          id: "warders-wrath-raidwide",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Warder's Wrath",
          command: "Mitigate and heal the raidwide; expect a later double cast.",
          see: "Warder’s Wrath appears on the cast bar",
          detail:
            "Two casts occur back-to-back later in the encounter, so healers and mitigators should preserve enough recovery for both.",
          cues: ["raidwide"],
          castBar: {
            abilityName: "Warder's Wrath",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
          roleNotes: {
            healer: "Plan recovery for both casts when Warder's Wrath repeats.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["icy-veins", "gamer-guides"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The First Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-first-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2021-12-22",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-guides",
      title: "(P1N) Erichthonios - Asphodelos: First Circle",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/pandaemonium-raid/boss-fights-normal/p1n-erichthonios-asphodelos-first-circle",
      kind: "article",
      author: "Ben Chard",
      revision: "2023-01-12",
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
