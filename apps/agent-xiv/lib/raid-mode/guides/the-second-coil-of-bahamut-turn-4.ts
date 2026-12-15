import type { EncounterGuide } from "../types";

/** Covers the level 50 Second Coil finale (T9). */
export const THE_SECOND_COIL_OF_BAHAMUT_TURN_4_GUIDE = {
  schemaVersion: 3,
  id: "the-second-coil-of-bahamut-turn-4-en-generated-1",
  dutyId: "cfc:101",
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
      id: "nael-deus-darnus",
      order: 10,
      kind: "boss",
      name: "Nael deus Darnus",
      bossNameId: 2612,
      watch: {
        enterWhen: [{ type: "target", names: ["Nael deus Darnus"], nameIds: [2612] }],
      },
      cards: [
        {
          id: "stardust-place-comets-apart",
          type: "lead",
          placement: "lead",
          mechanicName: "Stardust",
          command: "Place each comet apart; never overlap two drops.",
          see: "Your yellow or purple Stardust marker appears",
          detail:
            "Move the marked drop away from the party and every existing comet, then leave its landing point. Nearby comets explode and wipe the party; the arena also loses room as the phase continues.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivguild", "icyveins"],
          },
        },
        {
          id: "meteor-stream-spread-tank-separate",
          type: "mechanic",
          placement: "support",
          mechanicName: "Meteor Stream and Dalamud Dive",
          command: "Spread for Meteor Stream; keep the tank alone after.",
          see: "Purple spread arrows mark several players",
          detail:
            "Do not overlap the marked hits. Dalamud Dive follows and is lethal to non-tanks, so the tank stays clear of allies for the follow-up.",
          cues: ["spread", "sequence"],
          roleNotes: {
            tank: "After the spreads, move clear before Dalamud Dive lands on you.",
            healer: "Prepare raid recovery when Meteor Stream repeats in quick succession.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icyveins"],
          },
        },
        {
          id: "dalamud-spawns-feed-without-merging",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dalamud Spawn cleanup",
          command: "Separate the Spawns; clear every comet before Megaflare.",
          see: "Three green comets become red, blue, and green Dalamud Spawns",
          detail:
            "Keep the Spawns from absorbing each other or four comets. Deliberately feed nearby comets without overfeeding, then defeat every Spawn; surviving Spawns or comets wipe the raid at Megaflare.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Hold the green Spawn; its heavy attacks quickly kill a non-tank.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icyveins"],
          },
        },
        {
          id: "garrote-twist-claim-white-circle",
          type: "mechanic",
          placement: "support",
          mechanicName: "Garrote Twist",
          command: "If debuffed, claim a white circle after the ghost dies.",
          see: "You receive Garrote Twist during the Ghost of Meracydia phase",
          detail:
            "The debuff accumulates Garrote stacks and kills at nine. Escape the ghost's death blast, then use one of its white circles to clear the debuff and stacks before the next phase.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki"],
          },
        },
        {
          id: "synced-versus-unsynced",
          type: "duty-note",
          placement: "reference",
          when: "Running synced or minimum-item-level",
          severity: "important",
          command: "Unsynced damage may skip later tells entirely.",
          see: "The party is entering with level sync or minimum item level enabled",
          detail:
            "This guide covers the original synced mechanics. An unrestricted high-level party can push Nael through phase thresholds before many mechanics resolve; do not treat skipped mechanics as the synced timeline.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icyveins"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Second Coil of Bahamut - Turn 4",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_4",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivguild",
      title: "FFXIV Turn 9: Nael Deus Darnus Guide",
      url: "https://ffxivguild.com/ffxiv-turn-9-nael-deus-darnus-guide/",
      kind: "article",
      author: "FFXIV Guild",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icyveins",
      title: "Blue Mage Raid Guide for Nael deus Darnus (T9)",
      url: "https://www.icy-veins.com/ffxiv/blue-mage-nael-deus-darnus-raid-guide",
      kind: "article",
      author: "Liam Galt",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition 101 and BNpcName 2612",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
