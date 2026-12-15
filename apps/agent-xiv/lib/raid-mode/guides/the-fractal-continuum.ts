import type { EncounterGuide } from "../types";

/**
 * Stable IDs come from the CFC 35 packet; practitioner sources establish the deliberately sparse
 * reaction priorities.
 */
export const THE_FRACTAL_CONTINUUM_GUIDE = {
  schemaVersion: 3,
  id: "the-fractal-continuum-en-generated-1",
  dutyId: "cfc:35",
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
      id: "phantom-ray",
      order: 10,
      kind: "boss",
      name: "Phantom Ray",
      bossNameId: 3428,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["phantom ray", "Phantom Ray"],
            nameIds: [3428],
          },
        ],
      },
      cards: [
        {
          id: "phantom-ray-double-sever",
          type: "lead",
          placement: "lead",
          mechanicName: "Double Sever",
          command: "Move into the safe pair of quadrants",
          see: "Opposite cone attacks fan out, then rotate 90 degrees",
          detail:
            "The first pair strikes front and back or left and right; the second pair covers the other axis. Later casts add circular ground markers, so keep moving through the open quadrants.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-pocket-guide"],
          },
        },
      ],
    },
    {
      id: "minotaur",
      order: 20,
      kind: "boss",
      name: "Minotaur",
      bossNameId: 3429,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["minotaur", "Minotaur"],
            nameIds: [3429],
          },
        ],
      },
      cards: [
        {
          id: "minotaur-1111-tonze-swipe",
          type: "lead",
          placement: "lead",
          mechanicName: "1111-tonze Swipe",
          command: "Use an incubator; kill the spawned add",
          see: "Minotaur starts casting 1111-tonze Swipe in the arena center",
          detail:
            "Interact with a Biomass Incubator during the cast to summon a Continuum Conservator and stop the wipe. Kill it immediately before Minotaur can consume it for a damage buff.",
          cues: ["adds", "raidwide"],
          castBar: {
            abilityName: "1111-tonze Swipe",
            sourceIds: ["ffxiv-pocket-guide", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-pocket-guide"],
          },
        },
        {
          id: "minotaur-disorienting-groan",
          type: "mechanic",
          placement: "support",
          mechanicName: "Disorienting Groan into 10-tonze Slash",
          command: "After the rushes, get behind Minotaur",
          see: "He finishes charging between party members and turns to face a direction",
          detail:
            "Disorienting Groan is followed by charges at players, then an untelegraphed long frontal line. Do not stand in front when he stops.",
          cues: ["sequence", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-pocket-guide", "cavendish-quests"],
          },
        },
      ],
    },
    {
      id: "the-curator",
      order: 30,
      kind: "boss",
      name: "the Curator",
      bossNameId: 3434,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Curator", "The Curator"],
            nameIds: [3434],
          },
        ],
      },
      cards: [
        {
          id: "the-curator-clockwork-alarum",
          type: "lead",
          placement: "lead",
          mechanicName: "Clockwork Alarum",
          command: "Kill Clockwork Alarums immediately",
          see: "Small adds spawn at the arena edge and enter a floor square",
          detail:
            "Each add makes its square harmful and slowly spreads that hazard forward. Swap to the add before the safe floor disappears.",
          cues: ["adds", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-pocket-guide", "cavendish-quests"],
          },
        },
        {
          id: "the-curator-educator",
          type: "mechanic",
          placement: "support",
          mechanicName: "The Educator",
          command: "Step off every lit floor tile",
          see: "A pattern of floor squares lights up before it detonates",
          detail:
            "The lit pattern is the safe-spot puzzle: standing on a marked square when it explodes deals heavy damage.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-pocket-guide", "cavendish-quests"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Fractal Continuum",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Fractal_Continuum",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-pocket-guide",
      title: "The Fractal Continuum (Normal)",
      url: "https://ffxiv.guide/hw/the-fractal-continuum",
      kind: "community",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Fractal Continuum",
      url: "https://ffxiv.gamerescape.com/wiki/The_Fractal_Continuum",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish-quests",
      title: "Heavensward Endgame Dungeons",
      url: "https://cavendishquests.wordpress.com/instances/dungeons/heavensward-endgame-dungeons/",
      kind: "community",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 35 and BNpcName rows",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
