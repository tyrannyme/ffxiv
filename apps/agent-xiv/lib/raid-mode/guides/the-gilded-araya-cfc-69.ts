import type { EncounterGuide } from "../types";

/**
 * Archived Fan Festival Special Battle record. This deliberately does not
 * describe the separately queued retail duty, which is CFC 944.
 */
export const THE_GILDED_ARAYA_CFC_69_GUIDE = {
  schemaVersion: 3,
  id: "the-gilded-araya-cfc-69-en-generated-1",
  dutyId: "cfc:69",
  locale: "en",
  variant: "fan-festival-special-battle",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "archived-special-battle",
      order: 10,
      kind: "note",
      name: "Archived Special Battle",
      cards: [
        {
          id: "cfc-69-identity-boundary",
          type: "lead",
          placement: "lead",
          mechanicName: "CFC 69 identity",
          command: "Use the CFC 944 guide for the live Duty Finder trial.",
          see: "This archive is selected as cfc:69",
          detail:
            "CFC 69 is the Fan Festival Special Battle record: territory 509, content 20014, no item-level gate, and no active Trial/Mentor roulette flags. It is not the item-level 625 retail Duty Finder trial at cfc:944. No CFC 69 boss, cast, objective, or safe geometry is evidenced, so this archive publishes no combat callouts.",
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game-data", "official-fanfest"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 69 and CFC 944 identity rows",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "official-fanfest",
      title: "Letter from the Producer LIVE Part LXXVIII",
      url: "https://forum.square-enix.com/ffxiv/threads/487344-Letter-from-the-Producer-LIVE-Part-LXXVIII-%2808-14-2023%29?goto=nextoldest",
      kind: "official",
      author: "Square Enix",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
