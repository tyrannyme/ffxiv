import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. CFC and target identities are verified from local game sheets; visual
 * reaction advice is corroborated by current normal-mode encounter references.
 */
export const ALEXANDER_THE_EYES_OF_THE_CREATOR_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-eyes-of-the-creator-en-generated-1",
  dutyId: "cfc:186",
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
      id: "faust-z",
      order: 10,
      kind: "boss",
      name: "Faust Z",
      bossNameId: 5169,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Faust Z", "faust z"],
            nameIds: [5169],
          },
        ],
      },
      cards: [
        {
          id: "faust-z-shared-cleave",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Frontal cleave",
          command: "Both tanks share the front; keep everyone else behind.",
          see: "Faust Z faces the main tank before its heavy frontal hit",
          detail:
            "The cleave is intended to be split by both tanks. Keep Faust Z faced away from the party so only the tanks take it.",
          cues: ["cleave", "tankbuster"],
          roleNotes: {
            tank: "Stand together in front and use mitigation for the shared cleave.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "refurbisher-0",
      order: 20,
      kind: "boss",
      name: "Refurbisher 0",
      bossNameId: 5170,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Refurbisher 0", "refurbisher 0"],
            nameIds: [5170],
          },
        ],
      },
      cards: [
        {
          id: "refurbisher-lava-adds",
          type: "lead",
          placement: "lead",
          mechanicName: "Revived adds and lava",
          command: "Revive adds, then pull and kill them in marked lava.",
          see: "A Power Generator can be carried beside a scrap pile; a quadrant is marked for lava",
          detail:
            "Use a generator to revive the scrap, then have the off-tank move the add into the next lava quadrant and kill it before lava arrives. A living add in lava wipes the raid; failing this cycle lets Refurbisher 0 rebuild toward Scrap Storm.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Off-tank the revived add into the marked quadrant. Main tank: do not carry a generator, because boss hits can make you drop it permanently.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape"],
          },
        },
        {
          id: "refurbisher-full-metal-faust",
          type: "mechanic",
          placement: "support",
          mechanicName: "Full Metal Faust",
          command: "Run from its northwest arrival; drag it southeast and burn it.",
          see: "Full Metal Faust spawns in the northwest and Refurbisher 0 becomes untargetable",
          detail:
            "Its arrival is proximity damage. The lava sequence reaches southeast last, so the off-tank should take Faust there while the party kills it; if it is alive when lava catches it, the raid wipes.",
          cues: ["adds", "proximity"],
          roleNotes: {
            tank: "Pick up Full Metal Faust and take it to southeast—the final lava quadrant.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape"],
          },
        },
        {
          id: "refurbisher-scrap-burst",
          type: "mechanic",
          placement: "support",
          mechanicName: "Scrap Burst",
          command: "Hide behind a fallen meteor for the follow-up blast.",
          see: "Orange markers land scrap meteors on selected players",
          detail:
            "The meteor impacts are harmless. Use one as line-of-sight cover for the following raidwide, or take damage and a Bleeding debuff.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "tjpedia"],
          },
        },
        {
          id: "refurbisher-scrapline",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Scrapline",
          command: "Move behind Refurbisher 0.",
          see: "The boss begins a large frontal cone attack",
          detail: "The cone covers most of the front of the arena, including tanks.",
          cues: ["cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "tjpedia"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cfc-packet",
      title: "Raid Mode authoring packet: CFC 186",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/ContentFinderCondition.csv",
      kind: "game-data",
      revision: "generated-duty-catalog:fc5ba26c83790e65739c4c6ec5dbec5dc1e50d88",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bnpc-name",
      title: "BNpcName.csv",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "auto-duty",
      title: "AutoDuty route: Alexander - The Eyes of the Creator",
      url: "https://github.com/ffxivcode/AutoDuty",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Alexander - The Eyes of the Creator",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Eyes_of_the_Creator",
      kind: "wiki",
      revision: "oldid 1335443",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "Alexander - The Eyes of the Creator",
      url: "https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Eyes_of_the_Creator",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tjpedia",
      title: "Alexander - The Eyes of the Creator raid guide",
      url: "https://www.tjpedia.com/guides/alexander-the-eyes-of-the-creator-raid-guide",
      kind: "community",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
