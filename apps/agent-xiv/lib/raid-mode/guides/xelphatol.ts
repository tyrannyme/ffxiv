import type { EncounterGuide } from "../types";

/** Covers Xelphatol, CFC 182. */
export const XELPHATOL_GUIDE = {
  schemaVersion: 3,
  id: "xelphatol-en-generated-1",
  dutyId: "cfc:182",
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
      id: "warballoons",
      order: 5,
      kind: "trash",
      name: "Warballoons",
      cards: [
        {
          id: "warballoons-docking-priority",
          type: "duty-note",
          placement: "lead",
          when: "After Dotoli Ciloc",
          severity: "important",
          command: "Kill a docking Warballoon before the ground pack.",
          see: "A Warballoon docks at one of the outer platforms",
          detail:
            "Docked balloons bring more enemies into the pull. Swap to the balloon promptly so the pack does not grow.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["pocket-guide", "cgwiki"],
          },
        },
      ],
    },
    {
      id: "nuzal-hueloc",
      order: 10,
      kind: "boss",
      name: "Nuzal Hueloc",
      bossNameId: 5265,
      watch: {
        enterWhen: [{ type: "target", names: ["Nuzal Hueloc"], nameIds: [5265] }],
      },
      cards: [
        {
          id: "nuzal-hueloc-airstones",
          type: "lead",
          placement: "lead",
          mechanicName: "Airstones and turret",
          command: "Kill tethered Airstones, then the Floating Turret.",
          see: "Airstones appear tethered to Nuzal or a Floating Turret",
          detail:
            "Airstones protect their tether target. When four tether a turret, clear them before it; otherwise burn the turret to begin the landing sequence.",
          cues: ["adds", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "bossmod"],
          },
        },
        {
          id: "nuzal-hueloc-hot-blast",
          type: "mechanic",
          placement: "support",
          mechanicName: "Landing sequence",
          command: "Stand directly under Nuzal during the turret blast.",
          see: "The defeated Floating Turret begins its final blast",
          detail:
            "The blast launches the party upward and brings the airborne boss down. Missing the space under Nuzal repeats the air phase.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "bossmod"],
          },
        },
      ],
    },
    {
      id: "dotoli-ciloc",
      order: 20,
      kind: "boss",
      name: "Dotoli Ciloc",
      bossNameId: 5269,
      watch: {
        enterWhen: [{ type: "target", names: ["Dotoli Ciloc"], nameIds: [5269] }],
      },
      cards: [
        {
          id: "dotoli-ciloc-on-high",
          type: "lead",
          placement: "lead",
          mechanicName: "On High",
          command: "Take the knockback into a clear barrier.",
          see: "Dotoli moves to center and casts On High",
          detail:
            "The arena edge is spiked. A barrier stops the push; choose one without a whirlwind so the landing is safe.",
          cues: ["knockback"],
          castActionIds: [6607],
          castBar: {
            abilityName: "On High",
            sourceIds: ["action-sheet", "cgwiki", "thonky"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["action-sheet", "cgwiki", "thonky", "bossmod"],
          },
        },
      ],
    },
    {
      id: "tozol-huatotl",
      order: 30,
      kind: "boss",
      name: "Tozol Huatotl",
      bossNameId: 5272,
      watch: {
        enterWhen: [{ type: "target", names: ["Tozol Huatotl"], nameIds: [5272] }],
      },
      cards: [
        {
          id: "tozol-huatotl-hawk",
          type: "lead",
          placement: "lead",
          mechanicName: "Hawk markers",
          command: "Stack for the stack marker; spread for the circle.",
          see: "Hawk resolves into a party stack or personal circle markers",
          detail:
            "The stack is shared by the party. Personal circles hit nearby players, so give each other room until they resolve.",
          cues: ["stack", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "bossmod"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "duty-packet",
      title: "Raid Mode duty packet: Xelphatol (CFC 182)",
      url: "https://github.com/erdelf/AutoDuty/blob/b0547001a582587ded977d08cb4c54fce7d42df7/AutoDuty/Paths/%281113%29%20Xelphatol.json",
      kind: "game-data",
      revision: "local generated-duty-catalog 7dd5c8dcd2809abffbd922ff70b897e60ce438a5",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "action-sheet",
      title: "FFXIV datamining: Action sheet",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/Action.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bnpc-sheet",
      title: "FFXIV datamining: Xelphatol BNpcName rows",
      url: "https://github.com/xivapi/ffxiv-datamining/blob/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en/BNpcName.csv",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: Xelphatol modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/9892d815b520f0f9501ac4fee2d3241b7d13e31d/BossMod/Modules/Heavensward/Dungeon/D15Xelphatol",
      kind: "code",
      author: "BossMod contributors",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "Xelphatol",
      url: "https://ffxiv.consolegameswiki.com/wiki/Xelphatol",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "Xelphatol (Normal)",
      url: "https://ffxiv.guide/hw/xelphatol",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "thonky",
      title: "Xelphatol - Dungeon Guide",
      url: "https://www.thonky.com/final-fantasy-xiv/duties/xelphatol",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
