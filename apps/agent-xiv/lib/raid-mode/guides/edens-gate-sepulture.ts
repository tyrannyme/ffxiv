import type { EncounterGuide } from "../types";

/** Covers Eden's Gate: Sepulture (Normal). */
export const EDENS_GATE_SEPULTURE_GUIDE = {
  schemaVersion: 3,
  id: "edens-gate-sepulture-en-generated-1",
  dutyId: "cfc:689",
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
      id: "titan",
      order: 10,
      kind: "boss",
      name: "Titan",
      watch: {
        enterWhen: [{ type: "target", names: ["Titan"] }],
      },
      cards: [
        {
          id: "titan-evil-earth",
          type: "lead",
          placement: "lead",
          mechanicName: "Evil Earth",
          command: "Let the first tile explode, then step onto it.",
          see: "One floor tile pulses orange before nearby tiles begin lighting up",
          detail:
            "The blasts spread outward in waves. The tile that just exploded is safe for the next wave, so move with the chain instead of fleeing across the platform.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game8", "tavern"],
          },
        },
        {
          id: "titan-seismic-wave",
          type: "mechanic",
          placement: "support",
          mechanicName: "Seismic Wave",
          command: "Hide behind the boulder that remains.",
          see: "After two boulders fall, one crumbles away and Titan faces the survivor",
          detail:
            "Put the surviving boulder directly between you and Titan. The open platform is not safe from the blast.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "tavern"],
          },
        },
        {
          id: "titan-geocrush",
          type: "mechanic",
          placement: "support",
          mechanicName: "Geocrush",
          command: "Move toward Titan's landing point, or use knockback immunity.",
          see: "Titan leaps and a knockback marker appears around where he lands",
          detail:
            "The landing knocks the party away. Start close enough that the push carries you across the platform rather than off its edge.",
          cues: ["knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "tavern"],
          },
        },
        {
          id: "titan-fists",
          type: "mechanic",
          placement: "support",
          mechanicName: "Massive Landslide",
          command: "Start in front, then move to the sides.",
          see: "Titan enlarges his fists and the side tiles are about to be smashed",
          detail:
            "The first smash leaves the front safe; its follow-up reverses that safety. Treat it as one immediate front-to-side swap.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["game8", "tavern"],
          },
        },
        {
          id: "titan-wheels-magnitude",
          type: "mechanic",
          placement: "support",
          mechanicName: "Fault Zone → Magnitude 5.0",
          command: "Stand beside each charge, then run into Titan for the donut.",
          see: "Titan changes to wheels, charges a lane, then stops after a series of dashes",
          detail:
            "Never stand in front of a charge; choose the side with room for its knockback. After the final dash, Magnitude 5.0 is a donut, so get inside Titan's hitbox.",
          cues: ["knockback", "donut"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game8", "tavern"],
          },
        },
        {
          id: "titan-bomb-boulders",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Bomb Boulders",
          command: "Move into space that has already exploded.",
          see: "Bomb boulders land in a pattern; a Cobalt Bomb grows much larger",
          detail:
            "Bombs detonate in their drop order. Let one clear, then use its space; give the enlarged Cobalt Bomb extra distance.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "game8", "tavern"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Eden's Gate: Sepulture",
      url: "https://ffxiv.consolegameswiki.com/wiki/Eden%27s_Gate%3A_Sepulture",
      kind: "wiki",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game8",
      title: "E4 Raid Guide (Normal)",
      url: "https://game8.co/games/Final-Fantasy-XIV/archives/468583",
      kind: "article",
      author: "Game8",
      revision: "updated-2024-08-27",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tavern",
      title: "E4N Titan Raid Guide – Eden's Gate: Sepulture",
      url: "https://eorzeantavern.com/e4n-titan/",
      kind: "community",
      author: "Eorzean Tavern",
      revision: "retrieved-2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and Action",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
