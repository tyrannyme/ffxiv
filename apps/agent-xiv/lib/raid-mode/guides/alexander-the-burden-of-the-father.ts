import type { EncounterGuide } from "../types";

/**
 * Covers the level 60 normal raid. The Manipulator's legs and core are one encounter surface; the
 * target-ID watch is deliberately limited to the verified BNpcName identity rather than inferred
 * leg IDs.
 */
export const ALEXANDER_THE_BURDEN_OF_THE_FATHER_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-burden-of-the-father-en-generated-1",
  dutyId: "cfc:115",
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
      id: "the-manipulator",
      order: 10,
      kind: "boss",
      name: "The Manipulator",
      bossNameId: 3772,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["The Manipulator", "the Manipulator"],
            nameIds: [3772],
          },
        ],
      },
      cards: [
        {
          id: "one-leg-at-a-time",
          type: "lead",
          placement: "lead",
          mechanicName: "Leg phases",
          command: "Focus one leg; save burst for the exposed core.",
          see: "Two targetable legs are active while the core is invulnerable",
          detail:
            "Do not split damage between legs: the remaining leg fully heals when one dies. After each leg, immediately burn the briefly targetable core.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivguild", "game-revolution"],
          },
        },
        {
          id: "intercept-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Homing orbs",
          command: "Intercept incoming orbs; spread their damage.",
          see: "A player gains a blue overhead orb and edge orbs travel toward them",
          detail:
            "Run into an orb to detonate it before it reaches the marked player. The blast splashes nearby players, so share the pickups instead of letting one player take every hit.",
          cues: ["sequence", "spread"],
          roleNotes: {
            tank: "Use mitigation while taking extra orb hits, especially if the active tank is low.",
            healer: "Prepare for repeated splash damage as the party intercepts orbs.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivguild", "game-revolution"],
          },
        },
        {
          id: "jagd-dolls-priority",
          type: "mechanic",
          placement: "support",
          mechanicName: "Jagd Dolls",
          command: "Kill your Jagd Doll first; keep dolls separated.",
          see: "Three Jagd Dolls appear at the arena edge",
          detail:
            "Their nearby damage applies stacking Luminous Aetheroplasm; four stacks are fatal. Assign and separate the dolls so no player is caught by more than one.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game-revolution"],
          },
        },
        {
          id: "quarantine-add",
          type: "mechanic",
          placement: "support",
          mechanicName: "Quarantine",
          command: "Kill the add fast. Do not die in quarantine.",
          see: "The off-tank and a DPS are pulled through a pipe into a side room",
          detail:
            "The isolated pair must defeat its add to return. A death in the side room cannot be raised, so enter topped up and use personal mitigation.",
          cues: ["adds"],
          roleNotes: {
            tank: "Be ready to take the isolated add and use cooldowns without outside healing.",
            healer:
              "Top the selected players before they are pulled away; they have no healer with them.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivguild", "game-revolution"],
          },
        },
        {
          id: "judgement-nisi-separate-healers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Judgement Nisi",
          command: "Keep the red and blue healers apart.",
          see: "Each healer receives a red or blue hammer-shaped debuff",
          detail:
            "The two healers exchanging stacks by touching is fatal. Give each healer a separate side of the arena and leave them room during the final phase.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivguild", "lodestone-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cfc-packet",
      title: "Raid Mode authoring packet: CFC 115",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/ContentFinderCondition.csv",
      kind: "game-data",
      revision: "generated-duty-catalog:fc5ba26c83790e65739c4c6ec5dbec5dc1e50d88",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bnpc-name",
      title: "BNpcName.csv",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Alexander - The Burden of the Father",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Burden_of_the_Father",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivguild",
      title: "FFXIV Alexander (Normal): quick strategy guide",
      url: "https://ffxivguild.com/ffxiv-alexander-normal-quick-strategy-guide/",
      kind: "article",
      author: "FFXIV Guild",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-revolution",
      title: "Alexander: Gordias (Normal) Quick Boss Strategy Guide",
      url: "https://www.gamerevolution.com/guides/68420-final-fantasy-xiv-heavensward-alexander-gordias-normal-quick-boss-strategy-guide",
      kind: "article",
      author: "Jonathan Leack",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Condensed Raid Guides V: Mhach + Alexander",
      url: "https://eu.finalfantasyxiv.com/lodestone/character/1039312/blog/3939753",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
