import type { EncounterGuide } from "../types";

/**
 * Covers the current, post-7.5 Duty Support revision. The lead cards cover the few reactions that
 * are both distinctive and costly.
 */
export const SHISUI_OF_THE_VIOLET_TIDES_GUIDE = {
  schemaVersion: 3,
  id: "shisui-of-the-violet-tides-en-generated-1",
  dutyId: "cfc:235",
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
      id: "amikiri",
      order: 10,
      kind: "boss",
      name: "Amikiri",
      bossNameId: 6237,
      watch: {
        enterWhen: [{ type: "target", names: ["Amikiri"], nameIds: [6237] }],
      },
      cards: [
        {
          id: "amikiri-shuck-leg",
          type: "lead",
          placement: "lead",
          mechanicName: "Shuck",
          command: "Break Amikiri's leg before Shuck finishes.",
          see: "A party member is immobilized and Amikiri begins casting Shuck",
          detail:
            "Switch to the targetable Amikiri leg immediately. Breaking it interrupts Shuck, frees the player, and leaves the boss vulnerable; then return to the boss.",
          cues: ["adds"],
          castActionIds: [8053],
          castBar: {
            abilityName: "Shuck",
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "ruby-princess",
      order: 20,
      kind: "boss",
      name: "Ruby Princess",
      bossNameId: 6241,
      watch: {
        enterWhen: [{ type: "target", names: ["Ruby Princess"], nameIds: [6241] }],
      },
      cards: [
        {
          id: "ruby-princess-seduce-box",
          type: "lead",
          placement: "lead",
          mechanicName: "Seduce",
          command: "Enter your own box before Seduce resolves.",
          see: "Ruby Princess moves to center and begins casting Seduce",
          detail:
            "Use one of the four outer boxes to gain Old and resist the charm. Without it, Seduce walks you into Coriolis Kick. Do not consume boxes early or run through another player's box.",
          cues: ["sequence"],
          castActionIds: [8058],
          castBar: {
            abilityName: "Seduce",
            followupAbilityNames: ["Coriolis Kick"],
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
        },
      ],
    },
    {
      id: "shisui-yohi",
      order: 30,
      kind: "boss",
      name: "Shisui Yohi",
      bossNameId: 6243,
      watch: {
        enterWhen: [{ type: "target", names: ["Shisui Yohi"], nameIds: [6243] }],
      },
      cards: [
        {
          id: "shisui-yohi-thick-fog-churns",
          type: "lead",
          placement: "lead",
          mechanicName: "Thick Fog",
          command: "Kill all Churns; stay away from the moving ripples.",
          see: "Thick Fog hides Yohi and three Churns appear",
          detail:
            "Each live Churn maintains a stack of Dropsy. The large moving ripple mass marks where Yohi will surface; move clear before Black Tide to avoid damage and Vulnerability Up.",
          cues: ["adds", "poison"],
          castActionIds: [8064],
          castBar: {
            abilityName: "Thick Fog",
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
        },
        {
          id: "shisui-yohi-mad-stare",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mad Stare",
          command: "Turn away before Mad Stare finishes.",
          see: "Shisui Yohi begins casting Mad Stare",
          detail:
            "This gaze inflicts Hysteria and makes you wander uncontrollably. Face away even while holding aggro; return to position once the cast resolves.",
          cues: ["sequence"],
          castActionIds: [8066],
          castBar: {
            abilityName: "Mad Stare",
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["shisui-wiki", "shisui-practitioner", "xivapi-actions"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "shisui-wiki",
      title: "Shisui of the Violet Tides",
      url: "https://ffxiv.consolegameswiki.com/wiki/Shisui_of_the_Violet_Tides",
      kind: "wiki",
      revision: "current post-7.5 guide",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "shisui-practitioner",
      title: "Shisui of the Violet Tides Dungeon Guide — FFXIV Stormblood",
      url: "https://news.seagm.com/shisui-violet-tides-dungeon-guide-ffxiv-stormblood/",
      kind: "article",
      author: "Yong Chi Winn",
      revision: "2017-06-20",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-identity",
      title: "XIVAPI: CFC 235, territory 1367, and Shisui BNpcName rows",
      url: "https://v2.xivapi.com/api/sheet/BNpcName?rows=6237,6241,6243&fields=Singular",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "xivapi-actions",
      title: "XIVAPI: Shisui reaction-cue Action rows",
      url: "https://v2.xivapi.com/api/sheet/Action?rows=8053,8058,8064,8066&fields=Name,Cast100ms",
      kind: "game-data",
      revision: "ffxiv-datamining 76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
