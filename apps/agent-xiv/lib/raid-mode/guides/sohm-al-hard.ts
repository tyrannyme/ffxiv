import type { EncounterGuide } from "../types";

/**
 * Local game data verifies the duty and target identities; current practitioner references
 * corroborate the selected reaction cues.
 */
export const SOHM_AL_HARD_GUIDE = {
  schemaVersion: 3,
  id: "sohm-al-hard-en-generated-1",
  dutyId: "cfc:221",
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
      id: "the-leightonward",
      order: 10,
      kind: "boss",
      name: "The Leightonward",
      bossNameId: 5529,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Leightonward"],
            nameIds: [5529],
          },
        ],
      },
      cards: [
        {
          id: "leightonward-spore-sac",
          type: "lead",
          placement: "lead",
          mechanicName: "Spore Sac",
          command: "Dodge small sacs; run far from the large sac",
          see: "Small ground sacs appear, then a larger sac gains a proximity marker",
          detail:
            "Small sacs explode in their own large circles. The large sac is a proximity blast, so use the far side of the room while weaving around the smaller explosions.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game8"],
          },
        },
      ],
    },
    {
      id: "gowrow",
      order: 20,
      kind: "boss",
      name: "Gowrow",
      bossNameId: 5530,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Gowrow"],
            nameIds: [5530],
          },
        ],
      },
      cards: [
        {
          id: "gowrow-body-tells",
          type: "lead",
          placement: "lead",
          mechanicName: "Unmarked attacks",
          command: "Read the pose; leave the front, rear, or line",
          see: "Gowrow raises an arm or tail, stands upright, or takes a charging stance",
          detail:
            "There are no useful cast bars: left arm means a frontal claw, raised tail a rear attack, and the charge stance a line. After Volcanic Howl, his red glow upgrades these patterns; keep avoiding the shown side rather than absorbing a hit and Infirmity.",
          cues: ["cleave", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game8"],
          },
        },
      ],
    },
    {
      id: "lava-scorpion",
      order: 30,
      kind: "boss",
      name: "Lava Scorpion",
      bossNameId: 5531,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["lava scorpion"],
            nameIds: [5531],
          },
        ],
      },
      cards: [
        {
          id: "lava-scorpion-flying-press",
          type: "lead",
          placement: "lead",
          mechanicName: "Flying Press",
          command: "Arrowed: drop the jump puddle at the edge",
          see: "A red arrow marker appears over a player before the Scorpion leaps",
          detail:
            "Place each landing puddle tightly at the platform edge; they grow and the arena already loses its outer ring. Move to the boss after dropping one when that avoids crossing lava.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game8"],
          },
        },
        {
          id: "lava-scorpion-hiss-claws",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hiss",
          command: "Kill the Scorpion's Claw before the Tail",
          see: "Hiss summons Scorpion's Claw and Scorpion's Tail adds",
          detail:
            "The Claw casts Borehole and leaves another damaging lava puddle. Swap to it first; later Hiss calls can include two Claws.",
          cues: ["adds", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "game8"],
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
      id: "auto-duty",
      title: "AutoDuty: Sohm Al (Hard) route",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%28617%29%20Sohm%20Al%20%28Hard%29.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Sohm Al (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sohm_Al_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Sohm Al (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/Sohm_Al_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "Sohm Al (Hard) guide",
      url: "https://game8.jp/ff14/327596",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
