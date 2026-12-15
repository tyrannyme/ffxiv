import type { EncounterGuide } from "../types";

/** Covers CFC 715; its packet has no CFC-scoped BNpcName. */
export const EDENS_VERSE_FULMINATION_GUIDE = {
  schemaVersion: 3,
  id: "edens-verse-fulmination-en-generated-1",
  dutyId: "cfc:715",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: { mode: "single-boss" },
  sections: [
    {
      id: "ramuh",
      order: 10,
      kind: "boss",
      name: "Ramuh",
      watch: { enterWhen: [{ type: "target", names: ["Ramuh"] }] },
      cards: [
        {
          id: "stratospear-short-side",
          type: "lead",
          placement: "lead",
          mechanicName: "Stratospear Summons",
          command: "Move to the side with the shortest spear.",
          see: "Lightning rods land; one is visibly shorter",
          detail:
            "Avoid the landing circles first. The tall spear or spears detonate across most of the arena; the short-spear side is safe. This repeats later with four spears, where the one short spear marks the safe corner.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "lodestone-guide"],
          },
        },
        {
          id: "surge-protection-reserve",
          type: "mechanic",
          placement: "support",
          mechanicName: "Surge Protection",
          command: "Take an orb; keep one Surge Protection stack.",
          see: "Orbs appear after lightning rods, or Ramuh gains three purple orbs",
          detail:
            "The ground orbs grant Surge Protection. One stack is required to live Divine Judgment Volts, so do not consume them casually; collecting more than three gives a healing-received penalty instead.",
          cues: ["raidwide"],
          roleNotes: {
            healer: "Prepare recovery after Judgment Volts; protection prevents the fatal hit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "lodestone-guide", "game-data"],
          },
        },
        {
          id: "stormcloud-separation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Stormcloud Summons",
          command: "Drop your purple cloud at an outer edge, apart.",
          see: "A purple overhead marker appears on you",
          detail:
            "Separate clouds from the party and each other. Nearby clouds merge and cause repeated raidwide damage plus Damage Down; avoid standing beneath a placed cloud.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "lodestone-guide"],
          },
        },
        {
          id: "tribunal-ramuh-charge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tribunal Summons: Ramuh",
          command: "Stand beside the central charge line.",
          see: "Will of Ramuh lines up outside with a central red line",
          detail:
            "Do not stand in the charge path, but stay close to it: the unavoidable knockback pushes outward, and standing too far away can send you off the platform.",
          cues: ["knockback", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "lodestone-guide"],
          },
        },
        {
          id: "tribunal-ixion-lanes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Tribunal Summons: Ixion",
          command: "Move into a lane with no Ixion charge.",
          see: "Three Ixions line up at an arena side",
          detail:
            "The floor lanes show each incoming charge. In the later combined version, keep the clear lane while also staying close enough to Ramuh's central charge line for its knockback.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "lodestone-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition, Status, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Eden's Verse: Fulmination",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Verse%3A_Fulmination",
      kind: "wiki",
      revision: "oldid 1436164",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Condensed Raid Guides VIII: YoRHa + Eden",
      url: "https://na.finalfantasyxiv.com/lodestone/character/1039312/blog/4293081",
      kind: "community",
      author: "Tiercel Noire",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
