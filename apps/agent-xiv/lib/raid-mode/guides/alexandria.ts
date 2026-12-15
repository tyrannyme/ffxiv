import type { EncounterGuide } from "../types";

/**
 * Identity and action behavior are checked against the current game sheets and BossMod;
 * player-facing priorities are synthesized from current dungeon-guide evidence.
 */
export const ALEXANDRIA_GUIDE = {
  schemaVersion: 3,
  id: "alexandria-en-generated-1",
  dutyId: "cfc:827",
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
      id: "antivirus-x",
      order: 10,
      kind: "boss",
      name: "Antivirus X",
      bossNameId: 12844,
      watch: {
        enterWhen: [{ type: "target", names: ["Antivirus X"], nameIds: [12844] }],
      },
      cards: [
        {
          id: "foreign-entity-removal-order",
          type: "lead",
          placement: "lead",
          mechanicName: "Foreign Entity Removal",
          command: "Read spawn order; dodge each plus or donut in turn.",
          see: "Interferons appear as green pluses or circles around the boss",
          detail:
            "Each node resolves in the order it appeared. A plus fires a cross; a circle is a donut. During later sets, also leave the half hit by Immune Response; Sprint if the next safe spot is far.",
          cues: ["sequence", "donut"],
          castActionIds: [36382, 36383],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
        },
        {
          id: "quarantine-separate-and-stack",
          type: "mechanic",
          placement: "support",
          mechanicName: "Quarantine",
          command: "Tank out; everyone else stack on the marked player.",
          see: "A tankbuster marker and a separate stack marker appear",
          detail:
            "The tank's Disinfection hit and the party stack resolve together. Keep the tank out of the stack.",
          cues: ["stack", "tankbuster"],
          castActionIds: [36384, 36385, 36386],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "amalgam",
      order: 20,
      kind: "boss",
      name: "Amalgam",
      bossNameId: 12864,
      watch: {
        enterWhen: [{ type: "target", names: ["Amalgam"], nameIds: [12864] }],
      },
      cards: [
        {
          id: "disassembly-safe-half",
          type: "lead",
          placement: "lead",
          mechanicName: "Disassembly",
          command: "Read the lightning triangle; take the other half.",
          see: "Amalgam splits and a diagonal lightning triangle draws across the floor",
          detail:
            "The traced triangle marks the half that will be cleaved. On later casts, first dodge it, then use the edge gap between portals and spread for your circle.",
          cues: ["sequence", "spread"],
          castActionIds: [36323, 39136, 39138, 36334],
          castBar: {
            abilityName: "Disassembly",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
        },
        {
          id: "ternary-charge-rings",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ternary Charge",
          command: "Watch the first ring, then rotate through each safe band.",
          see: "Three expanding circle and donut rings form around Amalgam",
          detail:
            "The first hit is at or away from the boss, then the remaining rings resolve outward. Move after each hit rather than running through the next band early.",
          cues: ["sequence", "donut"],
          castActionIds: [39253, 39254, 39255, 39256],
          castBar: {
            abilityName: "Ternary Charge",
            sourceIds: ["thonky", "bossmod"],
          },
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
        },
      ],
    },
    {
      id: "eliminator",
      order: 30,
      kind: "boss",
      name: "Eliminator",
      bossNameId: 12729,
      watch: {
        enterWhen: [{ type: "target", names: ["Eliminator"], nameIds: [12729] }],
      },
      cards: [
        {
          id: "final-attack-sequence-generators",
          type: "lead",
          placement: "lead",
          mechanicName: "Lightning Generators → Holo Ark",
          command: "Kill Lightning Generators before Charge fills.",
          see: "Eliminator becomes untargetable and six generators appear",
          detail:
            "Each surviving generator raises Charge. Holo Ark is unsurvivable at 100%, so prioritize the adds while continuing to resolve the active arena mechanics.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
        },
        {
          id: "partition-sword-side",
          type: "mechanic",
          placement: "support",
          mechanicName: "Partition",
          command: "Move to the half away from the glowing sword.",
          see: "Eliminator holds its glowing sword over one side",
          detail:
            "Reconfigured Partition swaps the sword side. During Subroutine, keep that safe half while also avoiding the hand's line or standing under the donut robot.",
          cues: ["cleave", "donut"],
          castActionIds: [36768, 36769, 39247, 39248],
          trust: {
            facts: "verified",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["thonky", "icy-veins", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "Alexandria Dungeon Guide",
      url: "https://www.icy-veins.com/ffxiv/alexandria-full-dungeon-guide",
      kind: "article",
      author: "Lyra",
      revision: "2024-06-30",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Alexandria — Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/alexandria",
      kind: "article",
      author: "Thonky",
      revision: "current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Alexandria",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexandria",
      kind: "wiki",
      revision: "current page",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Alexandria modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Dawntrail/Dungeon/D06Alexandria",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
