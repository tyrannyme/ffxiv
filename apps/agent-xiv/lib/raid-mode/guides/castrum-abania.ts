import type { EncounterGuide } from "../types";

/**
 * Current post-6.4 mechanic descriptions are corroborated by independent dungeon guides; Subject
 * Number XXIV and Inferno IDs/action data are verified against the pinned local BossMod revision.
 */
export const CASTRUM_ABANIA_GUIDE = {
  schemaVersion: 3,
  id: "castrum-abania-en-generated-1",
  dutyId: "cfc:242",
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
      id: "magna-roader",
      order: 10,
      kind: "boss",
      name: "Magna Roader",
      bossNameId: 6263,
      watch: {
        enterWhen: [{ type: "target", names: ["Magna Roader"], nameIds: [6263] }],
      },
      cards: [
        {
          id: "wild-speed-cannon",
          type: "lead",
          placement: "lead",
          mechanicName: "Wild Speed",
          command: "Kill the Optios; fire a cannon only while it pauses.",
          see: "The Roader starts repeated lane charges as Optios man side cannons",
          detail:
            "Wild Speed does not end until a cannon shot hits the stationary Roader. The boss is invulnerable while moving, so do not spend the cannon shot during a charge.",
          cues: ["adds", "lane"],
          roleNotes: {
            tank: "Keep the Roader's charge lanes clear while the party kills the Optios.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "game-data"],
          },
        },
      ],
    },
    {
      id: "subject-number-xxiv",
      order: 20,
      kind: "boss",
      name: "Subject Number XXIV",
      bossNameId: 12392,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Subject Number XXIV"],
            nameIds: [12392],
          },
        ],
      },
      cards: [
        {
          id: "elemental-overload-plan",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Elemental Overload",
          command: "Read the element, then use its plan.",
          see: "The partywide Elemental Overload leaves Fire, Ice, or Lightning Loaded",
          detail:
            "Fire means cone dodges then stack; Ice means grid dodges then spread; Lightning means towers then spread line AoEs. The later Serial Magicks repeats that element's pattern under more pressure.",
          cues: ["sequence", "raidwide"],
          castActionIds: [33448, 33449, 33450, 33451, 33452, 33453],
          castBar: {
            abilityName: "Elemental Overload",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "lightning-towers-lines",
          type: "lead",
          placement: "lead",
          mechanicName: "Lightning Discrete / Serial Magicks",
          command: "Take one tower each; keep your line away from others.",
          see: "Two opposite lightning towers appear, then everyone receives a line AoE",
          detail:
            "An empty tower causes high partywide damage. In Serial Magicks, two pairs of opposite towers overlap with the personal lines, so claim a tower without aiming your line through another player.",
          cues: ["line-stack", "spread"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "inferno",
      order: 30,
      kind: "boss",
      name: "Inferno",
      bossNameId: 6268,
      watch: {
        enterWhen: [{ type: "target", names: ["Inferno"], nameIds: [6268] }],
      },
      cards: [
        {
          id: "legion-adds-tethers",
          type: "lead",
          placement: "lead",
          mechanicName: "Legion Adds",
          command: "Kite your Death Claw; burn the Packer.",
          see: "Two Death Claws tether players as a Packer walks to the rear device",
          detail:
            "A claw that reaches its tethered player incapacitates them. Keep running from your own claw while the party kills the Packer before its Quick Charge accelerates Inferno's next empowerment.",
          cues: ["adds", "sequence"],
          roleNotes: {
            tank: "Keep Inferno controlled while tethered players keep distance from their claws.",
            healer: "Watch tethered players; a caught claw incapacitates its target.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "empowered-ketu-slash",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Empowered Ketu Slash",
          command: "Mitigate Ketu Slash; cleanse its bleed.",
          see: "Inferno returns from the rear device with Empowered Ketu",
          detail:
            "Ketu Slash is a tankbuster. Empowered Ketu adds Bleeding, while the later enhancement also adds Vulnerability Up; heal and Esuna promptly.",
          cues: ["tankbuster"],
          roleNotes: {
            tank: "Use a cooldown before the empowered tankbuster.",
            healer: "Plan a burst heal and Esuna for Empowered Ketu Slash.",
          },
          castActionIds: [7974, 8331],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Castrum Abania",
      url: "https://ffxiv.consolegameswiki.com/wiki/Castrum_Abania",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Castrum Abania — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/castrum-abania",
      kind: "article",
      author: "Thonky",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Castrum Abania Dungeon Guide",
      url: "https://eorzeantavern.com/castrum-abania/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: Content Finder Condition and BNpcName sheets",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Castrum Abania modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Stormblood/Dungeon/D05CastrumAbania",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
