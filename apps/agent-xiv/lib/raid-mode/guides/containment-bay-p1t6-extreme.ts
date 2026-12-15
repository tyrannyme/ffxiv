import type { EncounterGuide } from "../types";

/** Covers Sophia Extreme; built for synced, reaction-first play. */
export const CONTAINMENT_BAY_P1T6_EXTREME_GUIDE = {
  schemaVersion: 3,
  id: "containment-bay-p1t6-extreme-en-generated-1",
  dutyId: "cfc:184",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "run-mode",
  },
  sections: [
    {
      id: "run-mode",
      order: 10,
      kind: "prep",
      name: "Before you pull",
      cards: [
        {
          id: "synced-extreme",
          type: "duty-note",
          placement: "reference",
          when: "Run mode",
          severity: "important",
          command: "Use this for synced Extreme; unsynced kills skip mechanics",
          detail:
            "This is the level 60 Extreme, not story-mode P1T6. Make opposite-color pairs and tank swap assignments before a synced pull.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["duty-data", "console-games-wiki"],
          },
        },
      ],
    },
    {
      id: "sophia",
      order: 20,
      kind: "boss",
      name: "Sophia",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Sophia"],
          },
        ],
      },
      cards: [
        {
          id: "quasar-tilt",
          type: "lead",
          placement: "lead",
          mechanicName: "Quasar: scales",
          command: "Stand opposite the heavier scale before the tilt",
          see: "Quasar casts and colored meteors tether to the east and west scales",
          detail:
            "Orange weighs 1 and blue weighs 3. The platform throws you toward the heavier side; a large difference needs the far edge. If Quasar has no scale tethers, stack first, then spread from the proximity meteors instead.",
          cues: ["knockback", "sequence"],
          castBar: {
            abilityName: "Quasar",
            sourceIds: ["console-games-wiki", "square-enix-forum"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "square-enix-forum", "bossmod-unreal"],
          },
        },
        {
          id: "discordant-cleansing",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dischordant Cleansing",
          command: "Pair with the opposite color; keep pairs apart",
          see: "Light and dark rings appear over living players",
          detail:
            "A lone player or a same-color pair damages and debuffs the group. Resolve your assigned opposite-color pair first when this overlaps a tilt or knockback.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "square-enix-forum", "hungrychad"],
          },
        },
        {
          id: "thunder-aero",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Thunder III / Aero III",
          command: "Thunder III: move in; Aero III: move out",
          see: "Sophia casts Thunder III or Aero III without a ground marker",
          detail:
            "Thunder III is a donut around Sophia; Aero III is a circle at her. The same shapes later return from Aion Teleos clones during Execute, so remember which clones copied each spell.",
          cues: ["donut", "sequence"],
          castBar: {
            abilityName: "Thunder III",
            alternateAbilityNames: ["Aero III"],
            sourceIds: ["console-games-wiki", "square-enix-forum"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "square-enix-forum", "bossmod-unreal"],
          },
        },
        {
          id: "demiurges",
          type: "mechanic",
          placement: "support",
          mechanicName: "The Three Demiurges",
          command: "Kill Second, then Third, then First",
          see: "Sophia becomes untargetable and the three Demiurges appear",
          detail:
            "Kill the healer before it confuses or heals; keep the lancer's puddles at an edge. Tank the paladin and lancer. Any surviving add when Scales of Wisdom resolves wipes the party.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "hungrychad", "bossmod-unreal"],
          },
        },
        {
          id: "arms-of-wisdom",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Arms of Wisdom",
          command: "Swap tanks after the green-aura buster",
          see: "Green wind aether gathers around Sophia",
          detail:
            "There is no cast bar. Mitigate the hit; its resistance-down debuff makes Sophia's following autos dangerous for the current tank.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use a planned provoke after the hit; do not wait for a cast bar.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games-wiki", "square-enix-forum"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "duty-data",
      title: "FFXIV game data: Containment Bay P1T6 (Extreme)",
      url: "https://beta.xivapi.com/api/1/sheet/ContentFinderCondition/184",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "Containment Bay P1T6 (Extreme)",
      url: "https://ffxiv.consolegameswiki.com/wiki/Sophia_ex",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "square-enix-forum",
      title: "Sophia Extreme — reading guide",
      url: "https://forum.square-enix.com/ffxiv/threads/306724-Sophia-Extreme-Ein-deutscher-Lese-Guide%21?mode=threaded&p=3879448",
      kind: "community",
      author: "Caitlyn",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "hungrychad",
      title: "Sophia (Extreme) Guide",
      url: "https://www.hungrychad.com/2020/01/final-fantasy-xiv-sophia-extreme-guide.html",
      kind: "article",
      author: "Chad",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod-unreal",
      title: "BossMod: Sophia Unreal encounter implementation",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Endwalker/Unreal/Un3Sophia",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
