import type { EncounterGuide } from "../types";

/**
 * Covers the normal CFC 90 trial. This intentionally excludes similarly named Extreme, Unreal, and
 * Ultimate encounters.
 */
export const THE_SINGULARITY_REACTOR_GUIDE = {
  schemaVersion: 3,
  id: "the-singularity-reactor-en-generated-1",
  dutyId: "cfc:90",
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
      id: "king-thordan",
      order: 10,
      kind: "boss",
      name: "King Thordan",
      bossNameId: 3632,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["King Thordan"],
            nameIds: [3632],
          },
        ],
      },
      cards: [
        {
          id: "thordan-lightning-storm",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Lightning Storm",
          command: "Spread from every lightning circle",
          see: "Lightning markers appear on players as ground circles appear on the rest",
          detail:
            "Keep your marked circle away from allies. The unmarked players must also leave the circles that appear beneath them; both hits resolve together.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "game-data"],
          },
        },
        {
          id: "thordan-dragons-gaze",
          type: "mechanic",
          placement: "support",
          mechanicName: "The Dragon's Gaze",
          command: "Turn away from Thordan",
          see: "Thordan begins the gaze after using The Dragon's Eye",
          detail:
            "Do not face the boss for the gaze. Looking at him inflicts Terror, which removes control of your character.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
        {
          id: "thordan-meteor-circles",
          type: "lead",
          placement: "lead",
          mechanicName: "Comet and Meteor Circles",
          command: "Destroy every circle before it lands",
          see: "Comet circles form at the edge and a Meteor Circle appears in the arena",
          detail:
            "Switch to the circles promptly while continuing to dodge the knights' attacks. Letting them resolve makes the final knight sequence substantially harder.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Singularity Reactor",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Singularity_Reactor",
      kind: "wiki",
      revision: "oldid 1439430",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Singularity Reactor — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-singularity-reactor",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "Local FFXIV game data — ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
