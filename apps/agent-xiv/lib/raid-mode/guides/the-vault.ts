import type { EncounterGuide } from "../types";

/**
 * Boss and action IDs are verified against BossMod; visible priority is synthesized from current
 * and post-6.2 guide evidence.
 */
export const THE_VAULT_GUIDE = {
  schemaVersion: 3,
  id: "the-vault-en-generated-1",
  dutyId: "cfc:34",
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
      id: "ser-adelphel",
      order: 10,
      kind: "boss",
      name: "Ser Adelphel Brightblade",
      bossNameId: 3634,
      watch: {
        objectiveIndex: 0,
        enterWhen: [
          {
            type: "target",
            names: ["Ser Adelphel", "Ser Adelphel Brightblade"],
            nameIds: [3634, 3849],
          },
        ],
      },
      cards: [
        {
          id: "adelphel-shining-blade",
          type: "lead",
          placement: "lead",
          mechanicName: "Shining Blade",
          command: "Move into the empty space · Avoid every glowing orb",
          see: "Adelphel charges around the room and leaves bright spheres behind",
          detail:
            "The spheres explode after the charge sequence and apply Bleeding. Once Adelphel stops, keep clear of the orb cluster while watching for the marked landing AoE.",
          cues: ["sequence", "spread"],
          castActionIds: [4130, 4132],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "adelphel-execution",
          type: "mechanic",
          placement: "support",
          mechanicName: "Execution",
          command: "Take the marked circle away from the party",
          see: "A circular target marker follows one player after the charges",
          cues: ["spread"],
          castActionIds: [4131],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ser-grinnaux",
      order: 20,
      kind: "boss",
      name: "Ser Grinnaux the Bull",
      bossNameId: 3850,
      watch: {
        objectiveIndex: 1,
        enterWhen: [
          {
            type: "target",
            names: ["Ser Grinnaux", "Ser Grinnaux the Bull"],
            nameIds: [3850],
          },
        ],
      },
      cards: [
        {
          id: "grinnaux-tears-knockback",
          type: "lead",
          placement: "lead",
          mechanicName: "Hyperdimensional Slash → Faith Unmoving",
          command: "Stack tears on one wall · Face a clean wall",
          see: "Two long red lines leave Aetherial Tears where they hit the wall",
          detail:
            "Aim both slashes toward the same part of the arena edge. When Faith Unmoving casts, stand so Grinnaux knocks you toward a wall without a tear; Arm's Length or Surecast can cancel it.",
          cues: ["knockback", "sequence"],
          castActionIds: [4134, 4135],
          castBar: {
            abilityName: "Hyperdimensional Slash",
            followupAbilityNames: ["Faith Unmoving"],
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "grinnaux-dimensional-collapse",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dimensional Collapse",
          command: "Step into a gap between the expanding red-black arcs",
          see: "Layered arc telegraphs spread across the floor",
          cues: ["sequence"],
          castActionIds: [4136, 4137, 4138, 4139],
          castBar: {
            abilityName: "Dimensional Collapse",
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ser-charibert",
      order: 30,
      kind: "boss",
      name: "Ser Charibert",
      bossNameId: 4142,
      watch: {
        objectiveIndex: 2,
        enterWhen: [
          {
            type: "target",
            names: ["Ser Charibert"],
            nameIds: [4142],
          },
        ],
      },
      cards: [
        {
          id: "charibert-holy-flames",
          type: "lead",
          placement: "lead",
          mechanicName: "Holy Flames",
          command: "Kill every Holy Flame · Ignore the large knights",
          see: "Charibert vanishes and Holy Flames appear around the arena edge",
          detail:
            "The untargetable Dawn and Dusk Knights only telegraph line attacks. Each surviving flame increases the incoming room-wide hit, so burn the flames while dodging the lines.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "charibert-holy-chain",
          type: "mechanic",
          placement: "support",
          mechanicName: "Holy Chain",
          command: "Chained players: run apart until it snaps",
          see: "A burning tether joins two party members",
          cues: ["spread"],
          castActionIds: [4147, 4148],
          castBar: {
            abilityName: "Holy Chain",
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
        {
          id: "charibert-knight-march",
          type: "mechanic",
          placement: "support",
          mechanicName: "Knight March",
          command: "Find a gap in the marching row",
          see: "A broken row of knights forms at the north edge",
          detail:
            "The row marches straight across the room. After the add phase, two rows can overlap, so re-check both lanes before committing.",
          cues: ["lane", "sequence"],
          castActionIds: [4152, 4153, 4154, 4155],
          castBar: {
            abilityName: "White Knight's Tour",
            alternateAbilityNames: ["Black Knight's Tour"],
            sourceIds: ["bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Vault",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/a62f7ee3718/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Vault",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Vault",
      kind: "wiki",
      revision: "oldid 1490686",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Vault — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-vault",
      kind: "article",
      author: "Thonky",
      revision: "2022-10-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Vault modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D04Vault",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
