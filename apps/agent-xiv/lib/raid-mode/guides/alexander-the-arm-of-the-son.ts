import type { EncounterGuide } from "../types";

/** Covers A7N / the Arm of the Son (normal mode). */
export const ALEXANDER_THE_ARM_OF_THE_SON_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-arm-of-the-son-en-generated-1",
  dutyId: "cfc:138",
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
      id: "quickthinx-allthoughts",
      order: 10,
      kind: "boss",
      name: "Quickthinx Allthoughts",
      bossNameId: 3376,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Quickthinx Allthoughts"],
            nameIds: [3376],
          },
        ],
      },
      cards: [
        {
          id: "quickthinx-cage-rules",
          type: "lead",
          placement: "lead",
          mechanicName: "Cage rules",
          command: "Red: stop · Purple: kill Alarum · White: avoid wall · Green: hold vent",
          see: "Zoomdoom carries you into a colored cage",
          detail:
            "Red: do not move or use actions while allies break Padlock. Purple: kill Alarum before Throttle expires. White: keep Gobwalker between you and a wall so its knockback cannot freeze you. Green: stand in the gas; leaving it poisons the party.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamer-escape", "ravens-reminders"],
          },
        },
        {
          id: "quickthinx-cage-adds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Panzer-Doll and Sturm-Doll",
          command: "Kill both dolls before they self-destruct.",
          see: "Panzer-Doll and Sturm-Doll spawn during cages",
          detail:
            "Their self-destruction is heavy raidwide damage. Stop Sturm-Doll's Kugelblitz when possible to reduce the incoming damage while the group handles the cage.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "eorzean-tavern"],
          },
        },
        {
          id: "quickthinx-true-heart",
          type: "mechanic",
          placement: "support",
          mechanicName: "True Heart",
          command: "Kill True Heart before it reaches Quickthinx.",
          see: "Shanoa releases a floating True Heart toward the boss",
          detail:
            "A heart that reaches Quickthinx gives him a large heal and stacking damage increase. Tanks keep the boss away from it while everyone burns the heart.",
          cues: ["adds"],
          roleNotes: {
            tank: "Keep Quickthinx away from the incoming True Heart.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "gamer-escape", "ravens-reminders"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "Alexander - The Arm of the Son",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Arm_of_the_Son",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Alexander - The Arm of the Son",
      url: "https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Arm_of_the_Son",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens-reminders",
      title: "Alexander – The Arm of the Son (A7)",
      url: "https://ravensreminders.com/tldrguide/alexander-the-arm-of-the-son/",
      kind: "article",
      author: "Raven's Reminders",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "A7N - Quickthinx Allthoughts Guide",
      url: "https://eorzeantavern.com/a7n-quickthinx-allthoughts/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
