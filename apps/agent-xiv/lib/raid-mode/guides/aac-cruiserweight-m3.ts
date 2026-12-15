import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Brute Abombinator's target identity is verified from BNpcName. No
 * objective index or arena diagram is claimed: the fight changes arenas, but the available sources
 * do not establish a safe coordinate frame.
 */
export const AAC_CRUISERWEIGHT_M3_GUIDE = {
  schemaVersion: 3,
  id: "aac-cruiserweight-m3-en-generated-1",
  dutyId: "cfc:1023",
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
      id: "brute-abombinator",
      order: 10,
      kind: "boss",
      name: "Brute Abombinator",
      bossNameId: 13756,
      watch: {
        enterWhen: [{ type: "target", names: ["Brute Abombinator"], nameIds: [13756] }],
      },
      cards: [
        {
          id: "stoneringer-weapon",
          type: "lead",
          placement: "lead",
          mechanicName: "Stoneringer → Brutish Swing",
          command: "Club: move out · Sword: move in",
          see: "The boss conjures a club or sword before Brutish Swing",
          detail:
            "The stored club makes Brutish Swing a point-blank AoE; the sword makes it a donut. Later versions can resolve from the wall the boss tethers to, so judge distance from its new position.",
          cues: ["donut"],
          castBar: {
            abilityName: "Stoneringer: The Bludgeoning",
            alternateAbilityNames: ["Stoneringer: The Stabbing"],
            followupAbilityNames: ["Brutish Swing"],
            sourceIds: ["game-data", "console-games-wiki", "game8"],
          },
          castActionIds: [42266, 42267, 42268],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-games-wiki", "game8"],
          },
        },
        {
          id: "quarry-swamp-cover",
          type: "mechanic",
          placement: "support",
          mechanicName: "Quarry Swamp",
          command: "Hide behind a Blooming Abomination or its corpse",
          see: "Quarry Swamp begins after the spore adds appear",
          detail:
            "The roomwide petrification is lethal if you take follow-up damage. A living or defeated Blooming Abomination blocks it; kill the adds promptly, but leave their bodies available for cover.",
          cues: ["adds"],
          castBar: {
            abilityName: "Quarry Swamp",
            sourceIds: ["game-data", "console-games-wiki", "game8"],
          },
          castActionIds: [42285],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-games-wiki", "game8"],
          },
        },
        {
          id: "neo-bombarian-special-landing",
          type: "mechanic",
          placement: "support",
          mechanicName: "Neo Bombarian Special",
          command: "Stand at north edge; let the knockback send you forward",
          see: "The arena begins breaking as Neo Bombarian Special finishes",
          detail:
            "This raidwide launches the party to the next platform. Position at the north cardinal edge so the forced knockback carries you to it rather than off the arena.",
          cues: ["knockback", "raidwide"],
          castBar: {
            abilityName: "Neo Bombarian Special",
            sourceIds: ["game-data", "console-games-wiki", "game8"],
          },
          castActionIds: [42287],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "console-games-wiki", "game8"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "AAC Cruiserweight M3",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M3",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "AAC Cruiserweight M3 (Normal) guide",
      url: "https://game8.jp/ff14/678718",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
