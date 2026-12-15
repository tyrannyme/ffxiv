import type { EncounterGuide } from "../types";

/**
 * The Aetherial Tear is a distinct tracked phase because its party priorities and failure
 * condition differ materially from Nabriales.
 */
export const THE_CHRYSALIS_GUIDE = {
  schemaVersion: 3,
  id: "the-chrysalis-en-generated-1",
  dutyId: "cfc:84",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "nabriales",
      order: 10,
      kind: "boss",
      name: "Nabriales",
      bossNameId: 3287,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Nabriales"],
            nameIds: [3287],
          },
        ],
        phases: [
          {
            id: "nabriales",
            order: 1,
            name: "Nabriales",
            enterWhen: [
              {
                type: "target",
                names: ["Nabriales"],
                nameIds: [3287],
              },
            ],
          },
          {
            id: "aetherial-tear",
            order: 2,
            name: "Aetherial Tear",
            enterWhen: [
              {
                type: "target",
                names: ["aetherial tear"],
                nameIds: [3293],
              },
            ],
          },
        ],
      },
      cards: [
        {
          id: "aetherial-tear-burn",
          type: "lead",
          placement: "lead",
          mechanicName: "Aetherial Tear",
          command: "Save Limit Break; burn the first Aetherial Tear.",
          see: "The party enters the red meteor room and a Tear forms at the first impact",
          detail:
            "This is the encounter's hard DPS check: a giant central meteor ends the pull if the Tear survives. DPS stay on the Tear and spend the saved DPS Limit Break; do not chase the smaller meteor circles.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            melee: "Use the saved melee Limit Break on the Tear when it appears.",
            ranged: "Stay on the Tear; do not leave it to soak meteors.",
            caster: "Stay on the Tear; do not leave it to soak meteors.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "square-enix-forum"],
          },
        },
        {
          id: "meteor-tank-soaks",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor interception",
          command: "Tanks: soak each small meteor alone; keep moving.",
          see: "Small meteor landing circles keep appearing around the meteor room",
          detail:
            "An unsoaked meteor deals heavy party-wide damage, but non-tanks can die soaking one. One tank per circle is enough; use mitigation and move to the next open landing circle while the party kills the Tear.",
          cues: ["proximity", "sequence"],
          roleNotes: {
            tank: "Use mitigation and Sprint after the first meteor; rotate to the next empty circle.",
            healer: "Prioritize the moving meteor tanks while contributing damage to the Tear.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "square-enix-forum"],
          },
        },
        {
          id: "portal-buff-extension",
          type: "mechanic",
          placement: "support",
          mechanicName: "Portal pull",
          command: "Use damage and defensive buffs before the pull completes.",
          see: "The floor turns red and the party is pulled into the meteor room",
          detail:
            "Buff and debuff durations active before the pull are greatly extended inside. Use burst buffs before entering; tanks also enter with mitigation and Sprint, and healers can pre-apply regens to tanks.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "square-enix-forum"],
          },
        },
        {
          id: "dark-iv-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dark IV orbs",
          command: "Absorb incoming orbs; alternate their colors.",
          see: "Nabriales channels in the center as red and black orbs approach",
          detail:
            "Do not let an orb reach Nabriales. Red and black orbs apply different vulnerability debuffs, so alternate colors rather than repeatedly taking one color; kill the Shadow Sprites while covering missed orbs.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Chrysalis",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/2fac3746c16/",
      kind: "official",
      author: "Square Enix",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "ffxiv-datamining: Content Finder and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Chrysalis",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Chrysalis",
      kind: "wiki",
      revision: "oldid 1439250",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV: The Chrysalis Trial Fight Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-the-chrysalis-trial-fight-guide/",
      kind: "article",
      author: "GabrielKross",
      revision: "2015-01-23",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "square-enix-forum",
      title: "The Chrysalis Help",
      url: "https://forum.square-enix.com/ffxiv/threads/241181-The-Chrysalis-Help",
      kind: "community",
      author: "FFXIV Official Forums community",
      revision: "2015-06-23",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
