import type { EncounterGuide } from "../types";

/**
 * Target names/IDs and action geometry are verified against current game sheets and BossMod;
 * mechanic priority is synthesized from guide evidence.
 */
export const THE_HEROES_GAUNTLET_GUIDE = {
  schemaVersion: 3,
  id: "the-heroes-gauntlet-en-generated-1",
  dutyId: "cfc:737",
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
      id: "spectral-thief",
      order: 10,
      kind: "boss",
      name: "Spectral Thief",
      bossNameId: 9505,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["spectral thief"],
            nameIds: [9505],
          },
        ],
      },
      cards: [
        {
          id: "thief-dash-destinations",
          type: "lead",
          placement: "lead",
          mechanicName: "Dash / Shadowdash",
          command: "Move to the space the tethered markers leave empty",
          see: "The Thief tethers to one or two ground arrows, then green orbs count down",
          detail:
            "The AoE resolves where the Thief dashes, not where it began. During Shadowdash, its clone hits both marked destinations; clear Chicken Knife lines first, then use the remaining lane.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "digital-trends"],
          },
        },
      ],
    },
    {
      id: "spectral-necromancer",
      order: 20,
      kind: "boss",
      name: "Spectral Necromancer",
      bossNameId: 9508,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["spectral necromancer"],
            nameIds: [9508],
          },
        ],
      },
      cards: [
        {
          id: "necromancer-crawling-necrobombs",
          type: "lead",
          placement: "lead",
          mechanicName: "Necromancy: crawling Necrobombs",
          command: "Spread before the dark-tether zombies root you",
          see: "A Necrobomb with a smoky tether crawls toward each marked player",
          detail:
            "They root their target before exploding. You cannot avoid your own blast, so keep the rooted explosions apart; overlapping blasts can kill a lightly geared player.",
          cues: ["spread", "sequence"],
          castActionIds: [20311, 20312, 20313, 20314],
          castBar: {
            abilityName: "Necromancy",
            followupAbilityNames: ["Necroburst"],
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "digital-trends", "bossmod"],
          },
        },
        {
          id: "necromancer-walking-necrobombs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Necromancy: walking Necrobombs",
          command: "Group their corpses, then leave before they burst",
          see: "Light-tether zombies collapse and begin glowing near the party",
          detail:
            "Gather the walking zombies where the group has room to retreat. Their unmarked Necroburst circles are much easier to dodge when the corpses are together.",
          cues: ["sequence", "proximity"],
          castActionIds: [20311, 20312, 20313, 20314],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "digital-trends", "bossmod"],
          },
        },
      ],
    },
    {
      id: "spectral-berserker",
      order: 30,
      kind: "boss",
      name: "Distant Ideal: Spectral Berserker",
      bossNameId: 9511,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["spectral berserker", "distant ideal: spectral berserker"],
            nameIds: [9511],
          },
        ],
      },
      cards: [
        {
          id: "berserker-wild-rampage-crater",
          type: "lead",
          placement: "lead",
          mechanicName: "Wild Rampage",
          command: "Enter a crater late, then leave as the cast ends",
          see: "The Berserker begins Wild Rampage after Wild Rage leaves dark craters",
          detail:
            "The crater is the only shelter from the room-wide hit, but it builds A Bit Berserk while occupied. Wait until late in the cast and step back out immediately afterward.",
          cues: ["sequence", "raidwide"],
          castActionIds: [20998, 20999],
          castBar: {
            abilityName: "Wild Rampage",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "digital-trends", "bossmod"],
          },
        },
        {
          id: "berserker-falling-rocks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Falling Rock → Wild Anguish",
          command: "Spread for rocks, then take your own stack in its rubble",
          see: "Large circles follow every player, then each player receives a stack marker",
          detail:
            "Do not join the stack markers here. The rubble from your own Falling Rock absorbs the follow-up Wild Anguish; keep the four rubble piles separate.",
          cues: ["spread", "stack"],
          castActionIds: [20997, 21000, 21001],
          castBar: {
            abilityName: "Wild Anguish",
            sourceIds: ["cgwiki", "thonky", "prima", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "digital-trends", "bossmod"],
          },
        },
        {
          id: "berserker-raging-slice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Raging Slice",
          command: "Move behind the boss after each turn",
          see: "The Berserker turns toward a player before each unmarked line",
          detail:
            "It repeats the line attack, changing direction between casts. Keep reading its facing instead of returning to its front after the first dodge.",
          cues: ["cleave", "sequence"],
          castActionIds: [21002, 21003],
          castBar: {
            abilityName: "Raging Slice",
            sourceIds: ["thonky", "prima", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "prima", "digital-trends", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Heroes' Gauntlet",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Heroes%27_Gauntlet",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Heroes' Gauntlet — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-heroes-gauntlet",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers — The Heroes' Gauntlet Guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-heroes-gauntlet-guide",
      kind: "article",
      author: "Tim McDonald",
      revision: "2020-08-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "digital-trends",
      title: "How to fight the spectral spooks of FFXIV's Heroes' Gauntlet dungeon",
      url: "https://www.digitaltrends.com/gaming/heroes-gauntlet-dungeon-boss-guide-ff14-5-3/",
      kind: "article",
      author: "Josh Brown",
      revision: "2020-08-13",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Heroes' Gauntlet modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Dungeon/D11HeroesGauntlet",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: BNpcName and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
