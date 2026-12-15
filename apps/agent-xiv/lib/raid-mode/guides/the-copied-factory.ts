import type { EncounterGuide } from "../types";

/**
 * Target identities are verified BNpcName rows; Duty Information objective indexes and live
 * target-acquisition timing still need checking in the game.
 */
export const THE_COPIED_FACTORY_GUIDE = {
  schemaVersion: 3,
  id: "the-copied-factory-en-generated-1",
  dutyId: "cfc:700",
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
      id: "serial-jointed-command-model",
      order: 10,
      kind: "boss",
      name: "Serial-jointed Command Model",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Serial-jointed Command Model"],
            nameIds: [9141],
          },
        ],
      },
      cards: [
        {
          id: "command-model-systematic-siege",
          type: "lead",
          placement: "lead",
          mechanicName: "Systematic Siege",
          command: "Follow 2P to the clear edge; dodge the slow orbs.",
          see: "Four machines circle the platform and launch slow pink energy balls",
          detail:
            "The projectiles can hit more than once and leave vulnerability stacks. 2P stands by the safe edge; use her position instead of guessing through the barrage.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pc-gamer"],
          },
        },
      ],
    },
    {
      id: "hobbes",
      order: 20,
      kind: "boss",
      name: "Hobbes",
      watch: {
        enterWhen: [{ type: "target", names: ["Hobbes"], nameIds: [9143] }],
      },
      cards: [
        {
          id: "hobbes-laser-sight",
          type: "lead",
          placement: "lead",
          mechanicName: "Laser Sight",
          command: "Stack on the targeted player to share the beam.",
          see: "A player is targeted for Laser Sight on your separated platform",
          detail:
            "Each alliance resolves this on its own platform. Do not leave the marked player alone; the line is intended to be shared.",
          cues: ["line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pc-gamer", "bossmod"],
          },
        },
      ],
    },
    {
      id: "engels",
      order: 30,
      kind: "boss",
      name: "Engels",
      watch: {
        enterWhen: [{ type: "target", names: ["Engels"], nameIds: [9147] }],
      },
      cards: [
        {
          id: "engels-energy-dispersal",
          type: "lead",
          placement: "lead",
          mechanicName: "Energy Dispersal",
          command: "Put one player in every purple tower.",
          see: "Purple tower circles appear across the entire platform",
          detail:
            "Take the nearest unfilled circle, then heal through the raid damage rather than stacking several players in one tower.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["pc-gamer", "console-wiki", "bossmod"],
          },
        },
        {
          id: "engels-reverse-jointed-goliaths",
          type: "mechanic",
          placement: "support",
          mechanicName: "Reverse-jointed Goliaths",
          command: "Tanks split the Goliaths; burn every add before the charge fills.",
          see: "Engels becomes untargetable and three Reverse-jointed Goliaths appear",
          detail:
            "Keep the large adds apart while the alliance clears them and their small support adds. The phase fails if Engels' charge completes first.",
          cues: ["adds"],
          roleNotes: {
            tank: "Take one Goliath each and keep the three separated.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pc-gamer", "cavendish", "bossmod"],
          },
        },
        {
          id: "engels-marx-crush",
          type: "mechanic",
          placement: "support",
          mechanicName: "Marx Crush",
          command: "Kill both chainsaw arms before they meet.",
          see: "Engels leaves as Marx arms close in from both sides",
          detail:
            "Incendiary Saturation Bombing leaves only a narrow safe area before this add check. Stop chasing Engels and burn the arms; reaching the center wipes the alliance.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pc-gamer", "bossmod"],
          },
        },
      ],
    },
    {
      id: "9s-operated-walking-fortress",
      order: 40,
      kind: "boss",
      name: "9S-operated Walking Fortress",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["9S-operated Walking Fortress"],
            nameIds: [9153],
          },
        ],
      },
      cards: [
        {
          id: "walking-fortress-goliath-self-destruct",
          type: "lead",
          placement: "lead",
          mechanicName: "Hack Goliath Tank",
          command: "Hide behind the unmarked tank, then run from it.",
          see: "9S hacks one defeated Goliath Tank while the other remains standing",
          detail:
            "The first self-destruct is lethal without the other tank as cover. Once it resolves, leave that cover immediately: it follows with a smaller explosion.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pc-gamer", "bossmod"],
          },
        },
        {
          id: "walking-fortress-total-annihilation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Total Annihilation Maneuver",
          command: "Kill the Service Models, then enter 2P's barrier.",
          see: "9S is untargetable, a Hacking meter appears, and three Service Models spawn",
          detail:
            "Tanks pick up the Service Models while everyone burns them. A full Hacking meter wipes the alliance; after they die, move into 2P's center barrier for the follow-up blast.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Pick up a Service Model and keep it controlled while the alliance burns it.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "pc-gamer", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "The Copied Factory",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Copied_Factory",
      kind: "wiki",
      revision: "1498404",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pc-gamer",
      title: "How to survive the brutal FFXIV Nier raid",
      url: "https://www.pcgamer.com/ffxiv-nier-raid-guide-unlock-gear-the-copied-factory/",
      kind: "article",
      author: "Jamie Nightingale",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "YoRHa: Dark Apocalypse",
      url: "https://cavendishquests.wordpress.com/instances/alliance-raids/yorha-dark-apocalypse/",
      kind: "article",
      author: "Cavendish Quests",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Client Data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/master/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Copied Factory encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Shadowbringers/Alliance",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
