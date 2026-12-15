import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Alphascape V1.0 (O9N). Game sheets establish identity and cast timing;
 * visible priorities need live-duty review.
 */
export const ALPHASCAPE_V1_GUIDE = {
  schemaVersion: 3,
  id: "alphascape-v1-en-generated-1",
  dutyId: "cfc:587",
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
      id: "chaos",
      order: 10,
      kind: "boss",
      name: "Chaos",
      watch: {
        enterWhen: [{ type: "target", names: ["Chaos"] }],
      },
      cards: [
        {
          id: "implosion-swap",
          type: "lead",
          placement: "lead",
          mechanicName: "Longitudinal / Latitudinal Implosion",
          command: "Start in the unmarked half; cross after it explodes.",
          see: "Two opposite halves are marked, then the other two",
          detail:
            "The first marked pair detonates before the initially safe pair. Move into the first pair after it resolves; standing still catches the delayed blast.",
          cues: ["sequence"],
          castActionIds: [12625, 12626],
          castBar: {
            abilityName: "Longitudinal Implosion",
            alternateAbilityNames: ["Latitudinal Implosion"],
            sourceIds: ["console-games", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games", "mtqcapture", "game-data"],
          },
        },
        {
          id: "elemental-safe-zone",
          type: "mechanic",
          placement: "support",
          mechanicName: "Inferno / Cyclone",
          command: "Inferno: stay center. Cyclone: hug its edge for knockback.",
          see: "Fire leaves a small center circle, or a center tornado appears",
          detail:
            "Inferno makes the center the only safe area; spread there for Entropy circles. During Cyclone, avoid the tornado but stand close to it and aim toward a corner so the central knockback does not throw you off.",
          cues: ["knockback", "sequence"],
          castActionIds: [12645, 12647],
          castBar: {
            abilityName: "Inferno",
            alternateAbilityNames: ["Cyclone"],
            sourceIds: ["console-games", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games", "mtqcapture", "game-data"],
          },
        },
        {
          id: "bowels-role-resolution",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bowels of Agony",
          command: "Heal from 1 HP; stack donuts and spread circles.",
          see: "Everyone drops to 1 HP and receives a role-based debuff",
          detail:
            "Tanks and healers receive Dynamic Fluid and stack tightly when their donut detonates. DPS receive Entropy and spread their circles. Restore HP before either debuff resolves.",
          cues: ["donut", "spread"],
          castActionIds: [12649],
          castBar: {
            abilityName: "Bowels of Agony",
            sourceIds: ["console-games", "game-data"],
          },
          roleNotes: {
            healer: "Recover the party immediately; every player starts this mechanic at 1 HP.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games", "mtqcapture", "game-data"],
          },
        },
        {
          id: "dark-crystal-dps-check",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dark Crystal",
          command: "Kill the Dark Crystal before Dark Aether fills.",
          see: "Chaos leaves and a targetable crystal appears in the center",
          detail:
            "This is the encounter's DPS check. Chaos casts Soul of Chaos after the gauge rises; a full Dark Aether gauge wipes the raid.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-games", "mtqcapture"],
          },
        },
        {
          id: "chaotic-dispersion-tankbuster",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Chaotic Dispersion",
          command: "Tank: mitigate the heavy single-target hit.",
          see: "Chaos pulls his arm back at the main target",
          detail: "This is a heavy tankbuster; heal and mitigate it normally.",
          cues: ["tankbuster"],
          castActionIds: [12623],
          castBar: {
            abilityName: "Chaotic Dispersion",
            sourceIds: ["console-games", "game-data"],
          },
          roleNotes: {
            tank: "Use personal mitigation and keep Chaos faced away from the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["console-games", "mtqcapture", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-games",
      title: "Alphascape V1.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alphascape_V1.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "mtqcapture",
      title: "Alphascape V1.0 (Normal) Raid Guide",
      url: "https://www.youtube.com/watch?v=KkHXEFD21bw",
      kind: "video",
      author: "MTQcapture",
      revision: "2018-09-22",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
