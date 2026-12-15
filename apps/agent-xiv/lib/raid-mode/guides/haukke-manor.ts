import type { EncounterGuide } from "../types";

/**
 * Identity and current post-6.1 boss actions are verified against game data and BossMod; route
 * advice is checked against current practitioner guides and the current AutoDuty path.
 */
export const HAUKKE_MANOR_GUIDE = {
  schemaVersion: 3,
  id: "haukke-manor-en-generated-1",
  dutyId: "cfc:6",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T10:31:26.000Z",
  tracking: {
    mode: "sequence",
  },
  sections: [
    {
      id: "manor-maidservants",
      order: 1,
      kind: "trash",
      name: "Manor patrols",
      cards: [
        {
          id: "maidservant-dark-mist",
          type: "duty-note",
          placement: "lead",
          when: "A roaming Manor Maidservant joins the pull",
          severity: "wipe-risk",
          command: "Focus it; interrupt Dark Mist or leave the circle.",
          see: "A succubus patrol stops and begins a long point-blank cast",
          detail:
            "Maidservants can wander into a pack after it is engaged. Dark Mist inflicts Terror if it lands, so do not let an unexpected patrol disable the tank or healer.",
          cues: ["adds"],
          castBar: {
            abilityName: "Dark Mist",
            sourceIds: ["cgwiki", "thonky", "xivapi-actions"],
          },
          roleNotes: {
            tank: "Use Interject when the cast bar flashes.",
            ranged: "Use Head Graze if the tank does not interrupt it.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "thonky", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "manor-claviger",
      order: 10,
      kind: "boss",
      name: "Manor Claviger",
      bossNameId: 423,
      watch: {
        enterWhen: [{ type: "target", names: ["Manor Claviger"], nameIds: [423] }],
      },
      cards: [
        {
          id: "claviger-dark-mist",
          type: "lead",
          placement: "lead",
          mechanicName: "Dark Mist",
          command: "Interrupt Dark Mist or leave the boss's circle.",
          see: "The Claviger begins a long point-blank cast",
          detail:
            "The large circle is the only attack here that needs advance attention. Stun or interrupt it when available; otherwise move outside the telegraph before the cast ends.",
          cues: ["cleave"],
          castActionIds: [705],
          castBar: {
            abilityName: "Dark Mist",
            sourceIds: ["bossmod", "cgwiki", "xivapi-actions"],
          },
          roleNotes: {
            tank: "Interject or stun the cast without turning the boss into the party.",
            ranged: "Head Graze can stop the cast if it is flashing.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "cgwiki", "icy-veins", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "cellarage-route",
      order: 15,
      kind: "note",
      name: "Route to the cellarage",
      cards: [
        {
          id: "green-key-backtrack",
          type: "duty-note",
          placement: "lead",
          when: "Manor Claviger is defeated",
          severity: "important",
          command: "Take the Green Key, then backtrack to the Ivy Door.",
          see: "The Green Key appears in the boss room",
          detail:
            "The route continues through the Ivy Door you passed earlier, not through the nearby side room. In the cellarage, take the first Tiny Key and use it to reach the Yellow Key for the Carnation Door.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "thonky", "autoduty"],
          },
        },
      ],
    },
    {
      id: "manor-jester-and-steward",
      order: 20,
      kind: "boss",
      name: "Manor Jester and Manor Steward",
      bossNameId: 426,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Manor Jester", "Manor Steward"],
            nameIds: [426, 427],
          },
        ],
      },
      cards: [
        {
          id: "jester-ice-spikes",
          type: "lead",
          placement: "lead",
          mechanicName: "Ice Spikes",
          command: "Kill the Jester first; interrupt Ice Spikes.",
          see: "The imp starts casting a reflective ice buff",
          detail:
            "Ice Spikes punishes attackers and can apply Slow. After the lower-health Jester dies, finish the Steward and step out when it casts Soul Drain.",
          cues: ["adds"],
          castBar: {
            abilityName: "Ice Spikes",
            sourceIds: ["cgwiki", "gamerescape", "xivapi-actions"],
          },
          roleNotes: {
            tank: "Interject Ice Spikes while holding both enemies.",
            ranged: "Head Graze can stop Ice Spikes.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamerescape", "icy-veins", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "foyer-return",
      order: 25,
      kind: "note",
      name: "Return to the foyer",
      cards: [
        {
          id: "parchment-aetherial-flow",
          type: "duty-note",
          placement: "lead",
          when: "The Jester and Steward are defeated",
          severity: "important",
          command: "Take the parchment, then use Aetherial Flow.",
          see: "Bloody Parchment and a glowing shortcut appear in the room",
          detail:
            "Aetherial Flow returns you to the foyer. The old strategy of casting Return is obsolete; use the Bloody Parchment on the Sealed Barrier and continue upstairs.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "icy-veins", "thonky", "autoduty"],
          },
        },
      ],
    },
    {
      id: "lady-amandine",
      order: 30,
      kind: "boss",
      name: "Lady Amandine",
      bossNameId: 422,
      watch: {
        enterWhen: [{ type: "target", names: ["Lady Amandine"], nameIds: [422] }],
      },
      cards: [
        {
          id: "amandine-petrifying-eye",
          type: "lead",
          placement: "lead",
          mechanicName: "Petrifying Eye",
          command: "Turn away from the Sentry before the gaze ends.",
          see: "An untargetable Manor Sentry casts beside the arena",
          detail:
            "Later, Beguiling Mist forces you to walk toward Amandine while the Sentry prepares the same gaze. As soon as Seduced releases you, turn your character away from the Sentry.",
          castActionIds: [28648],
          castBar: {
            abilityName: "Petrifying Eye",
            sourceIds: ["bossmod", "cgwiki", "icy-veins", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "cgwiki", "icy-veins", "thonky", "xivapi-actions"],
          },
        },
        {
          id: "amandine-handmaiden-stoneskin",
          type: "mechanic",
          placement: "support",
          mechanicName: "Lady's Handmaiden",
          command: "Kill the Handmaiden before Stoneskin finishes.",
          see: "Void Call summons a targetable succubus",
          detail:
            "The Handmaiden shields Amandine if its cast completes. Swap immediately; the other summoned add, Manor Sentry, cannot be attacked.",
          cues: ["adds"],
          castActionIds: [28641],
          castBar: {
            abilityName: "Stoneskin",
            sourceIds: ["bossmod", "icy-veins", "xivapi-actions"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "cgwiki", "icy-veins", "thonky", "xivapi-actions"],
          },
        },
        {
          id: "amandine-void-thunder",
          type: "mechanic",
          placement: "support",
          mechanicName: "Void Thunder III",
          command: "Interrupt Void Thunder III; otherwise mitigate.",
          see: "Amandine targets the tank with a long flashing cast",
          cues: ["tankbuster"],
          castActionIds: [28645],
          castBar: {
            abilityName: "Void Thunder III",
            sourceIds: ["bossmod", "icy-veins", "xivapi-actions"],
          },
          roleNotes: {
            tank: "Use Interject; mitigate if the cast cannot be stopped.",
            ranged: "Head Graze can interrupt this tankbuster.",
            healer: "Be ready to restore the tank if the cast resolves.",
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "cgwiki", "icy-veins", "thonky", "xivapi-actions"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "lodestone",
      title: "Eorzea Database: Haukke Manor",
      url: "https://na.finalfantasyxiv.com/lodestone/playguide/db/duty/e9740dde26c/",
      kind: "official",
      author: "Square Enix",
      revision: "Patch 7.51",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "xivapi-duty",
      title: "XIVAPI v2: ContentFinderCondition row 6",
      url: "https://v2.xivapi.com/api/sheet/ContentFinderCondition/6?fields=Name%2CImage%2CClassJobLevelRequired%2CClassJobLevelSync%2CItemLevelRequired%2CTerritoryType%2CContentType",
      kind: "game-data",
      revision: "game version c3f948214b90e498; schema cf037c37eff351db4d1ca5952e10cc08c131b828",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "xivapi-bnpc",
      title: "XIVAPI v2: Haukke Manor BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=422%2C423%2C426%2C427&fields=Singular",
      kind: "game-data",
      revision: "game version c3f948214b90e498; schema cf037c37eff351db4d1ca5952e10cc08c131b828",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI v2: Haukke Manor reaction-cue Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=705%2C859%2C28641%2C28645%2C28648%2C28649&fields=Name%2CCast100ms",
      kind: "game-data",
      revision: "game version c3f948214b90e498; schema cf037c37eff351db4d1ca5952e10cc08c131b828",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "cgwiki",
      title: "Haukke Manor",
      url: "https://ffxiv.consolegameswiki.com/wiki/Haukke_Manor",
      kind: "wiki",
      revision: "oldid 1506809",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "icy-veins",
      title: "Haukke Manor Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/haukke-manor-dungeon-guide",
      kind: "article",
      author: "Icy Veins",
      revision: "2023-06-28",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "thonky",
      title: "Haukke Manor — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/haukke-manor",
      kind: "article",
      author: "Thonky",
      revision: "2023-10-01",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "gamerescape",
      title: "Manor Jester",
      url: "https://ffxiv.gamerescape.com/wiki/Manor_Jester",
      kind: "wiki",
      revision: "oldid 1862485",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Haukke Manor modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Dungeon/D06Haukke",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
    {
      id: "autoduty",
      title: "AutoDuty current Haukke Manor path",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281040%29%20Haukke%20Manor.json",
      kind: "code",
      author: "AutoDuty contributors",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T10:31:26.000Z",
    },
  ],
} as const satisfies EncounterGuide;
