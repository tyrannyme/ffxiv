import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Identity is from local game data; the cards prioritize the small set of
 * visible mechanics that can kill or trap a Duty Finder party.
 */
export const ALEXANDER_THE_BREATH_OF_THE_CREATOR_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-breath-of-the-creator-en-generated-1",
  dutyId: "cfc:187",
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
      id: "lamebrix-strikebocks",
      order: 10,
      kind: "boss",
      name: "Lamebrix Strikebocks",
      bossNameId: 5180,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lamebrix Strikebocks"],
            nameIds: [5180],
          },
        ],
      },
      cards: [
        {
          id: "lamebrix-button-traps",
          type: "lead",
          placement: "lead",
          mechanicName: "Button traps",
          command: "North: center · Middle: between buttons · South: leave tiles",
          see: "Lamebrix jumps onto one of the three central buttons",
          detail:
            "The north button fires along the outside, the middle drops balls onto the buttons, and the south button raises binding spikes. Avoid the electrified east and west tiles throughout.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-guide", "cavendish"],
          },
        },
        {
          id: "lamebrix-single-charge",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Single Charge",
          command: "Green ring: get in · Red arrow: get out",
          see: "A green ring or red arrow appears above Lamebrix",
          detail:
            "The green tell is a large donut, while the red tell is a point-blank circle. Move promptly; the arena's electric edges leave little recovery room.",
          cues: ["donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "lodestone-guide", "cavendish"],
          },
        },
        {
          id: "lamebrix-prey",
          type: "mechanic",
          placement: "support",
          mechanicName: "Prey tether",
          command: "Tethered: run from Lamebrix · Everyone else clear the line",
          see: "A spiky Prey tether marks one player",
          detail:
            "The follow-up is a damaging line with proximity damage. The marked player takes it away from the boss and party; nobody intercepts it.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "cavendish"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Alexander - The Breath of the Creator",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Breath_of_the_Creator",
      kind: "wiki",
      revision: "oldid 1335433",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Condensed Raid Guides V: Mhach + Alexander",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/3939753/",
      kind: "community",
      author: "Tiercel Noire",
      revision: "3939753",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cavendish",
      title: "Alexander – Normal",
      url: "https://cavendishquests.wordpress.com/instances/raids/alexander-normal/",
      kind: "community",
      author: "Cavendish Quests",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining game sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
