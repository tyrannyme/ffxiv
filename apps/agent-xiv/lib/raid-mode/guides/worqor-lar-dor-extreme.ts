import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. Elemental phases are entered by their verified Skyruin casts;
 * the Ice/Lightning order after Flame must not be assumed.
 */
export const WORQOR_LAR_DOR_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "worqor-lar-dor-extreme-en-generated-1",
  dutyId: "cfc:833",
  locale: "en",
  variant: "synced-extreme",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "valigarmanda",
      order: 10,
      kind: "boss",
      name: "Valigarmanda",
      bossNameId: 12854,
      watch: {
        enterWhen: [{ type: "target", names: ["Valigarmanda"], nameIds: [12854] }],
        phases: [
          {
            id: "opening",
            order: 1,
            name: "Opening",
            enterWhen: [{ type: "target", names: ["Valigarmanda"], nameIds: [12854] }],
          },
          {
            id: "skyruin-flame",
            order: 2,
            name: "Skyruin of Flame",
            enterWhen: [{ type: "cast", actionIds: [38340] }],
          },
          {
            id: "skyruin-second-element",
            order: 3,
            name: "Skyruin of Ice or Lightning",
            enterWhen: [{ type: "cast", actionIds: [36817, 38339] }],
          },
        ],
      },
      cards: [
        {
          id: "mountain-fire-tank-towers",
          type: "lead",
          placement: "lead",
          mechanicName: "Mountain Fire",
          command: "Tanks alternate soaks; party shelter behind tower.",
          see: "Mountain Fire casts and a tower appears at the arena front",
          detail:
            "A tank must mitigate each tower; the previous soaker is barred from the next one. Each soak is followed by a huge frontal fire cone, leaving the small area behind that tower safe for the party.",
          cues: ["tankbuster", "sequence"],
          castActionIds: [36876],
          castBar: {
            abilityName: "Mountain Fire",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          roleNotes: {
            tank: "Alternate every tower and use substantial mitigation before soaking.",
            healer: "Plan healing and mitigation for each tower hit and its fire DoT.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "triscourge-element-debuffs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Triscourge",
          command: "Check your timer; take the phase's required floor state.",
          see: "Triscourge resolves after Skyruin and elemental debuff icons appear",
          detail:
            "Skyruin changes the floor and Triscourge assigns timed fire, ice, and lightning jobs. Use party-assigned positions: fire resolves stacks or spreads, ice requires movement or levitation as indicated, and lightning requires the opposite levitation state.",
          cues: ["sequence", "spread"],
          castActionIds: [36839],
          castBar: {
            abilityName: "Triscourge",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "thunderous-breath-levitate-lanes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Thunderous Breath",
          command: "Levitate and take the gap between sphere lines.",
          see: "Thunderous Breath casts as Arcane Spheres appear in the tile arena",
          detail:
            "The breath requires levitation. In its later form, Arcane Spheres cut lane AoEs across the arena: use a glowing tile in an empty lane while remaining levitated.",
          cues: ["lane", "sequence"],
          castActionIds: [36834],
          castBar: {
            abilityName: "Thunderous Breath",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "hail-of-feathers-kill-one",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hail of Feathers → Blighted Bolt",
          command: "Kill one Feather of Ruin before the blast.",
          see: "Hail of Feathers summons six feathers around the arena",
          detail:
            "The feathers first resolve proximity damage. Destroy at least one before Blighted Bolt; its remaining explosions leave the next movement and spread checks to resolve around the arena.",
          cues: ["adds", "proximity"],
          castActionIds: [36829, 36831],
          castBar: {
            abilityName: "Hail of Feathers",
            followupAbilityNames: ["Blighted Bolt"],
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "ruinfall-tanks-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ruinfall",
          command: "Tanks share center; stand north before the knockback.",
          see: "Ruinfall casts, two center towers form, and south circles appear",
          detail:
            "Both tanks mitigate and share the center tower while the party stays clear. A frontal knockback follows; position north so it cannot send you into the south-edge AoEs. Knockback immunity is valid.",
          cues: ["tankbuster", "knockback"],
          castActionIds: [36860],
          castBar: {
            abilityName: "Ruinfall",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          roleNotes: {
            tank: "Mitigate, enter the center tower with the other tank, then move north.",
            healer: "Cover the shared tank hit before the knockback resolves.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
        {
          id: "ice-talon-split-tanks",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Ice Talon",
          command: "Tanks separate; party stay six yalms away.",
          see: "Ice Talon casts and both tanks receive the tankbuster marker",
          detail:
            "Each tank receives a circular tankbuster. Separate them and keep all other players out of both circles; mitigation is required on both hits.",
          cues: ["tankbuster", "spread"],
          castActionIds: [36858],
          castBar: {
            abilityName: "Ice Talon",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
          roleNotes: {
            tank: "Separate from the co-tank before the circles resolve and mitigate.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "game8", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: CFC 833, Valigarmanda, and Actions",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Worqor Lar Dor (Extreme) Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/worqor-lar-dor-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-07-01",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "Worqor Lar Dor (Extreme) Trial Guide",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/462908",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Ex1 Valigarmanda",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Extreme/Ex1Valigarmanda",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
