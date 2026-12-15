import type { EncounterGuide } from "../types";

/**
 * CFC, territory, BNpcName, and action identities are verified from current game data; mechanic
 * advice is corroborated by current practitioner references.
 */
export const TENDER_VALLEY_GUIDE = {
  schemaVersion: 3,
  id: "tender-valley-en-generated-1",
  dutyId: "cfc:834",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "barreltender",
      order: 10,
      kind: "boss",
      name: "Barreltender",
      bossNameId: 12889,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["barreltender"],
            nameIds: [12889],
          },
        ],
      },
      cards: [
        {
          id: "barreltender-heavyweight-needles",
          type: "lead",
          placement: "lead",
          mechanicName: "Heavyweight Needles",
          command: "Stand in the middle of the largest gap",
          see: "Wide cone telegraphs leave gaps of different sizes",
          detail:
            "The small gaps are filled as the cones expand. Stay off the spined edge of the arena, which inflicts Bleeding.",
          cues: ["cleave"],
          castActionIds: [37384],
          castBar: {
            abilityName: "Heavyweight Needles",
            sourceIds: ["game-data", "icy-veins", "wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "wiki"],
          },
        },
        {
          id: "barreltender-tender-drop-breaker",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tender Drop + Barrel Breaker",
          command: "Get knocked toward a bare cactus",
          see: "Flowered and bare cacti land before a center knockback",
          detail:
            "Bare cacti leave the smaller point-blank blast. The flowered, spined cacti leave much less room; knockback immunity also works from a bare cactus.",
          cues: ["knockback", "sequence"],
          castActionIds: [37387, 37390],
          castBar: {
            abilityName: "Tender Drop",
            followupAbilityNames: ["Barrel Breaker"],
            sourceIds: ["game-data", "icy-veins", "wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "wiki"],
          },
        },
      ],
    },
    {
      id: "anthracite",
      order: 20,
      kind: "boss",
      name: "Anthracite",
      bossNameId: 12853,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Anthracite"],
            nameIds: [12853],
          },
        ],
      },
      cards: [
        {
          id: "anthracite-carniflagration",
          type: "lead",
          placement: "lead",
          mechanicName: "Carniflagration",
          command: "Clear grey bombs, then dodge the matching pipe",
          see: "Repeated sets show two grey bombs and one yellow arrow",
          detail:
            "Grey bombs explode where they land. A yellow bomb enters a circle or square well and fires from wall holes of that same shape; each set appears before the prior one resolves.",
          cues: ["sequence", "lane"],
          castActionIds: [36547],
          castBar: {
            abilityName: "Carniflagration",
            sourceIds: ["game-data", "icy-veins", "wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "wiki", "game8"],
          },
        },
      ],
    },
    {
      id: "greatest-serpent-of-tural",
      order: 30,
      kind: "boss",
      name: "The Greatest Serpent of Tural",
      bossNameId: 12709,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["greatest serpent of Tural"],
            nameIds: [12709],
          },
        ],
      },
      cards: [
        {
          id: "greatest-serpent-greatest-labyrinth",
          type: "lead",
          placement: "lead",
          mechanicName: "Greatest Labyrinth",
          command: "Trace arrows backward from the blue O",
          see: "A tiled maze appears with green arrows, purple Xs, and one blue O",
          detail:
            "Reach the blue O before Greatest Curse expires. The X corners inflict a heavy damage-over-time effect; once cleansed, you can return to the middle.",
          cues: ["sequence"],
          castActionIds: [36745],
          castBar: {
            abilityName: "Greatest Labyrinth",
            sourceIds: ["game-data", "icy-veins", "wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "wiki"],
          },
        },
        {
          id: "greatest-serpent-bouncy-council",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bouncy Council",
          command: "Read every clone; take the empty safe corner",
          see: "Clones show either directional arrows or spinning arrows",
          detail:
            "Directional arrows signal line attacks through both directions; spinning arrows signal point-blank blasts. Later patterns combine both, so solve all clones before moving.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "wiki", "game8"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "ffxiv-datamining: Tender Valley duty, targets, and actions",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Tender Valley Full Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/tender-valley-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-11-13",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "wiki",
      title: "Tender Valley — Final Fantasy XIV Online Wiki",
      url: "https://ffxiv.consolegameswiki.com/wiki/Tender_Valley",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "Tender Valley Dungeon Guide | FFXIV Dawntrail 7.05",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/464080",
      kind: "article",
      author: "Game8 Walkthrough Team",
      revision: "2024-08-08",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
