import type { EncounterGuide } from "../types";

/** Live tracking and interruption timing still need checking in the game. */
export const A_RELIC_REBORN_THE_CHIMERA_GUIDE = {
  schemaVersion: 3,
  id: "a-relic-reborn-the-chimera-en-generated-1",
  dutyId: "cfc:74",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: { mode: "single-boss" },
  sections: [
    {
      id: "dhorme-chimera",
      order: 1,
      kind: "boss",
      name: "Dhorme Chimera",
      bossNameId: 2162,
      watch: {
        enterWhen: [{ type: "target", names: ["Dhorme Chimera"], nameIds: [2162] }],
      },
      cards: [
        {
          id: "voices-in-out",
          type: "lead",
          placement: "lead",
          mechanicName: "The Ram's Voice / The Dragon's Voice",
          command: "Ram: get out. Dragon: get in.",
          see: "The Ram's Voice or The Dragon's Voice on the cast bar",
          detail:
            "Ram's Voice is the heavy point-blank ice hit; Dragon's Voice is the heavy lightning donut. Tanks and physical ranged can Interject either flashing cast, but everyone should make the matching move instead of relying on an interrupt.",
          cues: ["donut", "proximity"],
          castBar: {
            abilityName: "The Ram's Voice",
            alternateAbilityNames: ["The Dragon's Voice"],
            sourceIds: ["current-wiki", "interrupt-forum"],
          },
          roleNotes: {
            tank: "Interject either flashing Voice cast if it is available; still move for it.",
            ranged: "Physical ranged can Interject either flashing Voice cast; still move for it.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["current-wiki", "interrupt-forum", "action-data"],
          },
        },
        {
          id: "cacophony-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cacophony",
          command: "Orb target: move away from everyone.",
          see: "An electrical orb heads toward a player",
          detail:
            "The orb explodes on its target and nearby players, dealing heavy damage and Paralysis. Keep enough space that only its target is hit; healers remove lingering debuffs promptly.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["current-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "current-wiki",
      title: "A Relic Reborn: The Chimera — Final Fantasy XIV Online Wiki",
      url: "https://ffxiv.consolegameswiki.com/wiki/A_Relic_Reborn%3A_The_Chimera",
      kind: "wiki",
      revision: "Last edited 2026-07-22",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "interrupt-forum",
      title: "Square Enix forum: Interrupt/Silence?",
      url: "https://forum.square-enix.com/ffxiv/threads/401186-Interrupt-Silence",
      kind: "community",
      author: "FFXIV Official Forums contributors",
      revision: "2019-08-09 discussion",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-data",
      title: "FFXIV data mining — English Action sheet",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/master/csv/en/Action.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
