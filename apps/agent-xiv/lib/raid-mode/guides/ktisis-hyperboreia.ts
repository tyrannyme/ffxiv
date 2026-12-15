import type { EncounterGuide } from "../types";

/**
 * Covers the current Endwalker dungeon. Target and action identities are checked against the
 * current game sheets and BossMod; live objective mapping and cast-bar presentation still need a
 * client pass.
 */
export const KTISIS_HYPERBOREIA_GUIDE = {
  schemaVersion: 3,
  id: "ktisis-hyperboreia-en-generated-1",
  dutyId: "cfc:787",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "lyssa",
      order: 10,
      kind: "boss",
      name: "Lyssa",
      bossNameId: 10396,
      watch: {
        enterWhen: [{ type: "target", names: ["Lyssa"], nameIds: [10396] }],
      },
      cards: [
        {
          id: "frostbite-tracks",
          type: "lead",
          placement: "lead",
          mechanicName: "Frostbite and Seek",
          command: "Follow the tracks; stand behind their final crater.",
          see: "Snow obscures the arena and footprints cross between craters",
          detail:
            "Ignore earlier craters. The tracks end at Lyssa's exit crater; she reappears there facing inward and leaves only the space behind her safe.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "cgwiki", "prima"],
          },
        },
        {
          id: "icicall-lines-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Icicall + Heavy Smash",
          command: "Dodge the icicle lines, then stack on the marker.",
          see: "Three icicles appear and one player receives a stack marker",
          detail:
            "Frigid Stomp resolves before the icicles fire. Do not stack early if their lines still cover the floor; group after the final line has cleared.",
          cues: ["lane", "stack"],
          castActionIds: [25179, 25375, 25180],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "cgwiki", "bossmod", "action-sheet"],
          },
        },
      ],
    },
    {
      id: "ladon-lord",
      order: 20,
      kind: "boss",
      name: "Ladon Lord",
      bossNameId: 10398,
      watch: {
        enterWhen: [{ type: "target", names: ["Ladon Lord"], nameIds: [10398] }],
      },
      cards: [
        {
          id: "pyric-breath-heads",
          type: "lead",
          placement: "lead",
          mechanicName: "Pyric Breath",
          command: "Stand in the third matching an unlit head.",
          see: "One or two of Ladon Lord's heads swell and glow",
          detail:
            "Each glowing head fires into its own third of the arena. If both side heads glow, the front is safe; do not assume directly behind the boss is safe.",
          cues: ["cleave"],
          castActionIds: [25734, 25735, 25736],
          castBar: {
            abilityName: "Pyric Breath",
            sourceIds: ["cgwiki", "prima", "bossmod", "action-sheet"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod", "action-sheet"],
          },
        },
        {
          id: "pyric-spheres-gaps",
          type: "mechanic",
          placement: "support",
          mechanicName: "Pyric Spheres",
          command: "Take a gap between the spheres' cross-lines.",
          see: "Four fiery spheres appear around the arena",
          detail:
            "Each sphere fires a full cross through the room. Find the diagonal gap rather than trying to outrun a line after it starts.",
          cues: ["lane"],
          castActionIds: [25745],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod", "action-sheet"],
          },
        },
      ],
    },
    {
      id: "hermes",
      order: 30,
      kind: "boss",
      name: "Hermes",
      bossNameId: 10399,
      watch: {
        enterWhen: [{ type: "target", names: ["Hermes"], nameIds: [10399] }],
      },
      cards: [
        {
          id: "hermetica-panel-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Hermetica",
          command: "Read panel order; take the safe gap after each shot.",
          see: "Green panels form around the arena edge",
          detail:
            "Basic panels leave diagonal corners safe. Watch the panel spawn order and move through each newly opened gap after its line fires.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod"],
          },
        },
        {
          id: "true-bravery-interrupt",
          type: "mechanic",
          placement: "support",
          mechanicName: "True Bravery",
          command: "Interrupt the cast before Hermes gains Damage Up.",
          see: "Hermes begins casting True Bravery",
          detail:
            "Use an interrupt such as Interject or Head Graze. The buff lasts 20 seconds if the cast completes, so this is worth saving your interrupt for.",
          cues: ["raidwide"],
          castActionIds: [25907],
          castBar: {
            abilityName: "True Bravery",
            sourceIds: ["cgwiki", "prima", "bossmod", "action-sheet"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "prima", "bossmod", "action-sheet"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Ktisis Hyperboreia — Console Games Wiki",
      url: "https://ffxiv.consolegameswiki.com/wiki/Ktisis_Hyperboreia",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Ktisis Hyperboreia — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/ktisis-hyperboreia",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Endwalker — Ktisis Hyperboreia guide",
      url: "https://primagames.com/gaming/endwalker-ktisis-hyperboreia-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod Ktisis Hyperboreia encounter modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Dungeon/D04KtisisHyperboreia",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-sheet",
      title: "FFXIV Action data sheet",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/Action.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
