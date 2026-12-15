import type { EncounterGuide } from "../types";

/** Covers CFC 81, the two-target ARR trial; no target swapping is required. */
export const THE_DRAGONS_NECK_GUIDE = {
  schemaVersion: 3,
  id: "the-dragons-neck-en-generated-1",
  dutyId: "cfc:81",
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
      id: "ultros-and-typhon",
      order: 10,
      kind: "boss",
      name: "Ultros & Typhon",
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["Ultros", "Typhon"],
            nameIds: [3046, 3047],
          },
        ],
      },
      cards: [
        {
          id: "imp-song-stop-severe-snort",
          type: "lead",
          placement: "lead",
          mechanicName: "Imp Song → Severe Snort",
          command: "Imps: take Aqua Breath, then Imp Punch Typhon.",
          see: "DPS become imps; Typhon moves center and casts Severe Snort",
          detail:
            "Intentionally stand in Ultros's Aqua Breath for Wet Plate, then use the empowered Imp Punch on Typhon. Eight Wet-Plate punches remove his Invigorate stacks and stop the huge knockback; get two stacks each when all four DPS are imps.",
          cues: ["sequence", "knockback"],
          castBar: {
            abilityName: "Severe Snort",
            sourceIds: ["cgwiki"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo", "game-data"],
          },
        },
        {
          id: "snortsault-hold-center",
          type: "mechanic",
          placement: "support",
          mechanicName: "Snortsault → Snort",
          command: "Move to center and keep running inward.",
          see: "Typhon moves to the middle for repeated wind knockbacks",
          detail:
            "The late sequence includes a large knockback followed by repeated Snorts. Starting close to the middle leaves room to recover each push; Arm's Length or Surecast can negate a knockback.",
          cues: ["knockback", "sequence"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo"],
          },
        },
        {
          id: "platform-team-failure",
          type: "duty-note",
          placement: "support",
          when: "Anyone is knocked off the platform",
          severity: "wipe-risk",
          command: "Get back in; never leave the whole team outside.",
          see: "A knockback sends a player beyond the circular platform",
          detail:
            "Falling out stuns a player briefly, but they can return. The duty fails if every party member is outside at once, so avoid following a knocked-back teammate off the arena.",
          cues: ["knockback"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "ffxivinfo"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "The Dragon's Neck",
      url: "https://ffxiv.consolegameswiki.com/wiki/The_Dragon%27s_Neck",
      kind: "wiki",
      revision: "oldid 1439274",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "ffxivinfo",
      title: "The Dragon's Neck Trial",
      url: "https://www.ffxivinfo.com/trials/the-dragons-neck",
      kind: "article",
      author: "Xenor",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV game data: CFC 81, BNpcName, and Dragon's Neck actions",
      url: "https://github.com/xivapi/ffxiv-datamining",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "autoduty",
      title: "AutoDuty: The Dragon's Neck route",
      url: "https://github.com/ffxivcode/AutoDuty",
      kind: "code",
      revision: "b0547001a582587ded977d08cb4c54fce7d42df7",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
