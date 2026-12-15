import type { EncounterGuide } from "../types";

/**
 * Target identities are verified from current game data; visible mechanics are corroborated with
 * current practitioner guides.
 */
export const BAELSARS_WALL_GUIDE = {
  schemaVersion: 3,
  id: "baelsars-wall-en-generated-1",
  dutyId: "cfc:219",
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
      id: "magitek-predator",
      order: 10,
      kind: "boss",
      name: "Magitek Predator",
      bossNameId: 5560,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["magitek predator"],
            nameIds: [5560],
          },
        ],
      },
      cards: [
        {
          id: "predator-missile-and-adds",
          type: "lead",
          placement: "lead",
          mechanicName: "Magitek Missile and Sky Armor",
          command: "Marked player: move away · Kill the chained add",
          see: "A red marker appears, or a Sky Armor chains a party member",
          detail:
            "Magitek Missile damages nearby players. The Sky Armor repeatedly hits its chained target until it dies, so swap to it immediately.",
          cues: ["spread", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "armored-weapon",
      order: 20,
      kind: "boss",
      name: "Armored Weapon",
      bossNameId: 5562,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["armored weapon"],
            nameIds: [5562],
          },
        ],
      },
      cards: [
        {
          id: "armored-weapon-sensory-jammer",
          type: "lead",
          placement: "lead",
          mechanicName: "Dynamic Sensory Jammer",
          command: "Stop moving and acting until the markers vanish",
          see: "Three red markers surround you with Extreme Caution",
          detail:
            "Movement, actions, and auto-attacks trigger the heavy hit. Sheathe your weapon if needed to stop auto-attacking.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "armored-weapon-distress-beacon",
          type: "mechanic",
          placement: "support",
          mechanicName: "Distress Beacon",
          command: "Burn the Slashers with AoE",
          see: "A swarm of Magitek Slashers arrives",
          detail:
            "Their combined damage is dangerous for the tank; heal through it while clearing them quickly.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "the-griffin",
      order: 30,
      kind: "boss",
      name: "the Griffin",
      bossNameId: 5564,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Griffin"],
            nameIds: [5564],
          },
        ],
      },
      cards: [
        {
          id: "griffin-lionshead-corrosion",
          type: "lead",
          placement: "lead",
          mechanicName: "Lionshead → Corrosion",
          command: "Kill one blade · Stand in its cleared space",
          see: "Lionshead begins its long cast and swords land around the arena",
          detail:
            "After the raidwide and Gull Dives, the swords cast Corrosion. Focus one blade to make a safe spot; if Big Boot marks you, aim its knockback away from danger or use immunity.",
          cues: ["adds", "sequence"],
          castActionIds: [7370, 7372, 7367],
          castBar: {
            abilityName: "Lionshead",
            followupAbilityNames: ["Corrosion"],
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "griffin-sanguine-blade",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sanguine Blade",
          command: "Run behind the Griffin",
          see: "He jumps back and starts the Sanguine Blade cast",
          detail: "The wide forward cleave leaves the area behind him safe.",
          cues: ["cleave"],
          castActionIds: [7365],
          castBar: {
            abilityName: "Sanguine Blade",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "griffin-restraint-collar",
          type: "mechanic",
          placement: "support",
          mechanicName: "Restraint Collar",
          command: "Break the collar around the healer",
          see: "The healer is trapped in a purple restraint",
          detail:
            "The trapped healer cannot act, so free them promptly before the next damage sequence.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Baelsar's Wall",
      url: "https://ffxiv.consolegameswiki.com/wiki/Baelsar%27s_Wall",
      kind: "wiki",
      revision: "oldid 1485838",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Baelsar's Wall — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/baelsars-wall",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Griffin",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D17BaelsarsWall/D173TheGriffin.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Datamining: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
