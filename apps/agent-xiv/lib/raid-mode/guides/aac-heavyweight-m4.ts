import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. The authoring packet has two Lindwurm BNpcName candidates but cannot
 * distinguish them, so tracking deliberately uses the verified display name rather than an
 * invented name ID or action signal.
 */
export const AAC_HEAVYWEIGHT_M4_GUIDE = {
  schemaVersion: 3,
  id: "aac-heavyweight-m4-en-generated-1",
  dutyId: "cfc:1074",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
  },
  sections: [
    {
      id: "lindwurm",
      order: 10,
      kind: "boss",
      name: "Lindwurm",
      watch: {
        enterWhen: [{ type: "target", names: ["Lindwurm"] }],
      },
      cards: [
        {
          id: "bloodshed-arm-cleaves",
          type: "lead",
          placement: "lead",
          mechanicName: "Bloodshed / Serpentine Scourge / Ravenous Reach",
          command: "Take the untransformed side, then get behind the dragon arm.",
          see: "One arm swells into a dragon head, then extends over one side",
          detail:
            "Serpentine Scourge hits the transformed-arm half. Ravenous Reach then cleaves in front of the extended head; move behind it and leave the growing flesh puddles before they burst.",
          cues: ["cleave", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "cruel-coil-rotating-gap",
          type: "mechanic",
          placement: "support",
          mechanicName: "Cruel Coil",
          command: "Wait for the next opening, then leave the center immediately.",
          see: "Everyone is bound in the middle as Lindwurm begins rotating",
          detail:
            "The center becomes lethal and the one exit rotates with the boss. Do not commit to the first gap; use the following opening before Constrictor crushes anyone still inside.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "feral-fission-platforms",
          type: "mechanic",
          placement: "support",
          mechanicName: "Feral Fission / Bring Down the House",
          command: "Stand clear of snake telegraphs; do not remain on their platforms.",
          see: "Circle telegraphs mark where dragon tails will travel",
          detail:
            "The tail paths destroy their platform sections. Once the remaining rectangles reconnect, read the dragon heads for line AoEs, then spread for Venomous Scourge.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "grotesquerie-directed-aoes",
          type: "mechanic",
          placement: "support",
          mechanicName: "Grotesquerie",
          command: "Keep knockbacks on the platform; aim your later cone outward.",
          see: "Arrow debuffs appear, followed by directional cone telegraphs",
          detail:
            "Flesh Forward or Back moves you about half the arena. Position for the safe landing or use knockback immunity; when Directed Grotesquerie resolves, keep its cone away from other players.",
          cues: ["knockback", "cleave"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "mindless-flesh-final-loop",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Mindless Flesh",
          command: "Dodge the marked columns, spread, then take the edge away from poison.",
          see: "Five columns are marked and one arm becomes surrounded by green poison",
          detail:
            "After Lindwurm regenerates, the columns resolve as line AoEs with Dramatic Lysis spreads. The poisoned arm then indicates a very wide line attack, leaving the opposite edge safe.",
          cues: ["lane", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "icy-veins",
      title: "AAC Heavyweight M4 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-heavyweight-m4-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "AAC Heavyweight M4",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Heavyweight_M4",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
