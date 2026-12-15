import type { EncounterGuide } from "../types";

/**
 * Covers the current Duty Support rework. Advice is limited to the fight-specific failure and
 * control mechanics corroborated by current practitioner guides and local encounter code.
 */
export const SOHR_KHAI_GUIDE = {
  schemaVersion: 3,
  id: "sohr-khai-en-generated-1",
  dutyId: "cfc:171",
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
      id: "chieftain-moglin",
      order: 10,
      kind: "boss",
      name: "Chieftain Moglin",
      bossNameId: 4943,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Chieftain Moglin"],
            nameIds: [4943],
          },
        ],
      },
      cards: [
        {
          id: "moglin-revive-circles",
          type: "lead",
          placement: "lead",
          mechanicName: "Revive circles",
          command: "Attack corpses out of circles, toward the center.",
          see: "Purple circles appear beneath defeated moogle adds",
          detail:
            "A corpse left inside is revived at full health. Keeping corpses away from the edge leaves room to move them again on a later revive attempt.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "moglin-captain-mogsun",
          type: "mechanic",
          placement: "support",
          mechanicName: "Captain Mogsun",
          command: "Kill Mogsun first; clear his revive circle too.",
          see: "Captain Mogsun joins the fight or is being revived",
          detail:
            "If he reaches Moglin, he tethers to the boss and makes him invincible. His corpse follows the same revive-circle rule as every other add.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "poqhiraj",
      order: 20,
      kind: "boss",
      name: "Poqhiraj",
      bossNameId: 4952,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Poqhiraj"],
            nameIds: [4952],
          },
        ],
      },
      cards: [
        {
          id: "poqhiraj-cloud-call",
          type: "lead",
          placement: "lead",
          mechanicName: "Cloud Call",
          command: "Drop your cloud by a broken wall, away from party.",
          see: "A purple marker appears over a player",
          detail:
            "The cloud repeatedly damages nearby players and destroys adjacent walls. Using an already-open side preserves the remaining corridor; tanks should also leave its pulses.",
          cues: ["poison", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "poqhiraj-charge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Charge",
          command: "Take the knockback into an intact wall.",
          see: "Poqhiraj lands at one end of the corridor",
          detail:
            "The charge pushes side players outward. A wall stops the push; an exposed side drops you into damaging electricity. If no wall is reachable, take the center knock-up instead.",
          cues: ["knockback", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "hraesvelgr",
      order: 30,
      kind: "boss",
      name: "Hraesvelgr",
      bossNameId: 4954,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Hraesvelgr"],
            nameIds: [4954],
          },
        ],
      },
      cards: [
        {
          id: "hraesvelgr-diamond-storm",
          type: "lead",
          placement: "lead",
          mechanicName: "Diamond Storm",
          command: "On ice, stop moving unless your spot is marked.",
          see: "The floor freezes and red circles appear",
          detail:
            "Movement slides you until you reach an edge or obstacle. Only move enough to slide out of a circle under you, then stop again immediately.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "hraesvelgr-hallowed-wings",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hallowed Wings",
          command: "Move to the side opposite the glowing wing.",
          see: "One of Hraesvelgr's wings glows",
          detail:
            "The glowing side is the cleave. Read the wing early instead of waiting for the hit.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Sohr Khai",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sohr_Khai",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Sohr Khai Dungeon Guide (FFXIV Heavensward)",
      url: "https://eorzeantavern.com/dungeons/heavensward/sohr-khai/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Sohr Khai modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D13SohrKhai",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
