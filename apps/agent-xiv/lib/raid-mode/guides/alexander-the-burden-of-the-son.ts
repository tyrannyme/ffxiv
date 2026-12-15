import type { EncounterGuide } from "../types";

/** Covers A8N / the Burden of the Son. */
export const ALEXANDER_THE_BURDEN_OF_THE_SON_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-burden-of-the-son-en-generated-1",
  dutyId: "cfc:139",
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
      id: "onslaughter",
      order: 10,
      kind: "boss",
      name: "Onslaughter",
      bossNameId: 4707,
      watch: {
        enterWhen: [{ type: "target", names: ["Onslaughter"], nameIds: [4707] }],
      },
      cards: [
        {
          id: "steam-regulators",
          type: "lead",
          placement: "lead",
          mechanicName: "Steam Regulators",
          command: "Kill every Steam Regulator before it explodes.",
          see: "Four Steam Regulators spawn around the arena",
          detail:
            "Each regulator must be defeated promptly. Assign damage to the separate spawns; a regulator left alive through its explosion wipes the party.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "lodestone-guide"],
          },
        },
        {
          id: "onslaughter-megabeam",
          type: "mechanic",
          placement: "support",
          mechanicName: "Megabeam",
          command: "Move out of his front when he turns toward you.",
          see: "Onslaughter turns to face a party member",
          detail:
            "Megabeam is a lethal line through his facing direction. Keep the regulator assignment, but sidestep the beam rather than standing in front of him.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ravens-reminders", "lodestone-guide"],
          },
        },
      ],
    },
    {
      id: "brawler-and-vortexer",
      order: 20,
      kind: "boss",
      name: "Brawler & Vortexer",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Brawler", "Vortexer"],
            nameIds: [4703, 4706],
          },
        ],
      },
      cards: [
        {
          id: "separate-pairs",
          type: "mechanic",
          placement: "support",
          mechanicName: "Paired guardians",
          command: "Tank the two guardians on separate sides.",
          see: "Brawler and Vortexer become targetable together",
          detail:
            "Give each guardian its own tank and side so their attacks do not overlap the party. This also leaves room to react to Brawler's drill and cannon attacks.",
          cues: ["sequence"],
          roleNotes: {
            tank: "Keep your guardian faced away from the other tank and party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["ravens-reminders", "lodestone-guide"],
          },
        },
        {
          id: "brawler-double-blaster",
          type: "lead",
          placement: "lead",
          mechanicName: "Double Blaster",
          command: "Stack with the marked tank to share Double Blaster.",
          see: "Brawler uses Double Blaster on its tank",
          detail:
            "Single Blaster is for the tank alone; Double Blaster is shared damage. Healers should be ready for the hit while the tanks maintain their separate sides.",
          cues: ["stack", "tankbuster"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["ravens-reminders", "lodestone-guide"],
          },
        },
      ],
    },
    {
      id: "blaster-and-swindler",
      order: 30,
      kind: "boss",
      name: "Blaster & Swindler",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Blaster", "Swindler"],
            nameIds: [4699, 4705],
          },
        ],
      },
      cards: [
        {
          id: "high-low-arithmeticks",
          type: "lead",
          placement: "lead",
          mechanicName: "High / Low Arithmeticks",
          command: "Stand on the floor height opposite your debuff.",
          see: "You receive a red High or purple Low debuff",
          detail:
            "A High debuff needs the low floor and a Low debuff needs the high floor. Read your own debuff before moving; using the matching height deals heavy damage.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "ravens-reminders"],
          },
        },
      ],
    },
    {
      id: "brute-justice",
      order: 40,
      kind: "boss",
      name: "Brute Justice",
      bossNameId: 4708,
      watch: {
        enterWhen: [{ type: "target", names: ["Brute Justice"], nameIds: [4708] }],
      },
      cards: [
        {
          id: "apocalyptic-ray",
          type: "lead",
          placement: "lead",
          mechanicName: "Apocalyptic Ray",
          command: "Get behind Brute Justice before the cone fires.",
          see: "Brute Justice begins casting toward a party member",
          detail:
            "The sustained frontal cone rapidly applies damage and Vulnerability Up. Move behind him rather than trying to sidestep through the cone.",
          cues: ["cleave"],
          castBar: {
            abilityName: "Apocalyptic Ray",
            sourceIds: ["gamer-escape", "ravens-reminders"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "ravens-reminders", "lodestone-guide"],
          },
        },
        {
          id: "double-rocket-punch",
          type: "mechanic",
          placement: "support",
          mechanicName: "Double Rocket Punch",
          command: "Both tanks stand together to share the punch.",
          see: "Brute Justice targets the main tank for Double Rocket Punch",
          detail:
            "This is shared tank damage, not a solo buster. The off-tank joins the target in front while the rest of the party stays clear of the boss's facing direction.",
          cues: ["stack", "tankbuster"],
          roleNotes: {
            tank: "Use mitigation and stack together in front for the shared hit.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "lodestone-guide"],
          },
        },
        {
          id: "super-jump",
          type: "mechanic",
          placement: "support",
          mechanicName: "Super Jump",
          command: "Bait the jump away; everyone else stays clear.",
          see: "Brute Justice selects the farthest player for Super Jump",
          detail:
            "The landing is a heavy area attack. One player—commonly a tank—takes distance to bait it while the party avoids the landing zone.",
          cues: ["proximity"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "ravens-reminders", "lodestone-guide"],
          },
        },
        {
          id: "j-kick",
          type: "mechanic",
          placement: "reference",
          mechanicName: "J Kick",
          command: "Run away from the center before he lands.",
          see: "Brute Justice jumps away toward the arena center",
          detail:
            "J Kick deals proximity damage on landing. Spread from the landing point, then prepare for the individual guardians' familiar mechanics after he separates.",
          cues: ["proximity", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamer-escape", "ravens-reminders"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cfc-packet",
      title: "Raid Mode authoring packet: CFC 139",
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
      id: "gamer-escape",
      title: "Alexander - The Burden of the Son",
      url: "https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Burden_of_the_Son",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ravens-reminders",
      title: "Alexander – The Burden of the Son (A8)",
      url: "https://ravensreminders.com/tldrguide/alexander-the-burden-of-the-son/",
      kind: "article",
      author: "Raven's Reminders",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "lodestone-guide",
      title: "Alexander Midas Floor 4 - The Burden of the Son",
      url: "https://na.finalfantasyxiv.com/lodestone/character/11790367/blog/2802800",
      kind: "community",
      author: "Sad Senpai",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
