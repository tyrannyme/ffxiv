import type { EncounterGuide } from "../types";

/**
 * Covers normal-mode Deltascape V4.0 (O4N). The void tether changes Element III's response, so the
 * tether is the lead recognition cue rather than the shared spell name alone.
 */
export const DELTASCAPE_V4_GUIDE = {
  schemaVersion: 3,
  id: "deltascape-v4-en-generated-1",
  dutyId: "cfc:255",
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
      id: "exdeath",
      order: 10,
      kind: "boss",
      name: "Exdeath",
      bossNameId: 6052,
      watch: {
        enterWhen: [{ type: "target", names: ["Exdeath"], nameIds: [6052] }],
      },
      cards: [
        {
          id: "void-element-iii",
          type: "lead",
          placement: "lead",
          mechanicName: "Void-tethered Element III",
          command: "Read the tether: move, get out, or stop everything.",
          see: "Exdeath turns to and tethers the large void orb",
          detail:
            "The tether changes the spell. On Blizzard III, keep moving through the hit; on Thunder III, leave the boss; on Fire III, do not move, attack, or use actions until Pyretic expires. Without the tether, Blizzard and Fire use player AoEs while Thunder is the tankbuster.",
          cues: ["sequence", "tankbuster"],
          castActionIds: [9205, 9207, 9209, 9211, 9212, 9213],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "comfy-wizard", "ffxiv-guild", "game-data"],
          },
        },
        {
          id: "decisive-battle-head",
          type: "mechanic",
          placement: "support",
          mechanicName: "the Decisive Battle",
          command: "Sprint to the far edge, then get behind the head.",
          see: "Exdeath vanishes and a meteor marker appears at center",
          detail:
            "The marker is proximity damage, so use the furthest available edge. After it lands, avoid the head itself and its frontal cone; run behind it before Zombie Breath. On the later cast, a gap in the outer vine ring is the only far safe spot.",
          cues: ["proximity", "sequence"],
          castActionIds: [9224],
          castBar: {
            abilityName: "the Decisive Battle",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "comfy-wizard", "ffxiv-guild", "game-data"],
          },
        },
        {
          id: "flare-spread",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Flare",
          command: "Spread the marked players far from everyone.",
          see: "White, outward-pointing arrows mark three players",
          detail:
            "Each marked player's Flare damages nearby allies. Move away from both the party and the other marked players before it resolves.",
          cues: ["spread"],
          castActionIds: [9216, 9217],
          castBar: {
            abilityName: "Flare",
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "comfy-wizard", "game-data"],
          },
        },
        {
          id: "vacuum-wave-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Vacuum Wave",
          command: "Move toward center before the knockback.",
          see: "Exdeath begins casting Vacuum Wave after the arena walls break",
          detail:
            "The knockback can throw you off the platform once the rails are gone. Holy commonly follows, so stack behind Exdeath for its shared damage after you land.",
          cues: ["knockback", "stack"],
          castActionIds: [9214],
          castBar: {
            abilityName: "Vacuum Wave",
            followupAbilityNames: ["Holy"],
            sourceIds: ["cgwiki", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "comfy-wizard", "game-data"],
          },
        },
        {
          id: "doom-esuna",
          type: "mechanic",
          placement: "reference",
          mechanicName: "Doom",
          command: "Healers: Esuna the two Doom targets promptly.",
          see: "Two players receive Doom at the start of the fight",
          detail:
            "This opening debuff must be removed. The party has no equivalent movement response, so it remains a role-specific reference card.",
          roleNotes: {
            healer: "Prioritize cleansing both Doom targets as the encounter begins.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "medium",
            sourceIds: ["cgwiki", "comfy-wizard", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Deltascape V4.0",
      url: "https://ffxiv.consolegameswiki.com/wiki/Deltascape_V4.0",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "comfy-wizard",
      title: "FFXIV: Omega Deltascape Guide (Normal)",
      url: "https://www.thecomfywizard.com/posts/omega-deltascape-guide-normal",
      kind: "article",
      author: "The Comfy Wizard",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxiv-guild",
      title: "FFXIV 4.0 Omega: Deltascape (NORMAL) Quick Guide",
      url: "https://ffxivguild.com/ffxiv-current-raid-normal-difficulty/",
      kind: "article",
      author: "FFXIV Guild",
      revision: "2018-04-15",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV data sheets: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      author: "xivapi/ffxiv-datamining contributors",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
