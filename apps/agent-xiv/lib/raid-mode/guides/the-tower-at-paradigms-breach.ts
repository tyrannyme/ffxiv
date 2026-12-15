import type { EncounterGuide } from "../types";

/**
 * Target identities and action names are checked against current local game data/BossMod; visible
 * priorities are synthesized from two current practitioner references. Deliberately sparse around
 * random geometry.
 */
export const THE_TOWER_AT_PARADIGMS_BREACH_GUIDE = {
  schemaVersion: 3,
  id: "the-tower-at-paradigms-breach-en-generated-1",
  dutyId: "cfc:779",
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
      id: "knave-of-hearts",
      order: 10,
      kind: "boss",
      name: "Knave of Hearts",
      watch: {
        enterWhen: [{ type: "target", names: ["Knave of Hearts"], nameIds: [9955] }],
      },
      cards: [
        {
          id: "knave-of-hearts-copied-lunge",
          type: "lead",
          placement: "lead",
          mechanicName: "Copied Knaves",
          command: "Use a block to stop the copied Knaves' knockback.",
          see: "Copies appear at the arena edge and begin their charge",
          detail:
            "Keep the spawned blocks between you and the charging Knave. The knockback otherwise throws players from the platform.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "hansel-and-gretel",
      order: 20,
      kind: "boss",
      name: "Hansel and Gretel",
      watch: {
        enterWhen: [{ type: "target", names: ["Hansel", "Gretel"], nameIds: [9988, 9989] }],
      },
      cards: [
        {
          id: "hansel-and-gretel-separate",
          type: "lead",
          placement: "lead",
          mechanicName: "Stronger Together",
          command: "Tanks: keep Hansel and Gretel apart.",
          see: "The two bosses move together and tether",
          detail:
            "Their tether gives both bosses both upgrades, making the phase slower and more dangerous. The shielded boss reflects attacks from its rear and flanks; use its exposed front.",
          cues: ["sequence"],
          roleNotes: {
            tank: "Keep one boss each, separated, and face the shielded boss toward the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
        {
          id: "hansel-and-gretel-lamentation",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lamentation",
          command: "Finish both bosses together when possible.",
          see: "One twin dies while the other remains",
          detail:
            "The survivor repeatedly uses heavy alliance-wide Lamentation. Healers should stabilize it; coordinated damage avoids a draining struggle phase.",
          cues: ["raidwide"],
          roleNotes: {
            healer: "Use raid mitigation and recovery until the remaining twin dies.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "red-girl",
      order: 40,
      kind: "boss",
      name: "Red Girl",
      watch: {
        enterWhen: [{ type: "target", names: ["Red Girl"], nameIds: [9950] }],
      },
      cards: [
        {
          id: "red-girl-hacking-colors",
          type: "lead",
          placement: "lead",
          mechanicName: "Hacking intermission",
          command: "Match the Wave color; shoot pylons in the opposite color.",
          see: "You become a hacking program and the Red Sphere appears",
          detail:
            "Swap color before Wave: White or Wave: Black resolves, then destroy opposite-colored walls and pylons. Pylons block damage to the Red Sphere; failing your alliance's hack can wipe that party and delay recovery.",
          cues: ["adds", "sequence"],
          castActionIds: [24973, 24974],
          castBar: {
            abilityName: "Wave: White",
            alternateAbilityNames: ["Wave: Black"],
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
        {
          id: "red-girl-sublime-transition",
          type: "mechanic",
          placement: "support",
          mechanicName: "Sublime Transcendence",
          command: "Heal up before the hacking transition.",
          see: "Red Girl begins the transition after a raidwide",
          detail:
            "You cannot receive normal healing during the hacking intermission; enter it healthy.",
          cues: ["raidwide"],
          roleNotes: {
            healer: "Top the alliance before control changes to the hacking program.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
      ],
    },
    {
      id: "false-idol",
      order: 60,
      kind: "boss",
      name: "False Idol",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["False Idol", "Her Inflorescence"],
            nameIds: [9948, 9949],
          },
        ],
      },
      cards: [
        {
          id: "false-idol-pillar-impact",
          type: "lead",
          placement: "lead",
          mechanicName: "Pillar Impact",
          command: "Take the first knockback toward the second pillar.",
          see: "Two giant pillars appear in sequence",
          detail:
            "Stand in front of the first pillar so its knockback sends you toward the second, then reverse for the next hit. Being pushed off the transformed platform is fatal.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
        {
          id: "false-idol-towerfall",
          type: "mechanic",
          placement: "support",
          mechanicName: "Towerfall",
          command: "Move clear of the pillars' falling direction.",
          see: "The two pillars begin to tilt after Pillar Impact",
          detail: "Use the pillars' visible lean, not their shadows, to choose a clear lane.",
          cues: ["lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamer-escape", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "xivapi",
      title: "XIVAPI: ContentFinderCondition 779",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/779?fields=Name,ContentType,ItemLevelRequired,ClassJobLevelRequired,TerritoryType,Image",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Tower at Paradigm's Breach",
      url: "https://ffxiv.consolegameswiki.com/wiki/Tower_at_Paradigm%27s_Breach",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamer-escape",
      title: "The Tower at Paradigm's Breach",
      url: "https://ffxiv.gamerescape.com/wiki/The_Tower_at_Paradigm%27s_Breach",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Tower at Paradigm's Breach modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Shadowbringers/Alliance",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
