import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. The encounter stays on one Necron surface: its target identity
 * is verified, while objective rows and fixed arena orientation have not been verified live.
 */
export const THE_MINSTRELS_BALLAD_NECRONS_EMBRACE_GUIDE = {
  schemaVersion: 3,
  id: "the-minstrels-ballad-necrons-embrace-en-generated-1",
  dutyId: "cfc:1062",
  locale: "en",
  variant: "synced-extreme",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "necron",
      order: 10,
      kind: "boss",
      name: "Necron",
      bossNameId: 14093,
      watch: {
        enterWhen: [{ type: "target", names: ["Necron"], nameIds: [14093] }],
      },
      cards: [
        {
          id: "relentless-reaping-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Relentless Reaping → Season",
          command: "Memorize the four safes; resolve them in order.",
          see: "Four diamond-marked Soul Reapings, then Crop Rotation",
          detail:
            "Each stored tell means out, in, middle, or sides. Crop Rotation changes their order; read the resulting diamond sequence before The Second or Fourth Season resolves all four. The last hit also requires a light-party or partner line stack.",
          cues: ["sequence", "donut"],
          castActionIds: [44564],
          castBar: {
            abilityName: "Relentless Reaping",
            followupAbilityNames: ["Crop Rotation", "The Second Season", "The Fourth Season"],
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod"],
          },
        },
        {
          id: "fear-of-death-baits",
          type: "lead",
          placement: "lead",
          mechanicName: "Fear of Death",
          command: "Bait your hand outward; take only one line.",
          see: "Eight puddles appear, then arms aim at their nearest player",
          detail:
            "Use the party's assigned positions just outside the puddles. The hands' following Choking Grasps are proximity baits with a vulnerability, so do not cross another player's line.",
          cues: ["lane", "raidwide"],
          castActionIds: [44550],
          castBar: {
            abilityName: "Fear of Death",
            followupAbilityNames: ["Choking Grasp"],
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod"],
          },
        },
        {
          id: "grand-cross-roles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Grand Cross",
          command: "Fan for baits; the unmarked role soaks towers.",
          see: "The arena shrinks; spreads and four towers alternate",
          detail:
            "After the first baited AoEs, move to the edge safe from the rotating lasers. Players with the spread markers must stay out of towers because they receive a vulnerability; the other role takes that tower set. For the final proximity hits, use an intercardinal edge.",
          cues: ["spread", "sequence"],
          castActionIds: [44568],
          castBar: {
            abilityName: "Grand Cross",
            followupAbilityNames: ["Neutron Ring"],
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod"],
          },
        },
        {
          id: "abyss-role-recovery",
          type: "mechanic",
          placement: "support",
          mechanicName: "Abyss recovery",
          command: "Kill your add, then climb to the light before Doom.",
          see: "You are sent alone to an abyss with a 50-second Doom",
          detail:
            "Each role receives a different hand. DPS must beat its enrage, tanks interrupt Spreading Fear, and healers remove Chilling Fingers' slow when needed. Defeat the add and take the upward pads to return before Doom expires.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "mass-macabre-counts",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mass Macabre",
          command: "Fill each portal with its displayed player count.",
          see: "Floor portals show two, three, or four circles",
          detail:
            "A portal clears only when exactly its shown number occupies it. Clearing one gives a brief magic vulnerability, so leave it before taking another portal; coordinate the two-person, three-person, and four-person sets.",
          cues: ["sequence"],
          castActionIds: [44595],
          castBar: {
            abilityName: "Mass Macabre",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "hector", "bossmod"],
          },
        },
        {
          id: "blue-shockwave-swap",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Blue Shockwave",
          command: "Tanks: mitigate and swap, or invuln both hits.",
          see: "Necron begins the two-hit tankbuster cast",
          detail:
            "It is two large conal magic hits on the current tank and applies magic vulnerability. Keep the cones away from the party; if not invulnerable, the off-tank provokes for the second hit.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Separate the two cone facings from the group before the swap.",
            healer: "Cover the tank through two heavy magic hits and the swap.",
          },
          castActionIds: [44592],
          castBar: {
            abilityName: "Blue Shockwave",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "official",
      title: "Eorzea Database: The Minstrel's Ballad: Necron's Embrace",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/",
      kind: "official",
      author: "Square Enix",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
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
      title: "BossMod Ex5Necron encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Extreme/Ex5Necron",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Necron's Embrace (Extreme) Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/necrons-embrace-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-08-11",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hector",
      title: "Ageless Necropolis Extreme Guide (Dawntrail EX5)",
      url: "https://www.youtube.com/watch?v=2RsWkk8bxyk",
      kind: "video",
      author: "Hector Hectorson",
      revision: "2025-08-08",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
