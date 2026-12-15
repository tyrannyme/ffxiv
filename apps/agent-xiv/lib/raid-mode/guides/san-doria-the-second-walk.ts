import type { EncounterGuide } from "../types";

/**
 * Covers the second Echoes of Vana'diel alliance raid. Advice is deliberately limited to
 * alliance-wide failure points and arena deadlocks.
 */
export const SAN_DORIA_THE_SECOND_WALK_GUIDE = {
  schemaVersion: 3,
  id: "san-doria-the-second-walk-en-generated-1",
  dutyId: "cfc:1058",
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
      id: "faithbound-kirin",
      order: 10,
      kind: "boss",
      name: "Faithbound Kirin",
      bossNameId: 14053,
      watch: {
        enterWhen: [{ type: "target", names: ["Faithbound Kirin"], nameIds: [14053] }],
      },
      cards: [
        {
          id: "faithbound-kirin-captivator",
          type: "lead",
          placement: "lead",
          mechanicName: "Kirin Captivator",
          command: "Kill both Chiseled Arms before Kirin Captivator ends.",
          see: "Kirin becomes untargetable and two Chiseled Arms appear",
          detail:
            "This is the alliance's add check. Leave Kirin alone, burn both arms, and prepare for the tank towers while they are active; failing to finish the arms before the cast ends wipes the alliance.",
          cues: ["adds", "raidwide"],
          castActionIds: [44467],
          castBar: {
            abilityName: "Kirin Captivator",
            sourceIds: ["bossmod", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "ultima-and-omega",
      order: 20,
      kind: "boss",
      name: "Ultima and Omega",
      bossNameId: 14230,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Omega, the One", "Ultima, the Feared"],
            nameIds: [14230, 14231],
          },
        ],
      },
      cards: [
        {
          id: "ultima-and-omega-airship-transfer",
          type: "lead",
          placement: "lead",
          mechanicName: "Armada transfer",
          command: "Cross the green landing zone to the next airship.",
          see: "Ultima draws in and stuns the alliance; a green landing zone opens",
          detail:
            "Dodge the remaining attacks while crossing. The original airship is destroyed after the transition window, so staying behind kills you.",
          cues: ["sequence", "lane"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "kamlanaut",
      order: 30,
      kind: "boss",
      name: "Kam'lanaut",
      bossNameId: 14043,
      watch: {
        enterWhen: [{ type: "target", names: ["Kam'lanaut"], nameIds: [14043] }],
      },
      cards: [
        {
          id: "kamlanaut-illumed-facet-shield-bash",
          type: "lead",
          placement: "lead",
          mechanicName: "Illumed Facet → Shield Bash",
          command: "Dodge clone lines; land on a side platform.",
          see: "Illumed Estoc lines resolve as Kam'lanaut begins Shield Bash",
          detail:
            "Shield Bash knocks players out from the center. Move to the safe side after the clone lines and aim the knockback onto a platform; Surecast or Arm's Length can prevent it instead.",
          cues: ["knockback", "lane"],
          castActionIds: [44222],
          castBar: {
            abilityName: "Shield Bash",
            sourceIds: ["bossmod", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "icy-veins"],
          },
        },
      ],
    },
    {
      id: "ealdnarche",
      order: 40,
      kind: "boss",
      name: "Eald'narche",
      bossNameId: 14086,
      watch: {
        enterWhen: [{ type: "target", names: ["Eald'narche"], nameIds: [14086] }],
      },
      cards: [
        {
          id: "ealdnarche-visions-of-paradise",
          type: "lead",
          placement: "lead",
          mechanicName: "Duplicate → Visions of Paradise",
          command: "Avoid the card cross and the swapped-out floor tile.",
          see: "A giant card marks a tile as the arena tiles begin to swap",
          detail:
            "The marked tile and its four cardinal neighbors explode. In phase two, Visions of Paradise moves both that danger pattern and a missing floor tile; standing on the new gap drops you from the arena.",
          cues: ["sequence", "lane"],
          castActionIds: [44407, 44405],
          castBar: {
            abilityName: "Visions of Paradise",
            sourceIds: ["bossmod", "icy-veins"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["bossmod", "icy-veins"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV datamining: ContentFinderCondition and BNpcName sheets",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "bossmod",
      title: "BossMod: San d'Oria: The Second Walk modules",
      url: "https://github.com/awgil/ffxiv_bossmod/tree/master/BossMod/Modules/Dawntrail/Alliance",
      kind: "code",
      revision: "9892d815b520f0f9501ac4fee2d3241b7d13e31d",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "San d'Oria: The Second Walk Alliance Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/san-d-oria-the-second-walk-alliance-raid-guide",
      kind: "article",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "San d'Oria: The Second Walk",
      url: "https://ffxiv.consolegameswiki.com/wiki/San_d%27Oria:_The_Second_Walk",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
