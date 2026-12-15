import type { EncounterGuide } from "../types";

/**
 * Covers CFC 790 only: The Mothercrystal normal trial, not The Minstrel's Ballad: Hydaelyn's Call.
 */
export const THE_MOTHERCRYSTAL_GUIDE = {
  schemaVersion: 3,
  id: "the-mothercrystal-en-generated-1",
  dutyId: "cfc:790",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "hydaelyn",
      order: 10,
      kind: "boss",
      name: "Hydaelyn",
      bossNameId: 10453,
      watch: {
        enterWhen: [{ type: "target", names: ["Hydaelyn"], nameIds: [10453] }],
        phases: [
          {
            id: "hydaelyn-opening",
            order: 1,
            name: "Hydaelyn",
            enterWhen: [{ type: "target", names: ["Hydaelyn"], nameIds: [10453] }],
          },
          {
            id: "crystals-of-light",
            order: 2,
            name: "Crystals of Light",
            enterWhen: [
              {
                type: "target",
                names: ["Crystal of Light"],
                nameIds: [10452],
              },
            ],
          },
          {
            id: "hydaelyn-return",
            order: 3,
            name: "Hydaelyn returns",
            enterWhen: [{ type: "target", names: ["Hydaelyn"], nameIds: [10453] }],
          },
        ],
      },
      cards: [
        {
          id: "dawn-mantle-read-weapon",
          type: "lead",
          placement: "lead",
          mechanicName: "Dawn Mantle",
          command: "Chakrams: go in. Staff: go out. Sword: take a diagonal.",
          see: "Hydaelyn casts Dawn Mantle and changes weapon color",
          detail:
            "These attacks have no ground telegraph. Red chakrams make a donut, green staff makes a point-blank circle, and blue sword and shield make a cardinal cross; resolve this before later stack or spread markers.",
          cues: ["donut", "cleave"],
          castActionIds: [27660],
          castBar: {
            abilityName: "Dawn Mantle",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "cgwiki", "bossmod"],
          },
        },
        {
          id: "crystals-destroy-and-read-ray",
          type: "mechanic",
          placement: "support",
          mechanicName: "Crystals of Light",
          command: "Destroy all six crystals; for the Ray, get far from its line.",
          see: "Six crystals appear and a bright line forms through the arena",
          detail:
            "The Conviction gauge reaching 100 wipes the party. Keep damage on the crystals while moving to the edge away from Hydaelyn's Ray; stack for Crystalline Stone III and spread Crystalline Blizzard III circles.",
          cues: ["adds", "line-stack"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "cgwiki", "bossmod"],
          },
        },
        {
          id: "crystallize-after-dawn-mantle",
          type: "mechanic",
          placement: "support",
          mechanicName: "Crystallize + Dawn Mantle",
          command: "Dodge the weapon first, then stack or spread the marker.",
          see: "A delayed stack or personal circles appear with the next weapon change",
          detail:
            "Earth is the stack and ice is the party spread. Do not pre-position for either marker: Dawn Mantle resolves first, then the delayed mechanic follows immediately.",
          cues: ["stack", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "cgwiki", "bossmod"],
          },
        },
        {
          id: "parhelion-step-through-lines",
          type: "mechanic",
          placement: "support",
          mechanicName: "Parhelion + Subparhelion",
          command: "Wait beside the first line, then step into its cleared path.",
          see: "Hydaelyn casts Parhelion and three chakram lanes appear in order",
          detail:
            "The same lanes return as Subparhelion in their original order. Start just outside the first lane, then move into it after it fires; this avoids the later two waves.",
          cues: ["lane", "sequence"],
          castActionIds: [26032, 27734],
          castBar: {
            abilityName: "Parhelion",
            followupAbilityNames: ["Subparhelion"],
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "cgwiki", "bossmod"],
          },
        },
        {
          id: "lightwave-echoes-stack-then-move",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lightwave + Echoes",
          command: "Stay stacked through Echoes, then move to the wave-safe gap.",
          see: "Hydaelyn casts Lightwave as staggered waves form at the edge",
          detail:
            "Echoes is a repeated stack immediately after Lightwave. Finish all its hits before moving: the waves travel slowly enough to relocate afterward, and leaving early can split the stack.",
          cues: ["stack", "sequence"],
          castActionIds: [26260],
          castBar: {
            abilityName: "Lightwave",
            sourceIds: ["icy-veins", "cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "eorzean-tavern", "cgwiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: CFC 790, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Mothercrystal modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Endwalker/Trial/T02Hydaelyn",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "Icy Veins: The Mothercrystal Full Trial Guide",
      url: "https://www.icy-veins.com/ffxiv/the-mothercrystal-full-trial-guide",
      kind: "article",
      author: "Lyra",
      revision: "2021-12-10",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Eorzean Tavern: The Mothercrystal Guide",
      url: "https://eorzeantavern.com/mothercrystal/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Console Games Wiki: The Mothercrystal",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Mothercrystal",
      kind: "wiki",
      revision: "oldid=1439382",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
