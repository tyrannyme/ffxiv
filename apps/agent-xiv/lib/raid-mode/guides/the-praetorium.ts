import type { EncounterGuide } from "../types";

/**
 * Covers the current four-player version of The Praetorium. Boss and action identities are
 * verified against current game data and BossMod.
 */
export const THE_PRAETORIUM_GUIDE = {
  schemaVersion: 3,
  id: "the-praetorium-en-generated-1",
  dutyId: "cfc:16",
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
      id: "mark-ii-magitek-colossus",
      order: 10,
      kind: "boss",
      name: "Mark II Magitek Colossus",
      bossNameId: 2134,
      watch: {
        objectiveIndex: 0,
        enterWhen: [
          {
            type: "target",
            names: ["Mark II Magitek Colossus"],
            nameIds: [2134],
          },
        ],
      },
      cards: [
        {
          id: "colossus-prototype-laser-alpha",
          type: "lead",
          placement: "lead",
          mechanicName: "Prototype Laser Alpha",
          command: "Take a clear corner and let both circle sets pass.",
          see: "Circle AoEs appear near the center, then spread outward",
          detail:
            "The inner set resolves before the outer set. A corner remains clear of the expanding pattern; hold there instead of threading between circles.",
          cues: ["sequence"],
          castActionIds: [28468],
          castBar: {
            abilityName: "Prototype Laser Alpha",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
        },
      ],
    },
    {
      id: "nero-tol-scaeva",
      order: 20,
      kind: "boss",
      name: "Nero tol Scaeva",
      bossNameId: 2135,
      watch: {
        objectiveIndex: 3,
        enterWhen: [
          {
            type: "target",
            names: ["Nero tol Scaeva"],
            nameIds: [2135],
          },
        ],
      },
      cards: [
        {
          id: "nero-magitek-death-claw",
          type: "lead",
          placement: "lead",
          mechanicName: "Activate",
          command: "Kill the Death Claw; tethered player, kite it.",
          see: "A Magitek Death Claw tethers to one player",
          detail:
            "The claw's instant Hand attack knocks its target a long distance, usually into the electrified edge. The tethered player should keep moving while everyone burns the claw down.",
          cues: ["adds", "knockback"],
          castActionIds: [28479, 28480],
          castBar: {
            abilityName: "Activate",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: [
              "cgwiki",
              "thonky",
              "final-fantasy-insider",
              "bossmod",
              "game-data-actions",
            ],
          },
        },
        {
          id: "nero-augmented-suffering",
          type: "mechanic",
          placement: "support",
          mechanicName: "Augmented Suffering",
          command: "Move to center or block the knockback.",
          see: "Nero jumps to the center and begins casting",
          detail:
            "The blast pushes everyone away from Nero. Start close to him, or use Arm's Length or Surecast, so the knockback cannot put you in the electrified edge.",
          cues: ["knockback"],
          castActionIds: [28476],
          castBar: {
            abilityName: "Augmented Suffering",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: [
              "cgwiki",
              "thonky",
              "final-fantasy-insider",
              "bossmod",
              "game-data-actions",
            ],
          },
        },
        {
          id: "nero-shatter-wheel",
          type: "mechanic",
          placement: "support",
          mechanicName: "Augmented Shatter → Wheel of Suffering",
          command: "Stack first, then leave Nero's circle.",
          see: "A stack marker resolves before Nero's point-blank AoE",
          detail:
            "Share Augmented Shatter, then move away as Wheel of Suffering casts. The follow-up circle also knocks back anyone it catches.",
          cues: ["stack", "knockback"],
          castActionIds: [28477, 28481],
          castBar: {
            abilityName: "Augmented Shatter",
            followupAbilityNames: ["Wheel of Suffering"],
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
        },
      ],
    },
    {
      id: "gaius-van-baelsar",
      order: 30,
      kind: "boss",
      name: "Gaius van Baelsar",
      bossNameId: 2136,
      watch: {
        objectiveIndex: 4,
        enterWhen: [
          {
            type: "target",
            names: ["Gaius van Baelsar"],
            nameIds: [2136],
          },
        ],
      },
      cards: [
        {
          id: "gaius-phantom-enrage",
          type: "lead",
          placement: "lead",
          mechanicName: "Phantom Gaius",
          command: "Kill all four phantoms before Blade Energy fills.",
          see: "Four targetable phantoms appear and Blade Energy starts charging",
          detail:
            "Gaius stores energy while any phantom survives. If the gauge reaches full, Veni Vidi Vici wipes the party; keep dodging the repeated lane and circle patterns while changing targets.",
          cues: ["adds", "raidwide"],
          castActionIds: [28497, 28499, 28500],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
        },
        {
          id: "gaius-phantasmata",
          type: "mechanic",
          placement: "support",
          mechanicName: "Phantasmata → Terminus Est",
          command: "Stand in a gap between the flaming X lanes.",
          see: "Copies of Gaius line a long edge and create flaming Xs",
          detail:
            "Each X fires a straight line through the arena. Read the direction each X faces and settle between two lanes before they resolve.",
          cues: ["lane"],
          castActionIds: [28484, 28487, 28488],
          castBar: {
            abilityName: "Phantasmata",
            followupAbilityNames: ["Terminus Est"],
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
        },
        {
          id: "gaius-ductus",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ductus",
          command: "Start ahead of the inner row, then move outside.",
          see: "Three rows of circles begin moving along the platform",
          detail:
            "The inner row moves opposite the two outer rows. Begin at the end the inner row is moving toward; once its circles pass, step into a cleared outer row.",
          cues: ["sequence", "lane"],
          castActionIds: [29051, 29052],
          castBar: {
            abilityName: "Ductus",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod", "game-data-actions"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Praetorium",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f6de0165484/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "patch-6-1",
      title: "Patch 6.1 Notes",
      url: "https://na.finalfantasyxiv.com/lodestone/topics/detail/808eb196b065ebd1b6ec130fac1402d99f7f90a4/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 6.1",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Praetorium",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Praetorium",
      kind: "wiki",
      revision: "oldid 1439396",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Praetorium — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-praetorium",
      kind: "article",
      author: "Thonky",
      revision: "current four-player guide retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "final-fantasy-insider",
      title: "Nero tol Scaeva Guide",
      url: "https://finalfaninsider.com/game-guides/nero-tol-scaeva-guide/",
      kind: "article",
      author: "Murillo Zerbinatto",
      revision: "post-Patch 6.1 encounter guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Praetorium modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D14Praetorium",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data-duty",
      title: "FFXIV game data: ContentFinderCondition 16",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/16?fields=Name,ContentType,Content,Image,ClassJobLevelRequired,ItemLevelRequired,TerritoryType",
      kind: "game-data",
      author: "XIVAPI",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data-bnpc",
      title: "FFXIV game data: Praetorium BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=2134,2135,2136&fields=Singular",
      kind: "game-data",
      author: "XIVAPI",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data-actions",
      title: "FFXIV game data: selected Praetorium Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=28468,28476,28477,28479,28480,28481,28484,28487,28488,28497,28499,28500,29051,29052&fields=Name,Cast100ms",
      kind: "game-data",
      author: "XIVAPI",
      revision: "game version c3f948214b90e498",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
