import type { EncounterGuide } from "../types";

/**
 * Reaction-first guide for Coil's branching ADS gauntlet. The route is one
 * encounter surface because a party chooses its node order; final ADS is a
 * separate targetable encounter that inherits the nodes left alive.
 */
export const THE_BINDING_COIL_OF_BAHAMUT_TURN_2_GUIDE = {
  schemaVersion: 3,
  id: "the-binding-coil-of-bahamut-turn-2-en-generated-1",
  dutyId: "cfc:94",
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
      id: "route-nodes",
      order: 10,
      kind: "boss",
      name: "Route nodes",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: [
              "Quarantine Node",
              "Attack Node",
              "Sanitary Node",
              "Monitoring Node",
              "Defense Node",
              "Disposal Node",
            ],
            nameIds: [1468, 1469, 1470, 1471, 1472, 1473],
          },
        ],
      },
      cards: [
        {
          id: "route-plan-inherited-abilities",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Choose the final ADS kit",
          command: "Plan which node abilities ADS will inherit.",
          see: "The party chooses a path through the named nodes",
          detail:
            "A defeated node removes its own special ability from ADS but buffs the remaining enemies. Nodes left alive donate their abilities to ADS at health thresholds. Monitoring's Vacuum Wave is the exception: ADS retains it even if Monitoring is defeated.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "route-high-voltage-interrupt",
          type: "lead",
          placement: "lead",
          mechanicName: "High Voltage",
          command: "Interrupt High Voltage every time.",
          see: "The current node begins casting High Voltage",
          detail:
            "The cast is interruptible and otherwise applies raidwide Paralysis. Assign reliable interrupts before engaging; every node and ADS can use it.",
          cues: ["raidwide"],
          castActionIds: [1216],
          castBar: {
            abilityName: "High Voltage",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
        {
          id: "route-quarantine-rot",
          type: "mechanic",
          placement: "support",
          mechanicName: "Quarantine Node: Allagan Rot",
          command: "Pass Rot before it expires; rotate immune players.",
          see: "A player receives the Allagan Rot countdown",
          detail:
            "Rot transfers by contact. Expiry or the carrier's death causes a massive raidwide explosion; the previous carrier gains temporary immunity, so use a pre-agreed rotation rather than passing it back immediately.",
          cues: ["sequence", "raidwide"],
          castActionIds: [1218],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "tales", "bossmod"],
          },
        },
        {
          id: "route-node-cleave-swaps",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Stacking cleaves",
          command: "Swap before Vulnerability Up overwhelms the tank.",
          see: "The active tank's Vulnerability Up keeps stacking",
          detail:
            "Nodes and ADS use uncast frontal cleaves that add Vulnerability Up. Keep the enemy faced away and trade control before the active tank's stacks become unsafe for the party's mitigation and healing plan.",
          cues: ["tankbuster", "cleave"],
          roleNotes: {
            tank: "Face each node away from the party and coordinate the swap before stacks become unsafe.",
            healer:
              "Watch the active tank's stacking Vulnerability Up and prepare the swap window.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "tavern", "tales", "bossmod"],
          },
        },
      ],
    },
    {
      id: "ads",
      order: 20,
      kind: "boss",
      name: "ADS",
      bossNameId: 1459,
      watch: {
        enterWhen: [{ type: "target", names: ["ADS"], nameIds: [1459] }],
      },
      cards: [
        {
          id: "ads-rot-handoff",
          type: "mechanic",
          placement: "support",
          mechanicName: "Conditional: Allagan Rot",
          command: "If Rot appears, pass it on schedule; never let it expire.",
          see: "A player gains Allagan Rot because Quarantine Node survived",
          detail:
            "This occurs only when Quarantine Node remains alive. Use the established handoff order and account for the former carrier's immunity. An expired Rot, or a dead carrier, can wipe the party.",
          cues: ["sequence", "raidwide"],
          castActionIds: [1218],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "ffxivinfo", "bossmod"],
          },
        },
        {
          id: "ads-inherited-abilities",
          type: "lead",
          placement: "lead",
          mechanicName: "Inherited node abilities",
          command: "Expect each surviving node's ability as ADS loses HP.",
          see: "ADS crosses 75%, 50%, or 25% health",
          detail:
            "ADS adds abilities from nodes left alive, so the exact final kit follows the route. If Quarantine survived, Rot arrives first; later thresholds add the remaining route abilities. Keep the route plan visible rather than assuming a fixed rotation.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "tales", "bossmod"],
          },
        },
        {
          id: "ads-enrage-timer",
          type: "mechanic",
          placement: "support",
          mechanicName: "Gauntlet enrage",
          command: "Finish ADS before the route timer expires.",
          see: "The timed gauntlet's clicks continue after the route begins",
          detail:
            "Attacking Monitoring Node starts the route countdown. At expiry ADS enrages with repeated unavoidable raidwide damage that wipes the party; minimize route delays and save damage for the final burn when needed.",
          cues: ["raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern"],
          },
        },
        {
          id: "ads-high-voltage-interrupt",
          type: "mechanic",
          placement: "reference",
          mechanicName: "High Voltage",
          command: "Keep the interrupt rotation through ADS.",
          see: "ADS begins casting High Voltage",
          detail:
            "The final boss retains the interruptible raidwide Paralysis cast regardless of route. Do not spend assigned interrupts on optional casts while High Voltage is available.",
          cues: ["raidwide"],
          castActionIds: [1216],
          castBar: {
            abilityName: "High Voltage",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "tavern", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Binding Coil of Bahamut - Turn 2",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Binding_Coil_of_Bahamut_-_Turn_2",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tavern",
      title: "Turn 2 – ADS Raid Guide",
      url: "https://eorzeantavern.com/turn-2/",
      kind: "article",
      author: "Eorzean Tavern",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "Binding Coil of Bahamut Turn 2 Raid",
      url: "https://www.ffxivinfo.com/raids/binding-coil-of-bahamut-turn2",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "tales",
      title: "Analysis: Turn 2 ADS and Nodes",
      url: "https://talesofbindingcoil.wordpress.com/2013/10/22/analysis-turn-2-ads/",
      kind: "article",
      author: "bmkffxivblog",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: The Binding Coil of Bahamut - Turn 2",
      url: "https://github.com/awgil/ffxiv_bossmod/blob/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/RealmReborn/Raid/T02MultiADS/T02MultiADS.cs",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
