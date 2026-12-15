import type { EncounterGuide } from "../types";

/**
 * Traversal-only duty. No reliable boss, target, cast, or objective signal is available in the
 * authoring packet, so this deliberately remains untracked.
 */
export const THE_BINDING_COIL_OF_BAHAMUT_TURN_3_GUIDE = {
  schemaVersion: 3,
  id: "the-binding-coil-of-bahamut-turn-3-en-generated-1",
  dutyId: "cfc:95",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  sections: [
    {
      id: "ragnarok-descent",
      order: 1,
      kind: "prep",
      name: "Ragnarok descent",
      cards: [
        {
          id: "blue-ring-jump-pads",
          type: "lead",
          placement: "lead",
          mechanicName: "Blue-ring jump pads",
          command: "Aim each pad toward the blue ring, then jump.",
          see: "A jump pad beside a blue ring",
          detail:
            "Stand on the nearby blue circle to set the pad's direction, then use its center. Following the blue rings takes the descending route; other directions can lead to optional paths or backtracking.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["current-wiki", "community-turn-3-guide", "autoduty-route"],
          },
        },
        {
          id: "silent-terminals",
          type: "duty-note",
          placement: "support",
          when: "A platform will not take the party farther down",
          severity: "important",
          command: "Use the nearby Silent Terminal, then continue.",
          see: "A Silent Terminal beside the route",
          detail:
            "These terminals activate the next platform. Let the party regroup before taking a pad so nobody is left on the previous level.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["community-turn-3-guide", "autoduty-route"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "official-duty",
      title: "The Binding Coil of Bahamut - Turn 3 — Eorzea Database",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e67a875fc85/",
      kind: "official",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "current-wiki",
      title: "The Binding Coil of Bahamut - Turn 3 — Final Fantasy XIV Online Wiki",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_3",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "community-turn-3-guide",
      title: "Turn 3 Trash and Trampolines — Tales of Binding Coil",
      url: "https://talesofbindingcoil.wordpress.com/2013/10/24/analysis-turn-3-trash-and-trampolines/",
      kind: "community",
      author: "bmkffxivblog",
      revision: "2013-10-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty-route",
      title: "AutoDuty Turn 3 route",
      url: "https://github.com/ffxivcode/AutoDuty/blob/master/AutoDuty/Paths/(243)%20The%20Binding%20Coil%20of%20Bahamut%20-%20Turn%203.json",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data mining — Content Finder Condition sheet",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/master/csv/en/ContentFinderCondition.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
