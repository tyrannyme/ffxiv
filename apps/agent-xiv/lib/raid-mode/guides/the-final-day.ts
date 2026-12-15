import type { EncounterGuide } from "../types";

/** Covers the normal mode. Excludes The Minstrel's Ballad: Endsinger's Aria. */
export const THE_FINAL_DAY_GUIDE = {
  schemaVersion: 3,
  id: "the-final-day-en-generated-1",
  dutyId: "cfc:796",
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
      id: "the-endsinger",
      order: 10,
      kind: "boss",
      name: "The Endsinger",
      bossNameId: 10448,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Endsinger"],
            nameIds: [10448],
          },
        ],
        phases: [
          {
            id: "despair",
            order: 1,
            name: "Despair",
            enterWhen: [
              {
                type: "target",
                names: ["the Endsinger"],
                nameIds: [10448],
              },
            ],
          },
          {
            id: "kakodaimon",
            order: 2,
            name: "Kakodaimon",
            enterWhen: [
              {
                type: "target",
                names: ["kakodaimon"],
                nameIds: [10447],
              },
            ],
          },
          {
            id: "telos",
            order: 3,
            name: "Telos",
            enterWhen: [{ type: "cast", actionIds: [26206] }],
          },
        ],
      },
      cards: [
        {
          id: "elegeia-planets",
          type: "lead",
          placement: "lead",
          mechanicName: "Elegeia",
          command: "Stay opposite the slower planet.",
          see: "Two planets circle the arena after the raidwide",
          detail:
            "The planets collide at the slow planet's location and leave a huge blast there. The arena edge is lethal, so move early rather than reacting to the final marker.",
          cues: ["proximity", "raidwide"],
          castActionIds: [26156],
          castBar: {
            abilityName: "Elegeia",
            alternateAbilityNames: ["Elegeia Unforgotten"],
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
        },
        {
          id: "galaxias-knockback",
          type: "mechanic",
          placement: "support",
          mechanicName: "Galaxias",
          command: "Get to center before the knockback.",
          see: "A meteor lands in the arena center",
          detail:
            "The push comes from the center and can throw you off. Arm's Length or Surecast also works.",
          cues: ["knockback"],
          castActionIds: [27753],
          castBar: {
            abilityName: "Galaxias",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
        },
        {
          id: "elenchos-face-read",
          type: "mechanic",
          placement: "support",
          mechanicName: "Elenchos",
          command: "Purple mouth: sides. Purple tears: center.",
          see: "The Endsinger's mouth glows or purple tears run from her eyes",
          detail: "A glowing mouth fires the middle lane; tears fire the two outer lanes.",
          cues: ["lane"],
          castActionIds: [26174],
          castBar: {
            abilityName: "Elenchos",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
        },
        {
          id: "meteor-radiant-tethers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor Radiant",
          command: "Run to the end opposite each tether.",
          see: "Planets tether to marked impact points during Kakodaimon",
          detail:
            "Each rainbow tether marks where its planet will land. Keep moving to the opposite end as the sequence repeats.",
          cues: ["sequence", "proximity"],
          castActionIds: [26198],
          castBar: {
            abilityName: "Meteor Radiant",
            sourceIds: ["thonky", "gamerguides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "gamerguides"],
          },
        },
        {
          id: "ultimate-fate-tank-lb",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ultimate Fate",
          command: "Tank LB3 at five seconds remaining.",
          see: "Kakodaimon dies and the Oblivion countdown begins",
          detail:
            "This is a required party shield. Tanks wait until about five seconds because Tank LB3 lasts only eight seconds; everyone else mitigates and healers top and shield the party.",
          cues: ["raidwide"],
          roleNotes: {
            tank: "Use Limit Break 3 around five seconds remaining.",
            healer: "Top and shield the party before the countdown ends.",
          },
          castActionIds: [27481],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
        },
        {
          id: "ekstasis-cardinals",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ekstasis",
          command: "Take an outer cardinal safe spot.",
          see: "Five puddles become heads and their dark pools expand",
          detail: "The growing pools leave only small cardinal spaces at the edge.",
          cues: ["sequence"],
          castActionIds: [26181],
          castBar: {
            abilityName: "Ekstasis",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "gamerguides"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Final Day",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Final_Day",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Final Day — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-final-day",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerguides",
      title: "The Endsinger Trial — The Final Day",
      url: "https://www.gamerguides.com/final-fantasy-xiv-endwalker/guide/trials/story/the-endsinger-trial-the-final-day",
      kind: "article",
      author: "Matt Chard",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV client sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
