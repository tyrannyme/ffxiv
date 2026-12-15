import type { EncounterGuide } from "../types";

/**
 * Identity and action names are checked against the current game sheets; player-facing reactions
 * are corroborated by current encounter references. Cast bars are deliberately omitted until they
 * are checked in the game.
 */
export const THE_SECOND_COIL_OF_BAHAMUT_TURN_3_GUIDE = {
  schemaVersion: 3,
  id: "the-second-coil-of-bahamut-turn-3-en-generated-1",
  dutyId: "cfc:100",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "single-boss",
    prepSectionId: "unsynced-note",
  },
  sections: [
    {
      id: "unsynced-note",
      order: 10,
      kind: "prep",
      name: "Unsynced note",
      cards: [
        {
          id: "unsynced-skip-phase-two",
          type: "duty-note",
          placement: "reference",
          when: "Unsynced or solo runs",
          severity: "important",
          command: "If damage skips phase two, react only to tells that appear.",
          see: "The Avatar is near 75% or 45% while Biotowers are active",
          detail:
            "High damage commonly skips the synced mechanics. Solo players must avoid letting phase two begin: Ballistic Missile cannot be resolved alone. Hold damage briefly if needed, then cross 45% while the towers are charging.",
          cues: ["sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "video"],
          },
        },
      ],
    },
    {
      id: "the-avatar",
      order: 20,
      kind: "boss",
      name: "The Avatar",
      bossNameId: 2611,
      watch: {
        enterWhen: [{ type: "target", names: ["The Avatar"], nameIds: [2611] }],
      },
      cards: [
        {
          id: "avatar-ballistic-missile",
          type: "lead",
          placement: "lead",
          mechanicName: "Ballistic Missile",
          command: "Fill small circles to 2; large circles to 3.",
          see: "Two players are bound inside small or large ground circles",
          detail:
            "The bound player counts. A small circle needs one partner; a large circle needs two. The wrong count kills everyone inside, so pre-stack and use an assigned third player rather than guessing.",
          cues: ["stack", "sequence"],
          castActionIds: [1994, 1995, 1996, 1997],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "video", "game-data"],
          },
        },
        {
          id: "avatar-allagan-field",
          type: "mechanic",
          placement: "support",
          mechanicName: "Allagan Field",
          command: "Field target: take no damage; stay shielded.",
          see: "A non-tank receives the 30-second Allagan Field debuff",
          detail:
            "At expiry, damage taken by the carrier becomes a party-wide explosion. Mark and isolate the carrier from towers, mines, and the stack; healers keep a shield ready. Resolve dangerous tower damage in the gap after the Field expires.",
          cues: ["raidwide", "sequence"],
          castActionIds: [1988],
          roleNotes: {
            healer:
              "Keep the Field carrier shielded and avoid unavoidable damage during the debuff.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "pocket-guide", "game-data"],
          },
        },
        {
          id: "avatar-homing-missile",
          type: "mechanic",
          placement: "support",
          mechanicName: "Homing Missile",
          command: "Intercept the tether; pull it away from the party.",
          see: "A missile tether locks onto a player",
          detail:
            "An off-tank is a reliable interceptor. In phase three it initially targets the Allagan Field carrier, so another player must take it promptly and keep its detonation away from both the carrier and the group.",
          cues: ["proximity"],
          castActionIds: [1991],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "video", "game-data"],
          },
        },
        {
          id: "avatar-biotowers",
          type: "mechanic",
          placement: "support",
          mechanicName: "Biotowers",
          command: "Use assigned charges; never cap two towers together.",
          see: "Biotowers appear at the arena edge and their charge meters rise",
          detail:
            "Standing in a tower's adjacent electrified field adds a charge but also adds Languishing and costs escalating HP. Coordinate who charges each tower; if two or more reach five together, repeated Atomic Ray wipes the party. North creates a Dreadnaught, east creates mines, and south or west deal party damage.",
          cues: ["adds", "raidwide"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "video"],
          },
        },
        {
          id: "avatar-landmines",
          type: "mechanic",
          placement: "support",
          mechanicName: "East tower landmines",
          command: "Detonate mines one at a time before they arm.",
          see: "Three mines appear, then fade from view",
          detail:
            "A mine explodes when touched, dealing party damage and knockback. An assigned durable player can clear them one by one, without being knocked into another. Every remaining mine force-detonates shortly after appearing; keep the Allagan Field carrier clear.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "video"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "game-data",
      title: "FFXIV game data: ContentFinderCondition, BNpcName, and Action",
      url: "https://github.com/xivdev/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "cgwiki",
      title: "The Second Coil of Bahamut - Turn 3",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Second_Coil_of_Bahamut_-_Turn_3",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "pocket-guide",
      title: "The Second Coil of Bahamut - Turn 3 (Normal)",
      url: "https://ffxivguide.akurosia.org/arr/the-second-coil-of-bahamut-turn-3.html",
      kind: "article",
      author: "Akurosia Kamo",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "video",
      title: "Second Coil of Bahamut - Turn 3 Raid Guide",
      url: "https://www.youtube.com/watch?v=IeUiwRI6rqM",
      kind: "video",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
