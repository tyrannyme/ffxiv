import type { EncounterGuide } from "../types";

/**
 * Covers the normal trial. The duty action is the fight's decisive mechanic, so its two lethal
 * uses take precedence over routine floor AoEs.
 */
export const EMANATION_GUIDE = {
  schemaVersion: 3,
  id: "emanation-en-generated-1",
  dutyId: "cfc:263",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "vril",
  },
  sections: [
    {
      id: "vril",
      order: 10,
      kind: "prep",
      name: "Vril",
      cards: [
        {
          id: "vril-take-one-charge",
          type: "duty-note",
          placement: "lead",
          when: "Blue Vril orbs appear",
          severity: "wipe-risk",
          command: "Take one Vril charge · Leave the rest for allies",
          see: "A blue orb appears on the platform",
          detail:
            "You can hold one charge. Do not collect a replacement while already charged: it consumes an orb another player may need. Activate Vril only when the imminent lethal mechanic needs it.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
    {
      id: "lakshmi",
      order: 20,
      kind: "boss",
      name: "Lakshmi",
      bossNameId: 6385,
      watch: {
        enterWhen: [{ type: "target", names: ["Lakshmi"], nameIds: [6385] }],
      },
      cards: [
        {
          id: "alluring-embrace-use-vril",
          type: "lead",
          placement: "lead",
          mechanicName: "Alluring Embrace",
          command: "Use Vril before the cutscene ends",
          see: "Lakshmi leaves the platform and blows a kiss",
          detail:
            "This attack kills anyone without Vril. Wait until Lakshmi's departure cue, then activate it; using it too early can let the short protection expire during the cutscene.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "divine-denial-use-vril-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Divine Denial",
          command: "Use Vril · Stay away from the edge",
          see: "Lakshmi moves to center; the whole platform glows",
          detail:
            "Vril greatly reduces the room-wide damage and knockback, but the reduced push can still throw you off. Replacements appear before this normal-mode use.",
          cues: ["knockback", "raidwide"],
          castBar: {
            abilityName: "Divine Denial",
            sourceIds: ["thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "alluring-arm-place-markers",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Alluring Arm",
          command: "Take your marker to an empty edge",
          see: "Cross lines or circular markers attach to players",
          detail:
            "Keep line markers still once placed so others can find a safe space. Keep circular markers apart; both shapes hurt overlapping players.",
          cues: ["spread", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "pall-of-light-stack",
          type: "mechanic",
          placement: "reference",
          mechanicName: "the Pall of Light",
          command: "Stack on the marked player",
          see: "A large orange marker with inward arrows appears",
          detail:
            "This is shared damage; do not confuse it with the circular markers from Alluring Arm.",
          cues: ["stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Emanation",
      url: "https://ffxiv.consolegameswiki.com/wiki/Emanation",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Emanation — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/emanation",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV Datamining: Action sheet",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/Action.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
