import type { EncounterGuide } from "../types";

/**
 * Identity and action IDs are verified from local game data and BossMod; player-facing tells are
 * corroborated with current guides.
 */
export const THE_BINDING_COIL_OF_BAHAMUT_TURN_5_GUIDE = {
  schemaVersion: 3,
  id: "the-binding-coil-of-bahamut-turn-5-en-generated-1",
  dutyId: "cfc:97",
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
      id: "twintania",
      order: 10,
      kind: "boss",
      name: "Twintania",
      bossNameId: 1482,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Twintania"],
            nameIds: [1482],
          },
        ],
        phases: [
          {
            id: "divebombs",
            order: 10,
            name: "Divebombs",
            enterWhen: [{ type: "cast", actionIds: [1247] }],
          },
          {
            id: "twisters-and-dreadknights",
            order: 20,
            name: "Twisters & Dreadknights",
            enterWhen: [{ type: "cast", actionIds: [1249] }],
          },
        ],
      },
      cards: [
        {
          id: "twintania-twister",
          type: "lead",
          placement: "lead",
          mechanicName: "Twister",
          command: "Keep moving apart until Twister resolves",
          see: "Twintania begins the 2-second Twister cast",
          detail:
            "A mine forms where a selected player stops; its detonation is lethal and can throw others into the death wall. Keep Twintania focused so the cast is always visible, and do not retrace another player's path.",
          cues: ["spread", "sequence"],
          castActionIds: [1249],
          castBar: {
            abilityName: "Twister",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "twintania-divebomb",
          type: "mechanic",
          placement: "support",
          mechanicName: "Divebomb",
          command: "On the green mark, move with your assigned group",
          see: "A green circle marks a player while Twintania is airborne",
          detail:
            "Use a pre-agreed pair of safe positions and return after each pass. The line has massive knockback and commonly sends hit players into the death wall; Divebombs come in sets of three.",
          cues: ["lane", "knockback"],
          castActionIds: [1247],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "twintania-aetheric-profusion",
          type: "mechanic",
          placement: "support",
          mechanicName: "Aetheric Profusion",
          command: "Stand in a Neurolink before Twintania returns",
          see: "Twintania reappears after the Divebomb add phase",
          detail:
            "The returning raidwide instantly defeats anyone outside a Neurolink. The action has no cast bar, so use the reappearance and prepared puddles as the cue; leave the puddle after the hit.",
          cues: ["raidwide"],
          castActionIds: [1248],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "twintania-dreadknight",
          type: "mechanic",
          placement: "support",
          mechanicName: "Dreadknight",
          command: "Kill or stun the Dreadknight before it reaches its target",
          see: "A Dreadknight spawns in the arena center and stuns a player",
          detail:
            "The target dies instantly if it reaches them. Stay clear of the center until it selects a target; Twisters continue while it is alive.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "twintania-hatch",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hatch",
          command: "Take the purple orb in a Neurolink",
          see: "A purple marker and a chasing orb appear in the final phase",
          detail:
            "The orb explodes on its marked target or first contact. Outside a Neurolink, the hit is usually fatal; assign a tank to absorb it while the other tank keeps Twintania over a Neurolink.",
          cues: ["sequence"],
          castActionIds: [1256],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "twintania-fireball-and-conflagration",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Fireball & Conflagration",
          command: "Stack Fireball with your group; kill the fire dome",
          see: "A red triangle marks Fireball; a blue circle marks Conflagration",
          detail:
            "Split before the phase so the Fireball group can share its damage. The Conflagration target should place the dome under Twintania for the party to destroy before it kills those trapped inside.",
          cues: ["stack", "adds"],
          castActionIds: [1245, 1246],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "twintania-death-sentence",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Death Sentence",
          command: "Mitigate the tankbuster and prepare to heal through Infirmity",
          see: "Twintania begins casting Death Sentence on the highest-enmity tank",
          detail:
            "From the Fireball phase onward it severely reduces healing received and can be followed closely by Plummet. Tanks plan mitigation and swaps; healers pre-shield and stabilize the target.",
          cues: ["tankbuster"],
          castActionIds: [1458],
          castBar: {
            abilityName: "Death Sentence",
            sourceIds: ["cgwiki", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
    {
      id: "unsynced-note",
      order: 20,
      kind: "note",
      name: "Unsynced runs",
      cards: [
        {
          id: "twintania-unsynced-skips",
          type: "duty-note",
          placement: "reference",
          when: "Running with Unrestricted Party",
          severity: "useful",
          command: "Expect phase skips; react only to tells that appear",
          detail:
            "This guide describes the synced level-50 encounter. Modern unsynced damage can end the fight before later phase signals, so do not wait for a skipped mechanic or treat the phase order as a required rotation.",
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "community-unsynced"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Binding Coil of Bahamut - Turn 5",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_5",
      kind: "wiki",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tavern",
      title: "T5 - Twintania Guide | FFXIV Binding Coil Turn 5",
      url: "https://eorzeantavern.com/turn-5/",
      kind: "article",
      author: "Eorzean Tavern",
      revision: "retrieved 2026-08-09",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: T05Twintania",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Raid/T05Twintania",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "community-unsynced",
      title: "Zodiac light farming - Binding Coil",
      url: "https://www.reddit.com/r/ffxiv/comments/10z6cp6/zodiac_light_farming_binding_coil/",
      kind: "community",
      revision: "2023-02-08",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
