import type { EncounterGuide } from "../types";

/**
 * Identity and action timing are verified against local game data and BossMod; visible priority is
 * synthesized from current guides.
 */
export const THE_QITANA_RAVEL_GUIDE = {
  schemaVersion: 3,
  id: "the-qitana-ravel-en-generated-1",
  dutyId: "cfc:651",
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
      id: "ronkan-dreamer",
      order: 5,
      kind: "trash",
      name: "Ronkan Dreamer",
      watch: {
        enterWhen: [{ type: "target", names: ["Ronkan Dreamer"], nameIds: [8639] }],
      },
      cards: [
        {
          id: "dreamer-wrath-statues",
          type: "lead",
          placement: "lead",
          mechanicName: "Wrath of the Ronka",
          command: "Use a short wall to block every glowing statue.",
          see: "The Dreamer tethers to glowing statues along the walls",
          detail:
            "The statues fire unmarked line attacks in the direction they face. Check every glowing statue before choosing a wall; the later Dreamer activates statues from different sides.",
          cues: ["lane", "sequence"],
          castActionIds: [17223, 15916, 15917, 15918],
          castBar: {
            abilityName: "Wrath of the Ronka",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "lozatl",
      order: 10,
      kind: "boss",
      name: "Lozatl",
      bossNameId: 8231,
      watch: {
        enterWhen: [{ type: "target", names: ["Lozatl"], nameIds: [8231] }],
      },
      cards: [
        {
          id: "lozatl-statue-and-arm",
          type: "lead",
          placement: "lead",
          mechanicName: "Heat Up → Lozatl's Fury",
          command: "Find the statue-safe half, then avoid the glowing arm.",
          see: "A purple statue glows as one of Lozatl's arms heats up",
          detail:
            "The statue soon strikes its half of the arena. Lozatl then faces a player and slams the half on the side of the glowing arm, so take the remaining overlap-safe space.",
          cues: ["cleave", "sequence"],
          castActionIds: [15499, 15501, 15502, 15503, 15504],
          castBar: {
            abilityName: "Heat Up",
            followupAbilityNames: ["Lozatl's Fury"],
            sourceIds: ["cgwiki", "digital-trends", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "digital-trends", "mmosumo", "bossmod"],
          },
        },
      ],
    },
    {
      id: "batsquatch",
      order: 20,
      kind: "boss",
      name: "Batsquatch",
      bossNameId: 8232,
      watch: {
        enterWhen: [{ type: "target", names: ["Batsquatch"], nameIds: [8232] }],
      },
      cards: [
        {
          id: "batsquatch-stalactites",
          type: "lead",
          placement: "lead",
          mechanicName: "Subsonics",
          command: "Dodge falling rocks; move clear of the pillars after.",
          see: "Repeated stomps drop circular rock markers across the arena",
          detail:
            "Large impacts leave pillars. At the next Soundwave, each remaining pillar topples in a lethal narrow cone, so leave room to get away from its fall line.",
          cues: ["sequence", "lane"],
          castActionIds: [15507, 15509, 15510, 15511, 15506, 15512],
          castBar: {
            abilityName: "Subsonics",
            followupAbilityNames: ["Soundwave"],
            sourceIds: ["cgwiki", "digital-trends", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "digital-trends", "mmosumo", "bossmod"],
          },
        },
      ],
    },
    {
      id: "eros",
      order: 30,
      kind: "boss",
      name: "Eros",
      bossNameId: 8233,
      watch: {
        enterWhen: [{ type: "target", names: ["Eros"], nameIds: [8233] }],
      },
      cards: [
        {
          id: "eros-poison-knockback",
          type: "lead",
          placement: "lead",
          mechanicName: "Viper Poison → Inhale → Heaving Breath",
          command: "Stand where the knockback will land clear of poison.",
          see: "Poison puddles appear, then Eros pulls the party in",
          detail:
            "Inhale pulls everyone to Eros before Heaving Breath sends them across the arena. Do not leave a puddle on that landing line or where the pull crosses it.",
          cues: ["poison", "knockback"],
          castActionIds: [15516, 15517, 15518, 17168, 15520, 16923],
          castBar: {
            abilityName: "Inhale",
            followupAbilityNames: ["Heaving Breath"],
            sourceIds: ["cgwiki", "digital-trends", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "digital-trends", "ravens-reminders", "bossmod"],
          },
        },
        {
          id: "eros-confession-heads",
          type: "mechanic",
          placement: "support",
          mechanicName: "Confession of Faith",
          command: "Side heads: stack front. Center head: split at sides.",
          see: "Orbs glow at either Eros's side heads or its center head",
          detail:
            "Side-head lightning leaves the front safe for the stack. Center-head fire covers the front and marks two players, so each marked player separates beside Eros.",
          cues: ["stack", "spread"],
          castActionIds: [15524, 15521, 15522, 15523, 15525, 15526, 15527],
          castBar: {
            abilityName: "Confession of Faith",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "ravens-reminders", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "thonky",
      title: "The Qitana Ravel - Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-qitana-ravel",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Qitana Ravel",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Qitana_Ravel",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "digital-trends",
      title: "Raid the ruins of the Qitana Ravel with this FFXIV: Shadowbringers dungeon guide",
      url: "https://www.digitaltrends.com/gaming/final-fantasy-xiv-qitana-ravel-dungeon-guide/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mmosumo",
      title: "FFXIV Qitana Ravel Dungeon Guide",
      url: "https://mmosumo.com/ffxiv-qitana-ravel-dungeon-guide/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens-reminders",
      title: "Qitana Ravel, The",
      url: "https://ravensreminders.com/tldrguide/qitana-ravel-the/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Qitana Ravel Dungeon Guide – Boss Mechanics & Strategy",
      url: "https://eorzeantavern.com/dungeons/shadowbringers/the-qitana-ravel/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Qitana Ravel encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Shadowbringers/Dungeon/D03QitanaRavel",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
