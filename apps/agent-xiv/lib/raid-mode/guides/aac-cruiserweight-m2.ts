import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. The authoring packet verifies the duty and Sugar Riot identity, but
 * supplies no normal encounter module or action mapping. Do not import the substantially different
 * Savage encounter into this guide.
 */
export const AAC_CRUISERWEIGHT_M2_GUIDE = {
  schemaVersion: 3,
  id: "aac-cruiserweight-m2-en-generated-1",
  dutyId: "cfc:1021",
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
      id: "sugar-riot",
      order: 10,
      kind: "boss",
      name: "Sugar Riot",
      bossNameId: 13822,
      watch: {
        enterWhen: [{ type: "target", names: ["Sugar Riot"], nameIds: [13822] }],
      },
      cards: [
        {
          id: "single-style-read-the-drawing",
          type: "lead",
          placement: "lead",
          mechanicName: "Single Style",
          command: "Read the drawing; use the gap its object leaves.",
          see: "Sugar Riot draws a bomb, winged bomb, arrow, or target on the north screen",
          detail:
            "Ordinary bombs explode where they land; winged bombs jump forward, making their starting area safe. Arrows cover their line, while target arrows converge on the bullseye. Watch the drawing and its tethers before choosing space.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "desert-cacti-and-quicksand",
          type: "mechanic",
          placement: "support",
          mechanicName: "Desert Layer",
          command: "Dodge cacti; leave quicksand for a corner.",
          see: "Cacti grow across the sand, then a large quicksand pool appears",
          detail:
            "Cacti explode after their late telegraphs. The first quicksand pool leaves the corners safe; lingering in it is fatal. A later pool shifts while cacti spawn on the other side, so keep clear space for the following personal spreads.",
          cues: ["sequence", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "double-style-combo-space",
          type: "mechanic",
          placement: "support",
          mechanicName: "Double Style",
          command: "Solve both drawings; winged-bomb starts are safe.",
          see: "Two painted objects and their tethers appear together",
          detail:
            "For ordinary plus winged bombs, stand where the winged bomb started. With arrows, take an arrow-free lane away from ordinary bombs or behind winged bombs. Target arrows still converge on their bullseye, so move out of every arrow-to-target line.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "river-fire-and-thunder",
          type: "mechanic",
          placement: "support",
          mechanicName: "Taste of Thunder / Taste of Fire",
          command: "Thunder: dry and spread. Fire: water and stack.",
          see: "Everyone receives thunder spreads or both healers receive fire stacks",
          detail:
            "River water grants fire resistance but lightning vulnerability. Stay out for Taste of Thunder, because overlap or water makes it lethal. For Taste of Fire, each healer's stack must stand in water; the two stacks must not overlap.",
          cues: ["spread", "stack"],
          castBar: {
            abilityName: "Taste of Thunder",
            alternateAbilityNames: ["Taste of Fire"],
            sourceIds: ["game-data", "icy-veins", "console-games-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "storm-cross-the-bridges",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Storm Layer",
          command: "Avoid flooded water; cross to the island away from the cloud.",
          see: "Rain floods the river, then a storm cloud appears above one island",
          detail:
            "After the rain layer, river water inflicts Dropsy and repeated ground lightning appears. The storm cloud's large hit kills its island, then it moves: cross by bridge to the opposite island for each of its three strikes. It can return to its first island for the last hit.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "AAC Cruiserweight M2 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-cruiserweight-m2-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-03-27",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "AAC Cruiserweight M2",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M2",
      kind: "wiki",
      revision: "oldid 1434798",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
