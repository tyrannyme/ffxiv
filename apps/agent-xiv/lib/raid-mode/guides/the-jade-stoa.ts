import type { EncounterGuide } from "../types";

/**
 * Sparse, reaction-first guide for the level 70 story trial. Exact normal-mode
 * action IDs and player-visible cast names need live confirmation, so this
 * artifact deliberately tracks by target and presents reaction cues as text.
 */
export const THE_JADE_STOA_GUIDE = {
  schemaVersion: 3,
  id: "the-jade-stoa-en-generated-1",
  dutyId: "cfc:290",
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
          id: "state-of-shock-stack-then-behind",
          type: "lead",
          placement: "lead",
          mechanicName: "State of Shock → Highest Stakes → Sweep the Leg",
          command: "Stack at the landing marker, then run behind Byakko.",
          see: "Byakko grabs a player and a stack marker appears elsewhere",
          detail:
            "Soak the slam with the grabbed player; an unsoaked landing can kill them. Sweep the Leg follows immediately, leaving the cone behind Byakko safe.",
          cues: ["stack", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guide", "gamer-escape"],
          },
        },
        {
          id: "hakutei-burn-and-face-away",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hakutei and Roar of Thunder",
          command: "Burn Hakutei; tanks face its cleave away.",
          see: "Byakko leaves and the targetable white tiger enters",
          detail:
            "Avoid the persistent puddles while Hakutei is out. When it moves to center to charge Roar of Thunder, finish it quickly: the hit scales with its remaining health before the fall transition.",
          cues: ["adds", "cleave"],
          roleNotes: {
            tank: "Pick up Hakutei promptly and keep its frontal cleave away from the party.",
            healer:
              "Prepare party healing for Roar of Thunder and again after the landing raidwide.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guide"],
          },
        },
        {
          id: "free-fall-center-and-dodge",
          type: "mechanic",
          placement: "support",
          mechanicName: "Free Fall",
          command: "Stay off the outer ring; move into the donut's center.",
          see: "The party is launched into free fall and cannot use actions",
          detail:
            "Dodge the rising orbs and the tiger's line while falling. Touching the outer ring is lethal; when Byakko creates the donut, his center is safe. Heal and shield after landing for Fell Swoop.",
          cues: ["donut", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guide", "gamer-escape"],
          },
        },
        {
          id: "hundredfold-havoc-weave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hundredfold Havoc",
          command: "Wait for the first waves, then move through them.",
          see: "Two sets of ground arrows show outward lightning paths",
          detail:
            "The two patterns fire in sequence. Let the first pass, then step into the space it cleared to avoid the delayed second wave; do not overlap Bombogenesis markers while doing so.",
          cues: ["sequence", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guide"],
          },
        },
        {
          id: "distant-clap-inside",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Distant Clap",
          command: "Move into Byakko's hitbox.",
          see: "A wide lightning donut forms around Byakko",
          detail:
            "The usual safe space is inside the donut. If Byakko is at the edge, the far side of the arena can also be outside it, but the hitbox is the reliable default.",
          cues: ["donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "ffxiv-guide"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: The Jade Stoa",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/f1fc9fb6093/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.55",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "The Jade Stoa",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Jade_Stoa",
      kind: "wiki",
      revision: "oldid 1439340",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guide",
      title: "The Jade Stoa (Hard)",
      url: "https://ffxiv.guide/sb/byakko",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Jade Stoa",
      url: "https://ffxiv.gamerescape.com/wiki/The_Jade_Stoa",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
