import type { EncounterGuide } from "../types";

/**
 * Target identities come from the CFC 25 packet; current practitioner sources establish the
 * reaction-first priorities.
 */
export const THE_STONE_VIGIL_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-stone-vigil-hard-en-generated-1",
  dutyId: "cfc:25",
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
      id: "gorynich",
      order: 10,
      kind: "boss",
      name: "Gorynich",
      bossNameId: 2778,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Gorynich"],
            nameIds: [2778],
          },
        ],
      },
      cards: [
        {
          id: "gorynich-vigil-heirs",
          type: "lead",
          placement: "lead",
          mechanicName: "Vigil Heirs",
          command: "Kill adds away from Gorynich",
          see: "Vigil Heirs appear and run toward the healer",
          detail:
            "Their death attacks can grant Gorynich Haste and Damage Up if he is in range. Keep the boss separated and let a DPS take the adds away before finishing them.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "game-skinny"],
          },
        },
        {
          id: "gorynich-swinge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Swinge",
          command: "Move to Gorynich's flank or rear",
          see: "He moves to an edge and faces into the room",
          detail: "The following frontal cone is much wider than the adds' version.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "game-skinny"],
          },
        },
      ],
    },
    {
      id: "cuca-fera",
      order: 20,
      kind: "boss",
      name: "Cuca Fera",
      bossNameId: 2775,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Cuca Fera"],
            nameIds: [2775],
          },
        ],
      },
      cards: [
        {
          id: "cuca-fera-hard-stomp",
          type: "lead",
          placement: "lead",
          mechanicName: "Hard Stomp",
          command: "Stun Hard Stomp with Spindly Finger",
          see: "Cuca Fera begins a room-wide blast",
          detail:
            "Assign two cannon users to alternate the 30-second stun. If every allied NPC dies, the unstunnable version wipes the party.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "game-skinny"],
          },
        },
        {
          id: "cuca-fera-cannon-priority",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cannons and Diamondback",
          command: "Fire Iron Kiss at adds and the unshielded boss",
          see: "Cuca Fera glows red during Diamondback",
          detail:
            "Do not shoot the red shield: it reflects cannon fire. Cannons cannot hit nearby targets, so aim toward teammates to clear adds closing on them.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "game-skinny"],
          },
        },
      ],
    },
    {
      id: "giruveganaus",
      order: 30,
      kind: "boss",
      name: "Giruveganaus",
      bossNameId: 2774,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["giruveganaus", "Giruveganaus"],
            nameIds: [2774],
          },
        ],
      },
      cards: [
        {
          id: "giruveganaus-tells",
          type: "lead",
          placement: "lead",
          mechanicName: "Random attacks",
          command: "Stay at a flank and watch its body",
          see: "It lowers a shoulder, raises its tail, or raises a forepaw",
          detail:
            "Those tells precede the charge, rear cone, and frontal cone. Giruveganaus ignores enmity, and its hits apply Infirmity, so everyone must react.",
          cues: ["cleave", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "game-skinny"],
          },
        },
        {
          id: "giruveganaus-clone",
          type: "mechanic",
          placement: "support",
          mechanicName: "Clone",
          command: "Finish the damaged original, then kill its clone",
          see: "A second full-health Giruveganaus appears",
          detail: "The clone brings the same attacks; there is no simultaneous-kill requirement.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "game-skinny"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "The Stone Vigil (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Stone_Vigil_%28Hard%29",
      kind: "wiki",
      revision: "current page retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-skinny",
      title: "FFXIV: Stone Vigil (Hard) Dungeon Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-stone-vigil-hard-dungeon-guide/",
      kind: "article",
      author: "GabrielKross",
      revision: "2014-07-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 25 and BNpcName rows",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
