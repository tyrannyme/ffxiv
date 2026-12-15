import type { EncounterGuide } from "../types";

/**
 * Covers the Duty Support-era (6.3+) version. The former three-boss route is deliberately not
 * represented: Lahabrea & Igeyorhm and Ascian Prime are separate, current encounters.
 */
export const THE_AETHEROCHEMICAL_RESEARCH_FACILITY_GUIDE = {
  schemaVersion: 3,
  id: "the-aetherochemical-research-facility-en-generated-1",
  dutyId: "cfc:38",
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
      id: "regula-van-hydrus",
      order: 10,
      kind: "boss",
      name: "Regula van Hydrus",
      bossNameId: 3818,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Regula van Hydrus"],
            nameIds: [3818],
          },
        ],
      },
      cards: [
        {
          id: "regula-turrets",
          type: "lead",
          placement: "lead",
          mechanicName: "Magitek Turrets",
          command: "Kill the turrets before returning to Regula",
          see: "Turrets appear around the arena and tether or target party members",
          detail:
            "Turret Is fire tethered line attacks and Turret IIs place circle attacks. Unkilled turrets self-destruct for room-wide damage; clearing them also stops Regula's wall dashes.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "regula-magitek-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Magitek Spread",
          command: "Move behind Regula",
          see: "Regula begins a broad cone cast after the second turret set",
          cues: ["cleave"],
          castActionIds: [4316],
          castBar: {
            abilityName: "Magitek Spread",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "harmachis",
      order: 20,
      kind: "boss",
      name: "Harmachis",
      bossNameId: 3821,
      watch: {
        enterWhen: [{ type: "target", names: ["Harmachis"], nameIds: [3821] }],
      },
      cards: [
        {
          id: "harmachis-weighing-of-the-heart",
          type: "lead",
          placement: "lead",
          mechanicName: "Weighing of the Heart",
          command: "Naga: turn away · Machina: match count · Cobra: mitigate",
          see: "The form-change cast announces Harmachis's next shape",
          detail:
            "Anti-Naga means turn away for Petrifaction. Anti-Machina means read the enumeration count. Anti-Cobra warns the tank to mitigate Hood Swing. Harmachis can return to Sphinx without a warning cast.",
          cues: ["sequence"],
          castActionIds: [3790, 3792, 4328],
          castBar: {
            abilityName: "Weighing of the Heart",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "harmachis-petrifaction",
          type: "mechanic",
          placement: "support",
          mechanicName: "Petrifaction",
          command: "Turn away from Harmachis",
          see: "Anti-Naga Harmachis casts its gaze attack",
          detail:
            "Looking at the boss causes a long Petrification. Stay spread afterward for Circle of Flames.",
          cues: ["spread"],
          castActionIds: [4331],
          castBar: {
            abilityName: "Petrifaction",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "harmachis-ballistic-missile",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ballistic Missile",
          command: "Match the number on the enumeration marker",
          see: "A numbered rotating-sphere marker appears on a player in Anti-Machina form",
          detail:
            "That many players must share the hit. For the later Gaseous Bomb stack marker, bring the whole party together.",
          cues: ["stack"],
          castActionIds: [4334, 4335],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "lahabrea-igeyorhm",
      order: 30,
      kind: "boss",
      name: "Lahabrea & Igeyorhm",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Lahabrea", "Igeyorhm"],
            nameIds: [2143, 3822],
          },
        ],
      },
      cards: [
        {
          id: "ascians-star-fusion",
          type: "lead",
          placement: "lead",
          mechanicName: "Fire Sphere / Circle of Ice",
          command: "Stand on Frozen Stars; avoid Burning Stars",
          see: "Ice stars make donuts while burning stars mark circle explosions",
          detail:
            "When Esoteric Fusion tethers a pair, the usual ice-star safe spots are covered: stand at the tethered ice pair's collision point instead. Keep both Ascians near the same health.",
          cues: ["donut", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "ascians-end-of-days",
          type: "mechanic",
          placement: "support",
          mechanicName: "End of Days",
          command: "Line up between Lahabrea and the marked player",
          see: "Lahabrea begins the line-stack cast toward one player",
          cues: ["line-stack"],
          castActionIds: [31891],
          castBar: {
            abilityName: "End of Days",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ascian-prime",
      order: 40,
      kind: "boss",
      name: "Ascian Prime",
      bossNameId: 3823,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ascian prime", "Ascian Prime"],
            nameIds: [3823],
          },
        ],
      },
      cards: [
        {
          id: "ascian-prime-dualstar",
          type: "lead",
          placement: "lead",
          mechanicName: "Dualstar → Fusion Prime",
          command: "Read the closer pair; move after the first blast",
          see: "Tethered frozen and burning star pairs form at different distances",
          detail:
            "Ice first: begin in the middle, then run outward after the donut. Fire first: begin near the wall away from fire, then run middle. Read tether distance and color before the brief orange telegraphs; Sprint helps.",
          cues: ["donut", "sequence"],
          castActionIds: [31894, 31895],
          castBar: {
            abilityName: "Dualstar",
            followupAbilityNames: ["Fusion Prime"],
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "ascian-prime-universal-manipulation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Universal Manipulation",
          command: "Resolve the symbol on your expiring debuff",
          see: "A raidwide gives each player one of five expiry debuffs",
          detail:
            "Ancient Circle: stack center. Dark Whispers: spread. Ancient Frost: stack on its target. Burning Chains: paired players run apart. Bleeding only needs healing. There are no portals in the reworked duty.",
          cues: ["sequence", "spread"],
          castActionIds: [31900],
          castBar: {
            abilityName: "Universal Manipulation",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
        {
          id: "ascian-prime-arcane-revelation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Arcane Revelation",
          command: "Dodge the shades and player circles cleanly",
          see: "Ascian Prime becomes untargetable and an Arcane Sphere fills the power gauge",
          detail:
            "Expect shade cross or cone attacks with player circles, then heavy raidwide damage. Every failure adds Vulnerability Up before Annihilation; the gauge reaching 100% is fatal.",
          cues: ["raidwide", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "eorzean-tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Aetherochemical Research Facility",
      url: "https://ffxiv.consolegameswiki.com/wiki/Aetherochemical_Research_Facility",
      kind: "wiki",
      revision: "Updated for Patch 6.3",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "eorzean-tavern",
      title: "Aetherochemical Research Facility Dungeon Guide",
      url: "https://eorzeantavern.com/dungeons/heavensward/the-aetherochemical-research-facility/",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Aetherochemical Research Facility",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D06TheAetherochemicalResearchFacility",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: BNpcName and Action sheets",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
