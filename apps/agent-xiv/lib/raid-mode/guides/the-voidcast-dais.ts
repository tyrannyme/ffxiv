import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Target identity is from BNpcName; mechanic advice is corroborated by
 * normal-mode guides. No objective index or arena orientation was verified for this single-boss
 * trial.
 */
export const THE_VOIDCAST_DAIS_GUIDE = {
  schemaVersion: 3,
  id: "the-voidcast-dais-en-generated-1",
  dutyId: "cfc:949",
  locale: "en",
  variant: "duty-finder",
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
          id: "gale-sphere-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Gale Sphere",
          command: "Remember clone order · Take each next edge gap",
          see: "Four shadows appear one by one at the arena edges",
          detail:
            "Each edge's spheres fire a line across the arena in its shadow's appearance order. Stand at the gap on the next edge, then rotate to the next gap after every line.",
          cues: ["lane", "sequence"],
          castBar: {
            abilityName: "Gale Sphere",
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "twinfinite"],
          },
        },
        {
          id: "dragons-descent-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dragon's Descent",
          command: "Use the knockback to land in the numbered towers",
          see: "A player gains a knockback marker and one- and three-spire towers appear",
          detail:
            "The marked player stands at the opposite edge, centered between the towers. Everyone else aims their knockback so the one-spire tower has one player and the three-spire tower has three.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "twinfinite"],
          },
        },
        {
          id: "void-stardust-path",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Stardust",
          command: "Stand beside first blast · Step into it after",
          see: "Corner circles appear with arrows showing their travel paths",
          detail:
            "Choose a corner where the arrow points away from you. After its first blast resolves, move into that cleared spot; the following blasts travel along the displayed path.",
          cues: ["sequence"],
          castBar: {
            abilityName: "Void Stardust",
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "twinfinite"],
          },
        },
        {
          id: "terrastorm-crescent-blade",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Terrastorm → Crescent Blade",
          command: "Avoid the orb corner · Then go behind Golbez",
          see: "A large orb travels to an arena corner, then Golbez faces a player",
          detail:
            "The orb's corner is unsafe. Once Crescent Blade begins, cross to Golbez's rear half to avoid his front cleave.",
          cues: ["cleave", "sequence"],
          castBar: {
            abilityName: "Terrastorm",
            followupAbilityNames: ["Crescent Blade"],
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "twinfinite"],
          },
        },
        {
          id: "void-meteor-tanks",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Void Meteor",
          command: "Tanks: mitigate and separate · Party: stay clear",
          see: "The two highest-enmity players receive the meteor tankbusters",
          detail:
            "The repeated meteor hits damage around each targeted tank. Keep the two targets apart from each other and the group until the final impact resolves.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use personal mitigation before the repeated hits start.",
            healer: "Plan healing and mitigation for both separated tanks.",
          },
          castBar: {
            abilityName: "Void Meteor",
            sourceIds: ["thonky", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "twinfinite"],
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
      id: "thonky",
      title: "The Voidcast Dais — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-voidcast-dais",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Voidcast Dais Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-voidcast-dais-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-05-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV The Voidcast Dais Trial (Normal) Guide",
      url: "https://twinfinite.net/guides/ffxiv-the-voidcast-dais-trial-normal-guide/",
      kind: "article",
      author: "Stephanie Watel",
      revision: "2023-07-06",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
