import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Sigmascape V1.0. The unusual ghost interaction is deliberately foregrounded;
 * live validation should confirm the short commands against the current client presentation.
 */
export const SIGMASCAPE_V1_GUIDE = {
  schemaVersion: 3,
  id: "sigmascape-v1-en-generated-1",
  dutyId: "cfc:286",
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
      id: "phantom-train",
      order: 10,
      kind: "boss",
      name: "Phantom Train",
      bossNameId: 7127,
      watch: {
        enterWhen: [{ type: "target", names: ["Phantom Train"], nameIds: [7127] }],
      },
      cards: [
        {
          id: "throttle-take-a-ghost",
          type: "lead",
          placement: "lead",
          mechanicName: "Throttle",
          command: "Take a ghost immediately, then kill yours.",
          see: "Smoke fills the arena after Doom Chimney dies",
          detail:
            "This is the exception to every earlier ghost: deliberately touch one to enter a Passenger Car before Throttle suffocates you. Defeat the ghost there to return.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "console-games-wiki", "official-forum"],
          },
        },
        {
          id: "tethered-ghost-spotlight",
          type: "mechanic",
          placement: "support",
          mechanicName: "Diabolic Whistle: tethers and spotlights",
          command: "Lead your tethered ghost into a spotlight.",
          see: "A ghost tethers to a player while spotlights track players",
          detail:
            "Place the chasing ghost where a spotlight will detonate; the light removes it. Being caught sends you into a Passenger Car, where you must kill the add to return.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "console-games-wiki", "official-forum"],
          },
        },
        {
          id: "ghost-march-weave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Diabolic Whistle: Ghost March",
          command: "Weave between the crossing ghosts.",
          see: "Rows of ghosts form on both sides of the train car",
          detail:
            "Do not touch a crossing ghost: contact sends you to a Passenger Car and removes you from the main arena until its ghost is defeated.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "console-games-wiki", "seagm"],
          },
        },
        {
          id: "head-on-retreat",
          type: "mechanic",
          placement: "support",
          mechanicName: "Head On",
          command: "Run from the purple proximity wave.",
          see: "A purple impact/proximity telegraph appears at the front",
          detail:
            "Phantom Train rams the car and knocks the party back. Get to the opposite end before it resolves to reduce the proximity damage.",
          cues: ["proximity", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "official-forum", "seagm"],
          },
        },
        {
          id: "diabolic-light-corners",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Diabolic Light",
          command: "Drop your proximity marker in a back corner.",
          see: "Two players receive large pulsing red/orange markers",
          detail:
            "Use separate back corners, then have everyone move away before the markers detonate. This leaves the boss end available to the rest of the party.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "console-games-wiki", "official-forum"],
          },
        },
        {
          id: "diabolic-headlamp-line",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Diabolic Headlamp",
          command: "Line up between the boss and marked player.",
          see: "A player receives the orange line-stack marker",
          detail:
            "This shares along a straight line, not a normal circle stack. Any player standing between Phantom Train and the marked player helps soak it.",
          cues: ["line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ffxiv-pocket", "console-games-wiki", "official-forum"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games-wiki",
      title: "Sigmascape V1.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sigmascape_V1.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-pocket",
      title: "Omega: Sigmascape V1.0 (Normal)",
      url: "https://ffxiv.guide/sb/o5",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "official-forum",
      title: "Dancing Mad — Some Quick Tips For Sigmascape Normal",
      url: "https://forum.square-enix.com/ffxiv/threads/357801",
      kind: "community",
      author: "ChaoticCrimson",
      revision: "2018-02-02",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "seagm",
      title: "FFXIV: Sigmascape V1.0 Normal Text Guide",
      url: "https://news.seagm.com/ffxiv-sigmascape-v1-0-normal-text-guide/",
      kind: "article",
      author: "Yong Chi Winn",
      revision: "2018-02-05",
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
