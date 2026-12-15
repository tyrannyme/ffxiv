import type { EncounterGuide } from "../types";

/**
 * Covers the Normal-mode A2 gauntlet. There is no boss: Hangar 12 is a sequence of add waves, with
 * a player-operated Gobwalker.
 */
export const ALEXANDER_THE_CUFF_OF_THE_FATHER_GUIDE = {
  schemaVersion: 3,
  id: "alexander-the-cuff-of-the-father-en-generated-1",
  dutyId: "cfc:113",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "sequence",
    prepSectionId: "approach",
  },
  sections: [
    {
      id: "approach",
      order: 10,
      kind: "prep",
      name: "Approach",
      cards: [
        {
          id: "hangar-is-a-gauntlet",
          type: "duty-note",
          placement: "reference",
          when: "Before Hangar 12",
          severity: "useful",
          command: "Expect add waves, not a final boss.",
          detail:
            "The duty ends after the Hangar 12 waves. One or two players can operate the blue Magitek Gobwalkers there; their pull is the party's practical answer to bombs.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "console-wiki"],
          },
        },
      ],
    },
    {
      id: "hangar-12",
      order: 20,
      kind: "boss",
      name: "Hangar 12",
      bossNameId: 3759,
      watch: {
        objectiveIndex: 3,
        enterWhen: [{ type: "target", names: ["jagd doll"], nameIds: [3759] }],
      },
      cards: [
        {
          id: "bombs-pull-away",
          type: "lead",
          placement: "lead",
          mechanicName: "Bombs",
          command: "Pull bombs away from the group before they explode.",
          see: "A bomb drops near a player during the later waves",
          detail:
            "Have a Gobwalker pilot use Stickyloom to drag each bomb to the empty side of the room. Bombs begin from wave 4, explode shortly afterward, and repeated hits add Fire Resistance Down.",
          cues: ["proximity", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "console-wiki", "ffwiki"],
          },
        },
        {
          id: "jagd-doll-cleave",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Jagd Doll",
          command: "Tanks, face dolls away; everyone, leave their circles.",
          see: "A Jagd Doll joins a wave or places a circle under a player",
          detail:
            "Jagd Dolls deal heavy damage and use a frontal cleave. Their Blitzstrahl ground circle is lethal if left standing in; keep doll cleaves away from the group while dodging it.",
          cues: ["cleave", "spread"],
          roleNotes: {
            tank: "Split dolls between tanks when several are active; do not point their cleaves through the party.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["gamerescape", "console-wiki", "square-forum"],
          },
        },
        {
          id: "hardhelm-hardmind-priority",
          type: "mechanic",
          placement: "support",
          mechanicName: "Hardhelms and Hardminds",
          command: "Kill or disable Hardhelms and Hardminds early.",
          see: "A Gordian Hardhelm or Hardmind arrives with other adds",
          detail:
            "They burden the tank with reduced healing while granting nearby enemies physical or magical damage reduction. A Gobwalker pilot can use Cracklyplume on eligible living adds; otherwise focus them before the pack becomes durable.",
          cues: ["adds"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["gamerescape", "square-forum"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "gamerescape",
      title: "Alexander - The Cuff of the Father",
      url: "https://ffxiv.gamerescape.com/wiki/Alexander_-_The_Cuff_of_the_Father",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-wiki",
      title: "Alexander - The Cuff of the Father",
      url: "https://ffxiv.consolegameswiki.com/wiki/Alexander_-_The_Cuff_of_the_Father",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffwiki",
      title: "Alexander - The Cuff of the Father",
      url: "https://finalfantasy.fandom.com/wiki/Alexander_-_The_Cuff_of_the_Father",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "square-forum",
      title: "Gordias - Cuff of the Father - what's a kill order",
      url: "https://forum.square-enix.com/ffxiv/threads/264957-Gordias-Cuff-of-the-Father-what-s-a-kill-order",
      kind: "community",
      author: "FINAL FANTASY XIV Forums contributors",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, TerritoryType, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
