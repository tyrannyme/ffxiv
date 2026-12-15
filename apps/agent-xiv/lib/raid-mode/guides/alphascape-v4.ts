import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Alphascape V4.0 (O12N). It intentionally covers Omega-M and Omega-F as one
 * phased encounter; this is not the mechanically distinct Savage duty.
 */
export const ALPHASCAPE_V4_GUIDE = {
  schemaVersion: 3,
  id: "alphascape-v4-en-generated-1",
  dutyId: "cfc:590",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "omega-m-and-f",
      order: 10,
      kind: "boss",
      name: "Omega-M & Omega-F",
      bossNameId: 7633,
      watch: {
        enterWhen: [{ type: "target", names: ["Omega-M"], nameIds: [7633] }],
        phases: [
          {
            id: "omega-m-opening",
            order: 1,
            name: "Omega-M",
            enterWhen: [{ type: "target", names: ["Omega-M"], nameIds: [7633] }],
          },
          {
            id: "omega-f",
            order: 2,
            name: "Omega-F",
            enterWhen: [{ type: "cast", actionIds: [13041] }],
          },
          {
            id: "omega-m-shield",
            order: 3,
            name: "Omega-M: shield",
            enterWhen: [{ type: "cast", actionIds: [13053] }],
          },
          {
            id: "omega-duo",
            order: 4,
            name: "Omega-M & Omega-F",
            enterWhen: [{ type: "cast", actionIds: [13112, 13113] }],
          },
        ],
      },
      cards: [
        {
          id: "program-alpha-spread-stack",
          type: "lead",
          placement: "lead",
          mechanicName: "Program Alpha",
          command: "Spread first; then stack clear of the boss AoE.",
          see: "Ground circles appear under players, then a stack marker",
          detail:
            "Do not overlap the first circles. During the stack, keep clear of Omega-M's large point-blank Efficient Bladework; later shielded casts add Beyond Strength's donut, so stack near the center before running from the follow-up AoE.",
          cues: ["spread", "stack"],
          castActionIds: [13064],
          castBar: {
            abilityName: "Program Alpha",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "reconfiguration-range",
          type: "mechanic",
          placement: "support",
          mechanicName: "Reconfiguration",
          command: "New F: get close. New M: run away.",
          see: "Omega changes form or reforms from the divided fluid",
          detail:
            "Omega-F's Discharger knocks the raid away, so start close enough not to be thrown off the circular platform. Omega-M instead follows with a point-blank Efficient Bladework; leave his landing area. When both reform, stage near F but outside M's circle.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape"],
          },
        },
        {
          id: "optimized-elements",
          type: "mechanic",
          placement: "support",
          mechanicName: "Optimized Fire III + Blizzard III",
          command: "Spread your circles outside the cross lanes.",
          see: "Four players gain circles as a cross-shaped line AoE forms",
          detail:
            "Fire III circles and Blizzard III's two crossing lines resolve together. Pick an open quadrant without another marked player. After Synthetic Blades, do the same spread inside the narrow center lane left by the side cleaves.",
          cues: ["spread", "lane"],
          castActionIds: [13069, 13059],
          castBar: {
            abilityName: "Optimized Fire III",
            followupAbilityNames: ["Optimized Blizzard III"],
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "fluid-split-positions",
          type: "mechanic",
          placement: "support",
          mechanicName: "Omega fluid split",
          command: "Take stack and purple puddle far apart.",
          see: "A stack marker and a large purple circle mark two players",
          detail:
            "The fluid reforms into Omega-M and Omega-F where those markers resolve. Separate the marks to leave room to stand by F for Discharger while avoiding M's immediate point-blank AoE.",
          cues: ["stack", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape"],
          },
        },
        {
          id: "guard-and-laser-dps-check",
          type: "mechanic",
          placement: "support",
          mechanicName: "Guard mode / Laser Shower",
          command: "Kill Omega-M, then burn Omega-F's cast.",
          see: "M shields F from behind while F begins a long Laser Shower",
          detail:
            "Omega-F cannot take damage behind Omega-M's defensive barrier. Defeat M to expose F, then finish F before the long Laser Shower resolves.",
          cues: ["raidwide"],
          castActionIds: [13079],
          castBar: {
            abilityName: "Laser Shower",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "firewall-assignments",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Firewall",
          command: "Attack only the form your debuff permits.",
          see: "Firewall divides the party as both forms become targetable",
          detail:
            "Each player can damage only one form, but still must avoid both bosses' attacks. Tanks pick up separate forms and keep them apart; their Resonance buff strengthens them if they remain close.",
          cues: ["tankbuster"],
          castActionIds: [13112, 13113],
          castBar: {
            abilityName: "Firewall",
            sourceIds: ["cgwiki", "game-data"],
          },
          roleNotes: {
            tank: "Take the form your Firewall effect permits and keep both forms separated.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Alphascape V4.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alphascape_V4.0",
      kind: "wiki",
      revision: "oldid 1338780",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Alphascape V4.0",
      url: "https://ffxiv.gamerescape.com/wiki/Alphascape_V4.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "normal-video",
      title: "FFXIV Simplified — Omega: Alphascape V4.0 [O12]",
      url: "https://www.youtube.com/watch?v=-ccr0-UyKOQ",
      kind: "video",
      author: "The Scrub",
      revision: "2024-10-28",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
