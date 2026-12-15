import type { EncounterGuide } from "../types";

/**
 * Identity is checked against the current game sheets; mechanics prioritize the dungeon's unusual
 * control and line-of-sight checks.
 */
export const THE_DUSK_VIGIL_GUIDE = {
  schemaVersion: 3,
  id: "the-dusk-vigil-en-generated-1",
  dutyId: "cfc:36",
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
      id: "towering-oliphant",
      order: 10,
      kind: "boss",
      name: "Towering Oliphant",
      bossNameId: 3405,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["towering oliphant", "Towering Oliphant"],
            nameIds: [3405],
          },
        ],
      },
      cards: [
        {
          id: "oliphant-rout-soak",
          type: "lead",
          placement: "lead",
          mechanicName: "Rout",
          command: "Stand between the Oliphant and the stunned player",
          see: "A stunned player is lined up by the short rectangular charge AoE",
          detail:
            "Rock of Ages and Wooly Inspiration can leave a player unable to act. Rout is a shareable line attack: one party member can intercept it to reduce the trapped player's damage.",
          cues: ["line-stack", "sequence"],
          castActionIds: [3674],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "reddit-rout", "action-data"],
          },
        },
      ],
    },
    {
      id: "ser-yuhelmeric",
      order: 20,
      kind: "boss",
      name: "Ser Yuhelmeric",
      bossNameId: 3406,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ser Yuhelmeric"],
            nameIds: [3406],
          },
        ],
      },
      cards: [
        {
          id: "yuhelmeric-add-aura",
          type: "lead",
          placement: "lead",
          mechanicName: "Brain Drain adds",
          command: "Keep Yuhelmeric off the adds · Kill them quickly",
          see: "Frozen knights or chirurgeons rise during the party-wide hit",
          detail:
            "The red knights leave a damage-up field and the blue chirurgeons leave a haste field. Yuhelmeric gains the corresponding stacking buff if he touches one, so move him clear while the party removes the adds.",
          cues: ["adds", "raidwide"],
          castActionIds: [3691],
          roleNotes: {
            tank: "Pull Yuhelmeric away from the add fields; do not drag him through them.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "action-data"],
          },
        },
      ],
    },
    {
      id: "opinicus",
      order: 30,
      kind: "boss",
      name: "Opinicus",
      bossNameId: 3409,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Opinicus"],
            nameIds: [3409],
          },
        ],
      },
      cards: [
        {
          id: "opinicus-whirling-gaol",
          type: "lead",
          placement: "lead",
          mechanicName: "Whirling Gaol",
          command: "Get behind a rubble pile before the pull",
          see: "Wind pushes in from the arena edge toward the center",
          detail:
            "Rubble blocks the pull. Reposition early: reaching the center leaves you fettered, launched, damaged, and with Wind Resistance Down.",
          cues: ["push"],
          castActionIds: [3695],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "action-data"],
          },
        },
        {
          id: "opinicus-winds-of-winter",
          type: "mechanic",
          placement: "support",
          mechanicName: "Winds of Winter",
          command: "Use rubble to block the wind blast",
          see: "Opinicus readies the room-wide wind attack",
          detail:
            "A rubble pile between you and Opinicus prevents the hit and its Wind Resistance Down stack. This blast destroys the existing rubble; use the new falling piles for the next check.",
          cues: ["raidwide"],
          castActionIds: [3696],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gameskinny", "action-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "action-data",
      title: "FFXIV Datamining: Content Finder, BNpcName, and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Dusk Vigil",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Dusk_Vigil",
      kind: "wiki",
      revision: "oldid 1490396",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gameskinny",
      title: "FFXIV Heavensward Dusk Vigil Dungeon Guide",
      url: "https://www.gameskinny.com/tips/ffxiv-heavensward-dusk-vigil-dungeon-guide/",
      kind: "article",
      author: "GabrielKross",
      revision: "2015-06-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "reddit-rout",
      title: "Little known Dusk Vigil mechanic: Protect your teammates when they're stunned",
      url: "https://www.reddit.com/r/ffxiv/comments/pv5olz/little_known_dusk_vigil_mechanic_protect_your/",
      kind: "community",
      author: "imveryfontofyou",
      revision: "2021-09-25",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
