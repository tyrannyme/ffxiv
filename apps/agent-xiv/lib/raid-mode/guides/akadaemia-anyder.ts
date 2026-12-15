import type { EncounterGuide } from "../types";

/**
 * Local game sheets verify duty and target identities; current practitioner guides corroborate the
 * player-facing responses.
 */
export const AKADAEMIA_ANYDER_GUIDE = {
  schemaVersion: 3,
  id: "akadaemia-anyder-en-generated-1",
  dutyId: "cfc:661",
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
      id: "cladoselache-and-doliodus",
      order: 10,
      kind: "boss",
      name: "Cladoselache and Doliodus",
      bossNameId: 8235,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Cladoselache", "Doliodus"],
            nameIds: [8235, 8236],
          },
        ],
      },
      cards: [
        {
          id: "cladoselache-aquatic-lance",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aquatic Lance",
          command: "Drop the puddle at the edge.",
          see: "A large circular marker targets a player",
          detail:
            "The hit leaves a persistent damaging puddle. Keep the middle usable for the swap attacks.",
          cues: ["spread", "poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern"],
          },
        },
        {
          id: "cladoselache-swap-attack",
          type: "lead",
          placement: "lead",
          mechanicName: "Boss swap",
          command: "Move to the side of the returning boss.",
          see: "A warning announces a boss gathering strength outside the arena",
          detail:
            "Cladoselache returns with a point-blank circle; Doliodus returns with a large cone. The arena sides avoid either attack.",
          cues: ["sequence", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "morbol-marquis",
      order: 20,
      kind: "boss",
      name: "Morbol Marquis",
      bossNameId: 8272,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Morbol Marquis"],
            nameIds: [8272],
          },
        ],
      },
      cards: [
        {
          id: "morbol-extensible-tendrils",
          type: "lead",
          placement: "lead",
          mechanicName: "Extensible Tendrils → Putrid Breath",
          command: "Rotate with the line attacks; avoid its final front.",
          see: "Morbol raises its tentacles and begins turning",
          detail:
            "The outward lines repeat as the boss rotates, then it breathes a poisoned cone in its final facing direction.",
          cues: ["sequence", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern"],
          },
        },
        {
          id: "morbol-blossom",
          type: "mechanic",
          placement: "support",
          mechanicName: "Blossom",
          command: "Stand in the flower sections without puddles.",
          see: "One pair of colored flower sections becomes purple puddles",
          detail:
            "The safe pair changes on the next Blossom. The puddles inflict Heavy and Vulnerability Up.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "eorzean-tavern"],
          },
        },
      ],
    },
    {
      id: "quetzalcoatl",
      order: 30,
      kind: "boss",
      name: "Quetzalcoatl",
      bossNameId: 8273,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Quetzalcoatl"],
            nameIds: [8273],
          },
        ],
      },
      cards: [
        {
          id: "quetzalcoatl-electrical-orbs",
          type: "lead",
          placement: "lead",
          mechanicName: "Electrical Orbs",
          command: "Collect safe orbs before they reach the boss.",
          see: "Thunderstorm resolves and electrical orbs remain on the ground",
          detail:
            "An orb gives its collector Damage Up. Uncollected orbs tether to Quetzalcoatl and grant it stacking Damage Up instead.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivdev/EXDSchema",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Console Games Wiki: Akadaemia Anyder",
      url: "https://ffxiv.consolegameswiki.com/wiki/Akadaemia_Anyder",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Gamer Escape: Akadaemia Anyder (Duty)",
      url: "https://ffxiv.gamerescape.com/wiki/Akadaemia_Anyder_(Duty)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Eorzean Tavern: Akadaemia Anyder Dungeon Guide",
      url: "https://eorzeantavern.com/akadaemia-anyder/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
