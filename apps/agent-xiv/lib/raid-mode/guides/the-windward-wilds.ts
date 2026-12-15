import type { EncounterGuide } from "../types";

/**
 * Sparse reaction guide for the normal Monster Hunter Wilds collaboration trial.
 * Guardian Arkveld communicates through animations, not visible cast bars.
 */
export const THE_WINDWARD_WILDS_GUIDE = {
  schemaVersion: 3,
  id: "the-windward-wilds-en-generated-1",
  dutyId: "cfc:1043",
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
      id: "hunt-prep",
      order: 1,
      kind: "prep",
      name: "Hunt prep",
      cards: [
        {
          id: "mega-potions",
          type: "duty-note",
          placement: "lead",
          when: "You need personal recovery",
          severity: "important",
          command: "Use a Mega Potion early; you have ten charges.",
          see: "The Mega Potion duty action is available",
          detail:
            "The hunt supplies ten large personal heals and a passive Well-done Steak regeneration buff. Use a potion to recover from a mistake instead of holding every charge for an emergency.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins"],
          },
        },
      ],
    },
    {
      id: "guardian-arkveld",
      order: 10,
      kind: "boss",
      name: "Guardian Arkveld",
      bossNameId: 14237,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Guardian Arkveld"],
            nameIds: [14237],
          },
        ],
        phases: [
          {
            id: "guardian-arkveld-opening",
            order: 1,
            name: "Guardian Arkveld",
            enterWhen: [
              {
                type: "target",
                names: ["Guardian Arkveld"],
                nameIds: [14237],
              },
            ],
          },
          {
            id: "forged-fury",
            order: 2,
            name: "After Forged Fury",
            enterWhen: [{ type: "cast", actionIds: [43869] }],
          },
        ],
      },
      cards: [
        {
          id: "chainblade-blow-raised-arm",
          type: "lead",
          placement: "lead",
          mechanicName: "Chainblade Blow",
          command: "Cross to the other side, then cross back.",
          see: "Arkveld raises one chainblade arm before slamming",
          detail:
            "The raised side is cleaved, then erupts. Start opposite the raised arm and be ready to cross again after the first slam; after Forged Fury, the pattern gains a third strike.",
          cues: ["cleave", "sequence"],
          castActionIds: [43828, 43829, 45052, 45053],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "siegeflight-crack-color",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wyvern's Siegeflight",
          command: "Dodge the charge; red goes middle, white goes sides.",
          see: "Arkveld jumps to the edge and red or white cracks appear",
          detail:
            "Both colors charge a line through the arena. Red cracks are followed by side cleaves, leaving the middle safe; white cracks are followed by a middle line, leaving the sides safe. White also sends a rolling line to dodge.",
          cues: ["lane", "sequence"],
          castActionIds: [43834, 43837, 45067, 45068],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "guardian-resonance-towers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Guardian Resonance",
          command: "Bait circles out, then soak your tower.",
          see: "Ground circles appear before six towers rise",
          detail:
            "Do not enter towers while baiting the three sets of circles. After placing them outside, soak a tower; the two larger towers are for tanks with mitigation. Avoid striking the remaining spikes with later mechanics.",
          cues: ["stack", "sequence"],
          castActionIds: [43853, 43854],
          roleNotes: {
            tank: "Take a large tower and use mitigation.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
        {
          id: "wyverns-weal-rotating-laser",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wyvern's Weal",
          command: "Stay behind the rotating laser, then spread.",
          see: "Arkveld channels a rotating line while spread markers appear",
          detail:
            "Take the side the line is leaving, then separate for Wild Energy as it begins rotating. In the later phase, every player receives the spread marker.",
          cues: ["lane", "spread"],
          castActionIds: [45046, 45047, 45048, 45049],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "The Windward Wilds Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-windward-wilds-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "Updated 2025-10-12",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Windward Wilds",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Trial/T06GuardianArkveld.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
