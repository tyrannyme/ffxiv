import type { EncounterGuide } from "../types";

/** Reaction-first guide for the level 50 Hard trial, not Extreme or Unreal. */
export const THE_WHORLEATER_HARD_GUIDE = {
  schemaVersion: 3,
  id: "the-whorleater-hard-en-generated-1",
  dutyId: "cfc:72",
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
      id: "leviathan",
      order: 10,
      kind: "boss",
      name: "Leviathan",
      bossNameId: 2505,
      watch: {
        enterWhen: [{ type: "target", names: ["Leviathan"], nameIds: [2505] }],
      },
      cards: [
        {
          id: "converter-blocks-tidal-wave",
          type: "lead",
          placement: "lead",
          mechanicName: "Elemental Converter → Tidal Wave",
          command: "Activate the operable converter before Tidal Wave.",
          see: "Leviathan starts repeated Spinning Dives and the converter becomes operable",
          detail:
            "Run to the converter end and interact as soon as it is operable. Without its shield, Tidal Wave wipes the party. Kill Gyre Spumes promptly so they cannot drain its energy.",
          cues: ["raidwide", "adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "ravens", "bossmod"],
          },
        },
        {
          id: "water-plume-opposite-end",
          type: "mechanic",
          placement: "support",
          mechanicName: "Body Slam / Spinning Dive",
          command: "Run to the end opposite the water plume.",
          see: "A large water plume rises at one end or side of the ship",
          detail:
            "The plume marks where Leviathan will strike. Get clear before Body Slam; during the later dive sequence, the same cue precedes Spinning Dive and its knockback.",
          cues: ["knockback", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "adds-priority-spume-wavetooth",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gyre Spumes and Wavetooth Sahagin",
          command: "Kill Gyre Spumes, then Wavetooth Sahagin first.",
          see: "Four Gyre Spumes appear, or a Wavetooth Sahagin joins the deck",
          detail:
            "Spumes drain the converter needed for Tidal Wave. Wavetooths can cover the deck with Dreadstorm puddles that inflict Hysteria; kill them before the less-dangerous Wavespines.",
          cues: ["adds", "poison"],
          castActionIds: [1865],
          castBar: {
            abilityName: "Dreadstorm",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "head-tail-safe-damage",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Veil and Mantle of the Whorl",
          command: "Attack the body side that does not reflect you.",
          see: "Leviathan's Head and Tail emerge at opposite ends",
          detail:
            "Magic attacks belong on the Head; physical ranged attacks belong on the Tail. Their health is shared. Melee may attack either, though the Tail permits positionals.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "ravens", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Whorleater (Hard)",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Whorleater_(Hard)",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "The Whorleater (Hard) — Trial Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/the-whorleater-hard",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens",
      title: "Whorleater, The (Hard)",
      url: "https://ravensreminders.com/tldrguide/whorleater-the-hard/",
      kind: "community",
      author: "Raven's Reminders",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "The Whorleater (Hard) Trial Guide — Leviathan Mechanics",
      url: "https://eorzeantavern.com/the-whorleater-hard/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Whorleater (Hard)",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Trial/T09WhorleaterH/T09WhorleaterH.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 72 and BNpcName 2505",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
