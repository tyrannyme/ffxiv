import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. CFC and target identity are locally verified; encounter advice
 * is corroborated by current practitioner references and BossMod's encounter implementation. No
 * objective index or arena diagram is published because live objective behavior and orientation
 * were not verified.
 */
export const THE_VOIDCAST_DAIS_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-voidcast-dais-extreme-en-generated-1",
  dutyId: "cfc:950",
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
      id: "golbez",
      order: 10,
      kind: "boss",
      name: "Golbez",
      bossNameId: 12365,
      watch: {
        enterWhen: [{ type: "target", names: ["Golbez"], nameIds: [12365] }],
      },
      cards: [
        {
          id: "azdajas-shadow-memory",
          type: "lead",
          placement: "lead",
          mechanicName: "Azdaja's Shadow → Phases of the Shadow",
          command: "Read the dragon · Remember it for Shadow",
          see: "Azdaja circles Golbez during Azdaja's Shadow",
          detail:
            "Wide rings mean donut then spreads: move in, then spread. A small ring and orbs mean point-blank then healer stacks: move out, then stack. The same result resolves after the next Phases of the Shadow.",
          cues: ["donut", "sequence"],
          castBar: {
            abilityName: "Azdaja's Shadow",
            followupAbilityNames: ["Phases of the Shadow"],
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "community-wiki", "bossmod"],
          },
        },
        {
          id: "gale-sphere-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gale Sphere",
          command: "Remember shadow order · Take each open line",
          see: "Edge shadows appear one at a time before the line AoEs",
          detail:
            "Each shadow's edge fires across the arena in appearance order. Move to the row or column without the next spheres, then repeat; Arctic Assault can constrain the second dodge.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Gale Sphere",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "community-wiki", "bossmod"],
          },
        },
        {
          id: "flames-of-eventide-swap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Flames of Eventide",
          command: "Tanks: swap after two cleaves · Clear the line",
          see: "Three heavy line cleaves follow Azdaja's Shadow",
          detail:
            "The first tank mitigates two hits; the other provokes for the third. Each hit adds Flames of Eventide, and three stacks kill even through invulnerability.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Stand aside for the swap so the third line misses the party.",
            healer: "Plan mitigation and recovery for all three hits.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "community-wiki", "bossmod"],
          },
        },
        {
          id: "void-stardust-follow",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Stardust",
          command: "Stand beside first blast · Step into it after",
          see: "Stardust circles begin moving around the arena edge",
          detail:
            "Choose a spot outside the first circle and out of its travel path. Once it detonates, move into that cleared location before the following blasts arrive.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Void Stardust",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "community-wiki", "bossmod"],
          },
        },
        {
          id: "void-meteor-tanks",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Void Meteor",
          command: "Tanks: mitigate and separate · Party: stay clear",
          see: "Void Meteor begins on both tanks",
          detail:
            "Both tanks take repeated AoE hits, ending in a stronger impact. Keep each target away from the other tank and the party until every hit finishes.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use personal mitigation before the repeated hits start.",
            healer: "Cover both separated tanks through the final hit.",
          },
          castBar: {
            abilityName: "Void Meteor",
            sourceIds: ["icy-veins", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "community-wiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Ex6Golbez encounter module",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Extreme/Ex6Golbez",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Voidcast Dais Extreme Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-voidcast-dais-extreme-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-05-25",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "community-wiki",
      title: "The Voidcast Dais (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Voidcast_Dais_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "official",
      title: "Eorzea Database: The Voidcast Dais (Extreme)",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/ea1daa24090/",
      kind: "official",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
