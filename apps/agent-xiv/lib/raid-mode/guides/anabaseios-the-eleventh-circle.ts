import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Identity and action rows are from current game data; mechanic priority
 * is synthesized from normal-mode guide evidence.
 */
export const ANABASEIOS_THE_ELEVENTH_CIRCLE_GUIDE = {
  schemaVersion: 3,
  id: "anabaseios-the-eleventh-circle-en-generated-1",
  dutyId: "cfc:940",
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
      id: "themis",
      order: 10,
      kind: "boss",
      name: "Themis",
      bossNameId: 12388,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Themis"],
            nameIds: [12388],
          },
        ],
      },
      cards: [
        {
          id: "themis-divisive-ruling",
          type: "lead",
          placement: "lead",
          mechanicName: "Divisive Ruling",
          command: "Read the staff: dark in after, light out",
          see: "A line divides Themis and light or darkness gathers in his staff",
          detail:
            "The line initially hits through his hitbox. After dark, its danger pulses outward, so step inside after it resolves. After light, it expands, so leave the hitbox to either side.",
          cues: ["line-stack", "sequence"],
          castActionIds: [33203, 33204],
          castBar: {
            abilityName: "Divisive Ruling",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
        },
        {
          id: "themis-dark-and-light",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dark and Light → Emissary's Will",
          command: "Take the circle opposite your debuff",
          see: "Light and dark circles appear east and west as you gain a color debuff",
          detail:
            "Remain in the opposite-colored circle while resolving the following attacks. The wrong circle—or no circle—causes damage and vulnerability; Emissary's Will kills players still unresolved.",
          cues: ["sequence"],
          castActionIds: [33219, 33220, 33223],
          castBar: {
            abilityName: "Dark and Light",
            followupAbilityNames: ["Sigils of Discord", "Emissary's Will"],
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
        },
        {
          id: "themis-dismissal-ruling",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dismissal Ruling",
          command: "Take the center knockback, then dark in / light out",
          see: "Themis casts from center with light or darkness in his staff",
          detail:
            "Get knocked back safely from the center. Darkness makes a follow-up donut, so move into the hitbox; light makes a point-blank hit, so stay away. Knockback immunity also works for the first hit.",
          cues: ["knockback", "donut"],
          castActionIds: [33272, 33273],
          castBar: {
            abilityName: "Dismissal Ruling",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
        },
        {
          id: "themis-upheld-ruling",
          type: "mechanic",
          placement: "support",
          mechanicName: "Upheld Ruling",
          command: "Dark: clear the tank; light: stack, then leave",
          see: "Upheld Ruling begins while Themis's staff shows an element",
          detail:
            "Darkness targets a tank with a large buster: the tank mitigates away from the party, then everyone moves in for the donut. Light marks a player to stack, then requires everyone to move out for the point-blank hit.",
          cues: ["tankbuster", "stack"],
          castActionIds: [33209, 33210],
          castBar: {
            abilityName: "Upheld Ruling",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
        },
        {
          id: "themis-shadowed-messengers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Shadowed Messengers",
          command: "Dodge the light line, then step into the dark line",
          see: "Two Themis clones appear at the arena edge with different elements",
          detail:
            "Stay near the edge so the two clone lines are easy to read. The light line resolves first; its dark counterpart becomes safe immediately after.",
          cues: ["line-stack", "sequence"],
          castActionIds: [33236],
          castBar: {
            abilityName: "Shadowed Messengers",
            followupAbilityNames: ["Divisive Ruling"],
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "icy-veins", "mtqcapture"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "The Eleventh Circle Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/the-eleventh-circle-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2023-05-19",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mtqcapture",
      title: "Anabaseios: The Eleventh Circle Raid Guide - FFXIV 6.4",
      url: "https://www.youtube.com/watch?v=pxAWxNDxw2k",
      kind: "video",
      author: "MTQcapture",
      revision: "2023-05-28",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
