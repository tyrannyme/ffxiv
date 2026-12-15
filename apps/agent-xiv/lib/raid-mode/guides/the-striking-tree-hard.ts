import type { EncounterGuide } from "../types";

/**
 * Covers CFC 77. Orb and add priorities share Ramuh's single encounter surface because no reliable
 * live signal distinguishes them.
 */
export const THE_STRIKING_TREE_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-striking-tree-hard-en-generated-1",
  dutyId: "cfc:77",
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
      id: "ramuh",
      order: 10,
      kind: "boss",
      name: "Ramuh",
      watch: {
        enterWhen: [{ type: "target", names: ["Ramuh"] }],
      },
      cards: [
        {
          id: "grey-arbiters-burn",
          type: "lead",
          placement: "lead",
          mechanicName: "Grey Arbiters",
          command: "Swap to Grey Arbiters; kill all before Judgment Bolt.",
          see: "Three Grey Arbiters appear around the arena",
          detail:
            "This is the pull's wipe check. Their thin lightning lines are active while you burn them; if any is alive when Judgment Bolt resolves, the party dies. Heal and mitigate the heavy raidwide only after all three are down.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Keep Ramuh controlled while the party burns the Arbiters.",
            healer: "Plan recovery for Judgment Bolt after the last Arbiter dies.",
            melee: "Leave Ramuh immediately; each Arbiter is higher priority.",
            ranged: "Leave Ramuh immediately; each Arbiter is higher priority.",
            caster: "Leave Ramuh immediately; each Arbiter is higher priority.",
          },
          castBar: {
            abilityName: "Judgment Bolt",
            sourceIds: ["eorzean-tavern", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "ffxivinfo", "eorzean-tavern", "thonky"],
          },
        },
        {
          id: "rolling-thunder-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Rolling Thunder",
          command: "Stop attacking; one tethered player takes three orbs.",
          see: "A lightning tether links two players",
          detail:
            "Actions hurt both linked players. One of them collects exactly three Lightning Orbs to gain Surge Protection and break the tether. Leave at least three orbs available instead of consuming them casually.",
          cues: ["sequence"],
          roleNotes: {
            tank: "If tethered, handle the three orbs without turning Ramuh through the party.",
            healer:
              "Expect tether damage until Surge Protection breaks it; heal after the orb runner is safe.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "ffxivinfo", "eorzean-tavern", "thonky"],
          },
        },
        {
          id: "chaotic-strike-rescue",
          type: "mechanic",
          placement: "support",
          mechanicName: "Chaotic Strike",
          command: "Put your Thunderstorm circle on the Terror player.",
          see: "A player is immobilized with Terror as a player gets a lightning circle",
          detail:
            "Terror cannot be removed by healing and leaves that player unable to act. The player with the Thunderstorm circle should deliberately overlap them to break it; check the party list if the affected player is hard to spot.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "ffxivinfo", "eorzean-tavern", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Striking Tree (Hard)",
      url: "https://ffxiv.gamerescape.com/wiki/The_Striking_Tree_%28Hard%29",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Ramuh (Hard) Trial",
      url: "https://www.ffxivinfo.com/trials/ramuh-hard",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Striking Tree (Hard) Trial Guide – Ramuh Mechanics",
      url: "https://eorzeantavern.com/the-striking-tree-hard/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Striking Tree (Hard) - Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-striking-tree-hard",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "shock-strike",
      title: "Shock Strike",
      url: "https://ffxiv.consolegameswiki.com/wiki/Shock_Strike",
      kind: "wiki",
      revision: "oldid 1501734",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
