import type { EncounterGuide } from "../types";

/**
 * Covers the first Shadow of Mhach alliance raid. Identity and target names come from current
 * local game data; objective order and mechanic advice are corroborated by current practitioner
 * sources. The guide keeps only failure-prone reactions and intentionally avoids unverified cast
 * tracking.
 */
export const THE_VOID_ARK_GUIDE = {
  schemaVersion: 3,
  id: "the-void-ark-en-generated-1",
  dutyId: "cfc:120",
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
      id: "cetus",
      order: 20,
      kind: "boss",
      name: "Cetus",
      bossNameId: 4613,
      watch: {
        objectiveIndex: 1,
        enterWhen: [{ type: "target", names: ["Cetus"], nameIds: [4613] }],
      },
      cards: [
        {
          id: "cetus-hydrobomb",
          type: "lead",
          placement: "lead",
          mechanicName: "Hydrobomb",
          command: "If marked, kite Cetus's bombs away from everyone.",
          see: "A green crosshair marks a player as Cetus chases them",
          detail:
            "Keep moving and leave the circles at the arena edge. Their knockback and repeated hits can quickly kill clustered players.",
          cues: ["knockback", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv100", "lodestone-guide"],
          },
        },
      ],
    },
    {
      id: "forward-port-ventilator",
      order: 30,
      kind: "trash",
      name: "Forward Port Ventilator",
      watch: {
        objectiveIndex: 2,
        enterWhen: [{ type: "target", names: ["The Pagan's Knot", "Ark Morbol"] }],
      },
      cards: [
        {
          id: "forward-port-ventilator-poison",
          type: "lead",
          placement: "lead",
          mechanicName: "Ventilator buttons",
          command: "Clear the Knot, then use buttons only to purge poison.",
          see: "A Pagan's Knot survives long enough to poison the air",
          detail:
            "Each group covers its button. Do not stand on one during static: it kills the player standing there.",
          cues: ["poison", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "lodestone-guide"],
          },
        },
      ],
    },
    {
      id: "modification-cell",
      order: 40,
      kind: "boss",
      name: "Irminsul and Sawtooth",
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["Irminsul", "Sawtooth"] }],
      },
      cards: [
        {
          id: "modification-cell-shockwave-stomp",
          type: "lead",
          placement: "lead",
          mechanicName: "Shockwave Stomp",
          command: "Hide behind Irminsul before Sawtooth's stomp lands.",
          see: "Irminsul becomes shielded as Sawtooth charges an attack",
          detail:
            "Irminsul is the line-of-sight cover. Players exposed to the stomp take lethal damage.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv100", "lodestone-guide"],
          },
        },
      ],
    },
    {
      id: "cuchulainn",
      order: 60,
      kind: "boss",
      name: "Cuchulainn",
      bossNameId: 4626,
      watch: {
        objectiveIndex: 5,
        enterWhen: [{ type: "target", names: ["Cuchulainn"], nameIds: [4626] }],
      },
      cards: [
        {
          id: "cuchulainn-bile-below",
          type: "lead",
          placement: "lead",
          mechanicName: "Bile Below",
          command: "Climb onto a raised platform before the floor floods.",
          see: "Green bile spreads across the arena floor",
          detail:
            "The platforms are the safe ground for Bile Below. Stay near one so the otherwise lethal floorwide is recoverable.",
          cues: ["poison", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv100", "mmogah"],
          },
        },
        {
          id: "cuchulainn-black-lung",
          type: "mechanic",
          placement: "support",
          mechanicName: "Black Lung",
          command: "Touch a Black Phlegm orb; share one if needed.",
          see: "Eight red Black Phlegm orbs appear around the arena",
          detail:
            "Defusing an orb hurts nearby players, but unattended orbs explode, bind the alliance, and add vulnerability.",
          cues: ["raidwide", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv100", "mmogah"],
          },
        },
      ],
    },
    {
      id: "echidna",
      order: 70,
      kind: "boss",
      name: "Echidna",
      bossNameId: 4631,
      watch: {
        objectiveIndex: 6,
        enterWhen: [{ type: "target", names: ["Echidna"], nameIds: [4631] }],
      },
      cards: [
        {
          id: "echidna-split",
          type: "lead",
          placement: "lead",
          mechanicName: "Split Up",
          command: "Take each split target apart and kill all three.",
          see: "Echidna divides into Echidna, Sinister, and Dexter",
          detail:
            "Each alliance tank receives one target automatically. Keep the three apart: proximity tethers give them damage reduction and can stall the phase.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Take your automatically assigned target to a separate edge; provoking is unnecessary.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv100", "lodestone-guide"],
          },
        },
        {
          id: "echidna-petrifaction",
          type: "mechanic",
          placement: "support",
          mechanicName: "Petrifaction",
          command: "Turn away before the gaze resolves.",
          see: "Echidna begins Petrifaction",
          detail:
            "Looking at Echidna petrifies you and gives Vulnerability Up. The gaze can still occur during the split phase.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv100", "lodestone-guide"],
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
      title: "The Void Ark",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Void_Ark",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv100",
      title: "Final Fantasy XIV Raid Visual Guide: Void Ark",
      url: "https://www.ffxiv100.com/2015/11/16/final-fantasy-xiv-raid-visual-guide-void-ark/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Void Ark mini-guide",
      url: "https://na.finalfantasyxiv.com/lodestone/character/9622634/blog/2650921/",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mmogah",
      title: "Final Fantasy XIV Trial Strategy: The Void Ark",
      url: "https://www.mmogah.com/news/ffxiv/final-fantasy-xiv-trail-strategy-the-void-ark",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
