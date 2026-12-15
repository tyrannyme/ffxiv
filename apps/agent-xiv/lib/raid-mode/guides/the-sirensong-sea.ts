import type { EncounterGuide } from "../types";

/**
 * Boss identities and action IDs are verified against current local game data and BossMod; visible
 * advice is corroborated by current practitioner guides.
 */
export const THE_SIRENSONG_SEA_GUIDE = {
  schemaVersion: 3,
  id: "the-sirensong-sea-en-generated-1",
  dutyId: "cfc:238",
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
      id: "lugit",
      order: 10,
      kind: "boss",
      name: "Lugat",
      bossNameId: 6071,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lugat"],
            nameIds: [6071],
          },
        ],
      },
      cards: [
        {
          id: "lugit-concussive-oscillation",
          type: "lead",
          placement: "lead",
          mechanicName: "Sea Swallows All → Concussive Oscillation",
          command: "Run to a gap between the circle markers",
          see: "Lugat pulls the party in, then circles appear around the platform",
          detail:
            "The pull is immediately followed by the circular AoEs. Move out to a clear gap, then return toward Lugat for the next directional attack.",
          cues: ["sequence", "push"],
          castActionIds: [8026, 8027],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "thonky", "bossmod"],
          },
        },
        {
          id: "lugit-hydroball",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Hydroball",
          command: "Stack on the marked player",
          see: "A stack marker appears over one party member",
          cues: ["stack"],
          castActionIds: [8023],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "the-governor",
      order: 20,
      kind: "boss",
      name: "the Governor",
      bossNameId: 6072,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Governor"],
            nameIds: [6072],
          },
        ],
      },
      cards: [
        {
          id: "governor-enter-night",
          type: "lead",
          placement: "lead",
          mechanicName: "Enter Night",
          command: "Tethered player: run far from the boss",
          see: "A red marker targets a player, then a dark tether forms",
          detail:
            "Break the tether quickly. Staying near the Governor causes repeated hits and stacking Magic Vulnerability Up.",
          cues: ["push"],
          castActionIds: [8032],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "thonky", "bossmod"],
          },
        },
        {
          id: "governor-shadowflow",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Shadowflow",
          command: "Move into a gap between the dark telegraphs",
          see: "Dark cones and a circle around the boss mark the floor",
          detail:
            "When Grovellers spread out first, their circles cover additional gaps. Re-check the floor before moving.",
          cues: ["sequence", "lane"],
          castActionIds: [8030],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "lorelei",
      order: 30,
      kind: "boss",
      name: "Lorelei",
      bossNameId: 6074,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lorelei"],
            nameIds: [6074],
          },
        ],
      },
      cards: [
        {
          id: "lorelei-morbid-march",
          type: "lead",
          placement: "lead",
          mechanicName: "Morbid Advance / Morbid Retreat",
          command: "Face a clear route—forward for Advance, backward for Retreat",
          see: "Lorelei casts Morbid Advance or Morbid Retreat after Virgin Tears",
          detail:
            "The forced march uses your facing, not Lorelei's position. Set it before the cast finishes so you do not walk through Virgin Tears or the later outer ring.",
          cues: ["sequence", "poison"],
          castActionIds: [8037, 8038],
          castBar: {
            abilityName: "Morbid Advance",
            alternateAbilityNames: ["Morbid Retreat"],
            sourceIds: ["cgwiki", "pocket-guide", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "thonky", "bossmod"],
          },
        },
        {
          id: "lorelei-void-water",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Void Water III",
          command: "Move out of the targeted circle",
          see: "A large circular telegraph appears on a party member",
          detail: "Do not path through Virgin Tears while leaving the circle.",
          cues: ["spread", "poison"],
          castActionIds: [8040],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "thonky", "bossmod"],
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
      id: "bossmod",
      title: "BossMod: The Sirensong Sea modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D01SirensongSea",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Sirensong Sea",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Sirensong_Sea",
      kind: "wiki",
      revision: "oldid 1518623",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Sirensong Sea (Normal)",
      url: "https://ffxiv.guide/sb/the-sirensong-sea",
      kind: "community",
      author: "MTQcapture",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Sirensong Sea — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-sirensong-sea",
      kind: "article",
      author: "Thonky",
      revision: "2023-10-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
