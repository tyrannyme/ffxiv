import type { EncounterGuide } from "../types";

/**
 * Covers the Extreme, level synced. The two group-wipe checks and the free-fall transition take
 * priority over routine damage and party-specific waymarks.
 */
export const THE_JADE_STOA_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "the-jade-stoa-extreme-en-generated-1",
  dutyId: "cfc:291",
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
      id: "byakko",
      order: 10,
      kind: "boss",
      name: "Byakko",
      bossNameId: 7092,
      watch: {
        enterWhen: [{ type: "target", names: ["Byakko"], nameIds: [7092] }],
      },
      cards: [
        {
          id: "state-of-shock-split-soaks",
          type: "lead",
          placement: "lead",
          mechanicName: "State of Shock",
          command: "Split the two distant stack soaks; swap tank aggro.",
          see: "Byakko grabs a tank and a stack marker appears across the arena",
          detail:
            "This happens twice. Players who soaked the first slam receive Physical Vulnerability Up, so use two groups. The grabbed tank loses enmity; the other tank takes the next grab. Sweep the Leg follows immediately—move behind Byakko.",
          cues: ["stack", "sequence"],
          roleNotes: {
            tank: "Mitigate the grab/slam and take the next grab after the enmity reset.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "free-fall-dodge-center-donut",
          type: "mechanic",
          placement: "support",
          mechanicName: "Free-fall",
          command: "Dodge the shots; enter center for each donut.",
          see: "The party is launched into the free-fall transition",
          detail:
            "No actions work while falling. The outer ring is lethal here: avoid Byakko's rising orbs and Hakutei's center line, then move into the center when Byakko jumps up with a donut. Heal and shield for Fell Swoop on landing.",
          cues: ["donut", "lane"],
          roleNotes: {
            healer: "Prepare recovery for Fell Swoop immediately after the landing stun.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
        {
          id: "gale-force-spread-puddles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gale Force",
          command: "Place the three puddles far apart; never overlap.",
          see: "One tank, one healer, and one DPS receive expanding puddles",
          detail:
            "This Extreme-only overlap occurs with Unrelenting Anguish. Keep moving through a clean gap in the red-orb spiral while placing each puddle away from the other two; overlapping puddles wipe the party.",
          cues: ["spread", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["eorzean-tavern", "hungrychad"],
          },
        },
        {
          id: "hakutei-burn-and-orbs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hakutei add check",
          command: "Tank Hakutei away; burn him and pop his orbs.",
          see: "Byakko leaves and Hakutei appears, then runs to center",
          detail:
            "Keep Hakutei's cleave away from the group. Switch hard when he centers: the Roar of Thunder scales with his remaining health. Destroy the Aramata Orbs before they can heal him.",
          cues: ["adds", "raidwide"],
          roleNotes: {
            tank: "Pick up Hakutei and keep his cleave facing away from the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["eorzean-tavern", "hungrychad"],
          },
        },
        {
          id: "hundredfold-havoc-step-into-vacated-space",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Hundredfold Havoc",
          command: "Step into the first pattern's vacated space.",
          see: "Two outward lightning patterns fire from the center in sequence",
          detail:
            "The cardinal and intercardinal patterns resolve one after another. Move only after the first set passes, into the space it just cleared, to avoid the delayed second set and its Paralysis.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: CFC 291 and BNpcName 7092",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Jade Stoa (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Jade_Stoa_(Extreme)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Jade Stoa (Extreme) Guide — Byakko EX Mechanics",
      url: "https://eorzeantavern.com/jade-stoa-extreme/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Byakko (Extreme) Guide — Final Fantasy XIV",
      url: "https://www.hungrychad.com/2020/01/final-fantasy-xiv-byakko-extreme-guide.html",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
