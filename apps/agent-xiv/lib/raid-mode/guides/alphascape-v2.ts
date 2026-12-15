import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Alphascape V2.0 (O10N). The fight is one encounter; the add intermission
 * remains on the same surface.
 */
export const ALPHASCAPE_V2_GUIDE = {
  schemaVersion: 3,
  id: "alphascape-v2-en-generated-1",
  dutyId: "cfc:588",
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
      id: "midgardsormr",
      order: 10,
      kind: "boss",
      name: "Midgardsormr",
      bossNameId: 7641,
      watch: {
        enterWhen: [{ type: "target", names: ["Midgardsormr"], nameIds: [7641] }],
      },
      cards: [
        {
          id: "ambient-aether-spins",
          type: "lead",
          placement: "lead",
          mechanicName: "Ambient Aether",
          command: "Read both spins: out, in, or corner.",
          see: "Midgardsormr performs two horizontal spins or vertical flips",
          detail:
            "Two horizontal spins mean leave his hitbox; horizontal then vertical means stand inside it; two vertical flips make a + through him, so take a far corner. The spin animation—not a cast bar—is the reaction cue.",
          cues: ["donut", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamerescape", "tj-pedia"],
          },
        },
        {
          id: "add-phase-keys",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ancient Dragon and Immortal Keys",
          command: "Kill all Keys, then finish the Dragon fast.",
          see: "Midgardsormr leaves and an Ancient Dragon with eight tethered Keys appears",
          detail:
            "The Keys keep the dragon invulnerable. Tank the dragon facing away while the party destroys every Key; finish before Midgardsormr's Aether reaches 100 or Protostar wipes the raid.",
          cues: ["adds"],
          roleNotes: {
            tank: "Face the Ancient Dragon away; Frost Breath is a frontal cone.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "tj-pedia"],
          },
        },
        {
          id: "northern-cross-thin-ice",
          type: "mechanic",
          placement: "support",
          mechanicName: "Northern Cross",
          command: "Pre-position; make one deliberate slide.",
          see: "Northern Cross damages the raid and coats the floor in Thin Ice",
          detail:
            "Any movement becomes a long slide. Watch the following Ambient Aether spins and slide once toward its safe area; avoid steering repeatedly into an unsafe lane.",
          cues: ["sequence"],
          castActionIds: [13861],
          castBar: {
            abilityName: "Northern Cross",
            sourceIds: ["game-data", "console-wiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamerescape", "game-data"],
          },
        },
        {
          id: "ice-storm-puddles",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ice-Storm",
          command: "Drop ice puddles at an outer edge.",
          see: "Two players receive large white ice-circle markers",
          detail:
            "The markers leave growing puddles that inflict Frostbite. Put them at the edge, preferably corners, without blocking the next Ambient Aether safe spot.",
          cues: ["poison"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamerescape", "tj-pedia"],
          },
        },
        {
          id: "exaflare-columns",
          type: "mechanic",
          placement: "support",
          mechanicName: "Exaflare",
          command: "Step behind the first flare in its column.",
          see: "Arrow AoEs appear on an arena edge and begin travelling across it",
          detail:
            "Each column fires only once. After its first blast, move into the cleared space behind that Exaflare while also avoiding any Cauterize lane.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamerescape"],
          },
        },
        {
          id: "akh-rhai-pulses",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Akh Rhai",
          command: "Move out after the first pulse.",
          see: "Energy erupts beneath two players in repeating circles",
          detail:
            "The first hit is unavoidable, but the circles continue pulsing and quickly kill anyone who stays in them.",
          cues: ["spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["console-wiki", "gamerescape", "ffxiv-pocket"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "console-wiki",
      title: "Alphascape V2.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alphascape_V2.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamerescape",
      title: "Alphascape V2.0",
      url: "https://ffxiv.gamerescape.com/wiki/Alphascape_V2.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tj-pedia",
      title: "Alphascape V2.0 raid guide",
      url: "https://www.tjpedia.com/guides/alphascape-v2-0-raid-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-pocket",
      title: "Alphascape V2.0 (Normal)",
      url: "https://ffxivguide.akurosia.org/sb/alphascape-v2-0.html",
      kind: "article",
      author: "FFXIV Pocket Guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, BNpcBase, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
