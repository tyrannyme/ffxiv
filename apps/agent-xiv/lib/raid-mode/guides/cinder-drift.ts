import type { EncounterGuide } from "../types";

/**
 * Covers CFC 717 only: the normal-mode Cinder Drift. It uses Ruby Weapon's verified name row for
 * acquisition and a conservative phase-two cast transition, rather than an unverified Duty
 * Information row.
 */
export const CINDER_DRIFT_GUIDE = {
  schemaVersion: 3,
  id: "cinder-drift-en-generated-1",
  dutyId: "cfc:717",
  locale: "en",
  variant: "duty-finder",
  origin: "generated",
  reviewState: "unreviewed",
  createdAt: "2026-08-09T00:00:00.000Z",
  tracking: {
    mode: "phased-single-boss",
  },
  sections: [
    {
      id: "ruby-weapon",
      order: 10,
      kind: "boss",
      name: "The Ruby Weapon",
      bossNameId: 9250,
      watch: {
        enterWhen: [
          {
            type: "target",
            names: ["the Ruby Weapon"],
            nameIds: [9250],
          },
        ],
        phases: [
          {
            id: "ruby-weapon",
            order: 1,
            name: "Ruby Weapon",
            enterWhen: [
              {
                type: "target",
                names: ["the Ruby Weapon"],
                nameIds: [9250],
              },
            ],
          },
          {
            id: "nael-simulation",
            order: 2,
            name: "Nael simulation",
            enterWhen: [{ type: "cast", actionIds: [19133] }],
          },
        ],
      },
      cards: [
        {
          id: "flexiclaw-followup-ground",
          type: "lead",
          placement: "lead",
          mechanicName: "Liquefaction / Undermine",
          command: "Liquefaction: stand on cracks. Undermine: leave them.",
          see: "Flexiclaw cracks remain after Ravensclaw, then the next cast begins",
          detail:
            "After clearing Ravensclaw's circles, use the same cracks as the answer key: Liquefaction turns the rest of the floor to lethal quicksand, while Undermine detonates the cracks. Do not commit until you identify the follow-up cast.",
          cues: ["sequence", "poison"],
          castActionIds: [19094, 19095],
          castBar: {
            abilityName: "Liquefaction",
            alternateAbilityNames: ["Undermine"],
            sourceIds: ["cgwiki", "gamepur", "game-data"],
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "prima", "game-data"],
          },
        },
        {
          id: "ravensflight-read-dash-order",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ravensflight",
          command: "Read the arrows; move clear of each dash.",
          see: "Ruby Weapon moves to the edge and directional arrows appear",
          detail:
            "The arrows show the order and direction of Ruby Weapon's charges. Choose a space outside the next path and keep adjusting; being clipped can chain into multiple high-damage hits.",
          cues: ["sequence", "lane"],
          castActionIds: [19105],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "twinfinite", "game-data"],
          },
        },
        {
          id: "ruby-dynamics-inside-then-spread",
          type: "mechanic",
          placement: "support",
          mechanicName: "Ruby Dynamics → Homing Laser",
          command: "Get inside the hitbox, then spread your circles.",
          see: "A huge donut forms around Ruby Weapon after the dashes",
          detail:
            "Ruby Dynamics leaves only the hitbox safe. Once it resolves, Homing Laser marks everyone with large circles, so immediately fan out without overlapping another player.",
          cues: ["donut", "spread"],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "twinfinite"],
          },
        },
        {
          id: "negative-personae-separate-adds",
          type: "mechanic",
          placement: "support",
          mechanicName: "Negative Personae",
          command: "Tanks take one Image each and separate them.",
          see: "Two Raven's Images appear while Nael cannot be targeted",
          detail:
            "Kill the adds promptly to return to Nael. Damage dealers receive Meteor Stream circles during this phase: spread them while tanks mitigate the Images' repeated Raven's Claw hits.",
          cues: ["adds", "spread"],
          castActionIds: [19133],
          roleNotes: {
            tank: "Claim one Image each, keep them apart, and mitigate its five-hit tankbuster.",
          },
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "twinfinite", "game-data"],
          },
        },
        {
          id: "magitek-comet-center-then-cover",
          type: "mechanic",
          placement: "support",
          mechanicName: "Magitek Comet → Magitek Meteor",
          command: "Take comet impacts near center, then hide behind one.",
          see: "Four proximity markers surround Nael as a huge meteor descends",
          detail:
            "Move into Nael's hitbox to reduce the four comet impacts. Their fallen rocks block the following Magitek Meteor; get behind a rock before it lands or the party dies.",
          cues: ["proximity", "sequence"],
          castActionIds: [19120, 19121],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "gamepur", "twinfinite", "game-data"],
          },
        },
        {
          id: "mark-ii-catch-and-break-comets",
          type: "mechanic",
          placement: "support",
          mechanicName: "Mark II Magitek Comet",
          command: "Catch each stopped comet, then kill caught comets.",
          see: "Four moving circle arrows settle into final positions",
          detail:
            "Stand in each final circle to catch its comet; an uncaught comet wipes the party. Catchers are disabled and take damage, so the free players must destroy their comets immediately. Tanks are reliable catchers while healers support them.",
          cues: ["adds", "sequence"],
          castActionIds: [19126],
          trust: {
            facts: "corroborated",
            editorial: "ai-synthesized",
            confidence: "high",
            sourceIds: ["cgwiki", "twinfinite", "game-data"],
          },
        },
      ],
    },
  ],
  sources: [
    {
      id: "cgwiki",
      title: "Cinder Drift",
      url: "https://ffxiv.consolegameswiki.com/wiki/Cinder_Drift",
      kind: "wiki",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "gamepur",
      title: "How to defeat Ruby Weapon in Cinder Drift Normal in Final Fantasy XIV",
      url: "https://www.gamepur.com/guides/how-to-defeat-ruby-weapon-in-cinder-drift-normal-in-final-fantasy-xiv",
      kind: "article",
      author: "Jen Diaz",
      revision: "2020-02-28",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "twinfinite",
      title: "FFXIV: Ruby Weapon Cinder Drift Trial Guide",
      url: "https://twinfinite.net/guides/ffxiv-ruby-weapon-cinder-drift-trial-guide/",
      kind: "article",
      author: "Zhiqing Wan",
      revision: "2020-02-21",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "prima",
      title: "Final Fantasy XIV: Shadowbringers — The Cinder Drift/Ruby Weapon Guide",
      url: "https://primagames.com/gaming/final-fantasy-xiv-shadowbringers-cinder-drift-guide-ruby-weapon",
      kind: "article",
      author: "Tim McDonald",
      revision: "2020-02-24",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
    {
      id: "game-data",
      title: "FFXIV datamining: CFC 717, BNpcName, and Action",
      url: "https://github.com/xivapi/ffxiv-datamining/tree/76998d66d140c7232ea13d753dc602d5d4dd3cbc/csv/en",
      kind: "game-data",
      revision: "76998d66d140c7232ea13d753dc602d5d4dd3cbc",
      retrievedAt: "2026-08-09T00:00:00.000Z",
    },
  ],
} as const satisfies EncounterGuide;
