import type { EncounterGuide } from "../types";

/**
 * The CFC and BNpcName identities come from current game data; current practitioner sources
 * establish the reaction priorities. No cast bars, action IDs, objective indices, or arena
 * diagrams are published until they can be verified as useful live cues.
 */
export const THE_STIGMA_DREAMSCAPE_GUIDE = {
  schemaVersion: 3,
  id: "the-stigma-dreamscape-en-generated-1",
  dutyId: "cfc:784",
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
      id: "proto-omega",
      order: 10,
      kind: "boss",
      name: "Proto-Omega",
      bossNameId: 10401,
      watch: {
        enterWhen: [{ type: "target", names: ["Proto-Omega"], nameIds: [10401] }],
      },
      cards: [
        {
          id: "proto-omega-cannon-arrows",
          type: "lead",
          placement: "lead",
          mechanicName: "Directional Cannons",
          command: "Move to the side the arrows do not cover.",
          see: "Arrows flare from one side, the front, or the rear of Proto-Omega",
          detail:
            "Side Cannons, Forward Interceptors, and Rear Interceptors hit the indicated portion of the arena. Read the arrows again for every cast rather than following the boss's facing alone.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "arch-lambda",
      order: 20,
      kind: "boss",
      name: "Arch-Lambda",
      bossNameId: 10403,
      watch: {
        enterWhen: [{ type: "target", names: ["Arch-Lambda"], nameIds: [10403] }],
      },
      cards: [
        {
          id: "arch-lambda-assault-cannon",
          type: "lead",
          placement: "lead",
          mechanicName: "Auto-mobile Assault Cannon",
          command: "Stand outside the dash route, then move behind the boss.",
          see: "Arch-Lambda marks four wall-to-wall charge paths",
          detail:
            "Stay in a lane the marked dashes will not cross. After the fourth dash, it fires Wave Cannon from its final wall position; its rear is safe.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "stigma-4",
      order: 30,
      kind: "boss",
      name: "Stigma-4",
      bossNameId: 10404,
      watch: {
        enterWhen: [{ type: "target", names: ["Stigma-4"], nameIds: [10404] }],
      },
      cards: [
        {
          id: "stigma-4-mindhack",
          type: "lead",
          placement: "lead",
          mechanicName: "Mindhack",
          command: "Face so your forced march carries you into safety.",
          see: "A direction debuff appears as Stigma-4 transforms",
          detail:
            "The spiral form is a point-blank hit, so face away from the boss; the ring form is a donut, so face toward it. Your debuff's forward, back, left, or right instruction is relative to your facing when it resolves.",
          cues: ["sequence", "donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern", "pocket-guide"],
          },
        },
        {
          id: "stigma-4-rocket-punch-gap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Proto-Rocket Punch",
          command: "Find a gap between rockets before they charge.",
          see: "Proto-Rocket Punch adds line the arena edge",
          detail:
            "The rockets cross the arena together. Commit to an open lane early instead of trying to outrun a rocket after it starts moving.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Stigma Dreamscape",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Stigma_Dreamscape",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Stigma Dreamscape Dungeon Guide",
      url: "https://eorzeantavern.com/the-stigma-dreamscape/",
      kind: "article",
      author: "Eorzean Tavern",
      revision: "published 2026-03; retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Stigma Dreamscape (Normal)",
      url: "https://ffxivguide.akurosia.org/ew/the-stigma-dreamscape.html",
      kind: "game-data",
      revision: "last updated 2025-06-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-game-data",
      title: "FFXIV data sheets: CFC 784 and BNpcName rows",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "auto-duty",
      title: "AutoDuty territory 986 route",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28986%29%20The%20Stigma%20Dreamscape.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
