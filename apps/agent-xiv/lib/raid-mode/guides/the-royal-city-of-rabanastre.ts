import type { EncounterGuide } from "../types";

/**
 * Covers Return to Ivalice's opening alliance raid. This is deliberately sparse: current
 * unsynced-ilvl roulette runs commonly skip the longer add phases, while the retained cards cover
 * the mechanics that can still kill or wipe an alliance when reached. Target IDs are live BNpcName
 * rows.
 */
export const THE_ROYAL_CITY_OF_RABANASTRE_GUIDE = {
  schemaVersion: 3,
  id: "the-royal-city-of-rabanastre-en-generated-1",
  dutyId: "cfc:281",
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
      id: "mateus-the-corrupt",
      order: 20,
      kind: "boss",
      name: "Mateus, the Corrupt",
      bossNameId: 6929,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Mateus, the Corrupt"], nameIds: [6929] }],
      },
      cards: [
        {
          id: "mateus-aqua-sphere-and-ice",
          type: "lead",
          placement: "lead",
          mechanicName: "Unbind: spheres and ice",
          command: "Pop your nearby Aqua Sphere; avoid the ice track.",
          see: "Blue orbs, water pillars, and a spiraling ice dancer appear",
          detail:
            "Stay with your alliance's side. Take two blue orbs each; if the dancer freezes a water pillar, three players must soak it before White Whisper finishes.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "console-games-wiki", "cavendish"],
          },
        },
      ],
    },
    {
      id: "hashmal-bringer-of-order",
      order: 40,
      kind: "boss",
      name: "Hashmal, Bringer of Order",
      bossNameId: 6922,
      watch: {
        objectiveIndex: 3,
        enterWhen: [
          {
            type: "target",
            names: ["Hashmal, Bringer of Order"],
            nameIds: [6922],
          },
        ],
      },
      cards: [
        {
          id: "hashmal-sand-spheres",
          type: "lead",
          placement: "lead",
          mechanicName: "Sand Spheres",
          command: "Kill your alliance's Sand Sphere before To Dust.",
          see: "Three Sand Spheres spawn at the alliance sectors",
          detail:
            "Each alliance takes one. A Sphere that completes To Dust causes a raid wipe; return to the Command Tower after it dies.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "console-games-wiki", "cavendish"],
          },
        },
        {
          id: "hashmal-extreme-edge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Extreme Edge",
          command: "Run to the side opposite Hashmal's glowing arm.",
          see: "Hashmal vanishes to an edge with one arm burning",
          detail:
            "He charges across the arena and burns the side of the glowing arm. Sprint early if you are far from the safe side.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "console-games-wiki", "cavendish"],
          },
        },
      ],
    },
    {
      id: "rofocale",
      order: 70,
      kind: "boss",
      name: "Rofocale",
      bossNameId: 6941,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["Rofocale"], nameIds: [6941] }],
      },
      cards: [
        {
          id: "rofocale-dark-geas",
          type: "lead",
          placement: "lead",
          mechanicName: "Dark Geas",
          command: "Click the dark circles before the bleed kills the raid.",
          see: "The arena darkens and dark circular interactables appear",
          detail:
            "Interact with every circle, then move for the following clone charges. Leaving circles alive lets the escalating bleed wipe the alliance.",
          cues: ["raidwide", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "console-games-wiki", "cavendish"],
          },
        },
        {
          id: "rofocale-archaeodemons",
          type: "mechanic",
          placement: "support",
          mechanicName: "Archaeodemmons",
          command: "Kill your isolated Archaeodemon before the gauge fills.",
          see: "Three shielded Archaeodemmons appear as Rofocale circles the arena",
          detail:
            "Each alliance is locked to one add. Keep dodging Rofocale's laps; a full Aetherial Acceleration gauge makes Heavenly Subjugation a wipe.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "console-games-wiki"],
          },
        },
      ],
    },
    {
      id: "argath-thadalfus",
      order: 90,
      kind: "boss",
      name: "Argath Thadalfus",
      bossNameId: 6925,
      watch: {
        objectiveIndex: 8,
        enterWhen: [{ type: "target", names: ["Argath Thadalfus"], nameIds: [6925] }],
      },
      cards: [
        {
          id: "argath-divine-commandment",
          type: "lead",
          placement: "lead",
          mechanicName: "Divine Commandment",
          command: "Angel: obey your marker. Demon: do the opposite.",
          see: "An angel or demon mask appears with gaze or movement markers",
          detail:
            "For gaze, obey means look away; for movement, obey means keep moving. Three failures turn you into a chicken and force you to the edge.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "console-games-wiki"],
          },
        },
        {
          id: "argath-empty-soul",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shards of Emptiness",
          command: "Kill every Shard before the Emptiness gauge fills.",
          see: "Shards of Emptiness spawn and the Emptiness gauge begins rising",
          detail: "The shards are the priority: a full gauge makes Empty Soul wipe the alliance.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "The Royal City of Rabanastre",
      url: "https://ffxiv.consolegameswiki.com/wiki/Royal_City_of_Rabanastre",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Royal City of Rabanastre (Normal)",
      url: "https://ffxiv.guide/sb/the-royal-city-of-rabanastre",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "Return to Ivalice",
      url: "https://cavendishquests.wordpress.com/instances/alliance-raids/return-to-ivalice/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
