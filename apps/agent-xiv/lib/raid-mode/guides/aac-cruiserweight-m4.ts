import type { EncounterGuide } from "../types";

/**
 * Covers the normal mode. Local game data confirms the duty but exposes two indistinguishable
 * Howling Blade BNpcName rows, so tracking deliberately uses the verified display name without
 * manufacturing a name ID. Normal-mode references corroborate the visible reactions; no action
 * IDs, cast-bar cues, objective index, or arena orientation are claimed.
 */
export const AAC_CRUISERWEIGHT_M4_GUIDE = {
  schemaVersion: 3,
  id: "aac-cruiserweight-m4-en-generated-1",
  dutyId: "cfc:1025",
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
      id: "howling-blade",
      order: 10,
      kind: "boss",
      name: "Howling Blade",
      watch: {
        enterWhen: [{ type: "target", names: ["Howling Blade"] }],
      },
      cards: [
        {
          id: "wolves-reign-dash",
          type: "lead",
          placement: "lead",
          mechanicName: "Wolves' Reign",
          command: "Dodge circles · Hold his landing edge",
          see: "Clones charge, then Howling Blade jumps to one",
          detail:
            "Avoid the clone circles first. The boss jumps to an edge, then sends a line and center-facing cone across the arena. Stay near his landing edge and outside the cone; the opposite arena edge is unsafe.",
          cues: ["sequence", "knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "bare-fangs-lines",
          type: "mechanic",
          placement: "support",
          mechanicName: "Bare Fangs",
          command: "Start in the second line · Dodge into the first",
          see: "Two waves of Gleaming Fangs line up across the arena",
          detail:
            "The fang lines resolve in their spawn order. Begin on the second wave's line, then step into the first wave's cleared space while avoiding the ground circles that follow.",
          cues: ["lane", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "adds-saber-intensity",
          type: "mechanic",
          placement: "support",
          mechanicName: "Wolf adds",
          command: "Tanks take one wolf each · Burn both together",
          see: "Wolf of Wind and Wolf of Stone appear with Saber Intensity",
          detail:
            "The party must defeat both adds before Saber Intensity reaches 100. Tanks each establish enmity, then keep the wolves together for party damage while resolving their line, spread, or stack mechanics.",
          cues: ["adds"],
          roleNotes: {
            tank: "Pick up one wolf each, then bring them together once both are secure.",
            healer: "Expect group damage while the party burns both wolves together.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["icy-veins", "console-games-wiki"],
          },
        },
        {
          id: "terrestrial-titans-fall",
          type: "mechanic",
          placement: "support",
          mechanicName: "Terrestrial Titans",
          command: "Read each cut · Avoid the way its pillar falls",
          see: "Three stone pillars are cut after Titanic Pursuit",
          detail:
            "Each sliced pillar falls toward its lower-cut side and leaves an untelegraphed line attack. Check whether a pillar will fall inward or outward, then use the remaining safe space; the sequence repeats three times.",
          cues: ["lane", "sequence"],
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
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition and BNpcName",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "icy-veins",
      title: "AAC Cruiserweight M4 Normal Raid Guide",
      url: "https://www.icy-veins.com/ffxiv/aac-cruiserweight-m4-normal-raid-guide",
      kind: "article",
      author: "Lyra",
      revision: "2025-03-27",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "console-games-wiki",
      title: "AAC Cruiserweight M4",
      url: "https://ffxiv.consolegameswiki.com/wiki/AAC_Cruiserweight_M4",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} satisfies EncounterGuide;
