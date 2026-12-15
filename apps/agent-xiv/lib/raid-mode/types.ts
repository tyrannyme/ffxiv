export type DutyId = `cfc:${number}`;

export type DutyContentType =
  | "dungeon"
  | "trial"
  | "raid"
  | "alliance-raid"
  | "ultimate"
  | "criterion"
  | "other";

export type DutyDifficulty = "normal" | "hard" | "extreme" | "chaotic" | "savage" | "ultimate";
export type PlayerRole = "tank" | "healer" | "melee" | "ranged" | "caster";

/** Stable game-sheet identity. Agent-generated content must reference this, never replace it. */
export type DutyCatalogEntry = {
  schemaVersion: 1;
  id: DutyId;
  cfcId: number;
  /** ContentFinderCondition.Image icon identity. Omit when the game has no banner. */
  bannerImageId?: number;
  territoryIds: readonly number[];
  name: string;
  expansion: string;
  contentType: DutyContentType;
  difficulty: DutyDifficulty;
  level?: number;
  itemLevel?: number;
};

export type GuideSource = {
  id: string;
  title: string;
  url: string;
  kind: "official" | "wiki" | "game-data" | "code" | "video" | "article" | "community";
  author?: string;
  revision?: string;
  retrievedAt: string;
};

/**
 * Familiar FFXIV mechanic vocabulary.
 * Generated guides select cues; the UI maps them to local assets.
 */
export type MechanicCue =
  | "adds"
  | "cleave"
  | "donut"
  | "knockback"
  | "lane"
  | "line-stack"
  | "poison"
  | "proximity"
  | "push"
  | "raidwide"
  | "sequence"
  | "spread"
  | "stack"
  | "tankbuster";

/** Generic enemy/role tokens — never creature-specific enemy_small/medium/large art. */
export type RaidActorToken =
  | "boss"
  | "add"
  | "turret"
  | "player"
  | "tank"
  | "healer"
  | "melee"
  | "ranged"
  | "caster";

export type RaidMarkerToken =
  | "attack1"
  | "attack2"
  | "attack3"
  | "attack4"
  | "bind1"
  | "ignore1"
  | "tankbuster"
  | "waymark_a"
  | "waymark_b"
  | "waymark_c"
  | "waymark_d"
  | "waymark_1"
  | "waymark_2"
  | "waymark_3"
  | "waymark_4"
  | "shape_circle"
  | "shape_cross"
  | "shape_square"
  | "shape_triangle";

export type RaidShapeToken =
  | "circle"
  | "donut"
  | "half"
  | "knock"
  | "pie"
  | "push"
  | "quarter"
  | "ring"
  | "square"
  | "stack"
  | "stack-line"
  | "wedge";

export type ArenaZoneKind = "danger" | "safe" | "poison" | "lane" | "knock";

/** Normalized 0–100 arena coordinates so agents describe geometry without CSS. */
export type ArenaZone = {
  id: string;
  kind: ArenaZoneKind;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  pattern?: "hatch" | "solid" | "dashed" | "blur";
  label?: string;
};

export type ArenaActor = {
  id: string;
  token: RaidActorToken;
  x: number;
  y: number;
  /** Fake / blurry projection (Deceiver-style). */
  fake?: boolean;
  facing?: "n" | "e" | "s" | "w";
  label?: string;
};

export type ArenaMarker = {
  id: string;
  marker: RaidMarkerToken;
  x: number;
  y: number;
};

export type ArenaCallout = {
  id: string;
  text: string;
  x: number;
  y: number;
};

export type ArenaArrow = {
  id: string;
  x: number;
  y: number;
  facing: "n" | "e" | "s" | "w";
  tone?: "neutral" | "safe" | "danger";
};

/**
 * Data-driven arena diagram.
 * Agents emit zones/actors/markers/callouts; the renderer owns assets and FFXIV colors.
 */
export type EncounterVisual = {
  kind: "arena";
  bounds: "square" | "rect";
  /** Width / height. Square ≈ 1, Origenics Deceiver ≈ 0.8, Ambrose ≈ 0.77. */
  aspect?: number;
  zones?: readonly ArenaZone[];
  actors?: readonly ArenaActor[];
  markers?: readonly ArenaMarker[];
  arrows?: readonly ArenaArrow[];
  callouts?: readonly ArenaCallout[];
  caption: string;
};

export type GuideFactTrust = "verified" | "corroborated" | "unverified";
export type GuideEditorialOrigin = "ai-synthesized" | "player-reviewed" | "author-override";
export type GuideCardPlacement = "lead" | "support" | "reference";

/**
 * Facts and editorial judgment are deliberately tracked independently. A mechanically
 * accurate card can still be a poor choice for the primary surface.
 */
export type GuideCardTrust = {
  facts: GuideFactTrust;
  editorial: GuideEditorialOrigin;
  confidence: "high" | "medium" | "low";
  sourceIds: readonly string[];
  /** Regeneration must preserve the reviewed card verbatim unless a human unlocks it. */
  sticky?: boolean;
};

type GuideCardBase = {
  id: string;
  placement: GuideCardPlacement;
  /** The short action the player should take. */
  command: string;
  /** The thing on screen that should trigger the action. */
  see?: string;
  detail?: string;
  cues?: readonly MechanicCue[];
  roleNotes?: Partial<Record<PlayerRole, string>>;
  visual?: EncounterVisual;
  /**
   * Required when a verified, player-visible cast is a useful cue for this card.
   * Action IDs alone are not evidence: instant and uncast abilities may still
   * have IDs.
   */
  castBar?: {
    abilityName: string;
    /** Other exact cast names that can cue the same card. */
    alternateAbilityNames?: readonly string[];
    /** Exact cast names that follow the primary cast in this card's sequence. */
    followupAbilityNames?: readonly string[];
    sourceIds: readonly string[];
  };
  trust: GuideCardTrust;
};

export type LeadGuideCard = GuideCardBase & {
  type: "lead";
  mechanicName?: string;
  castActionIds?: readonly number[];
};

export type DutyNoteGuideCard = GuideCardBase & {
  type: "duty-note";
  when: string;
  severity: "wipe-risk" | "important" | "useful";
};

export type MechanicGuideCard = GuideCardBase & {
  type: "mechanic";
  mechanicName: string;
  castActionIds?: readonly number[];
};

export type TextGuideCard = GuideCardBase & {
  type: "text";
  label?: string;
};

/** Sparse on purpose: a section may contain a single excellent lead card. */
export type GuideCard = LeadGuideCard | DutyNoteGuideCard | MechanicGuideCard | TextGuideCard;

/**
 * A live game signal that can advance Raid Mode: the player's target, or an action that
 * target is casting.
 */
export type EncounterWatchTrigger =
  | {
      type: "target";
      names?: readonly string[];
      nameIds?: readonly number[];
    }
  | {
      type: "cast";
      actionIds: readonly number[];
    };

export type EncounterPhase = {
  id: string;
  order: number;
  name: string;
  enterWhen: readonly EncounterWatchTrigger[];
};

export type EncounterWatch = {
  /** Zero-based row in the game's Duty Information objective list. */
  objectiveIndex?: number;
  enterWhen: readonly EncounterWatchTrigger[];
  phases?: readonly EncounterPhase[];
};

export type GuideTracking = {
  /** Dungeon sequences get a progress rail; single encounters keep one boss surface. */
  mode: "sequence" | "single-boss" | "phased-single-boss";
  /** Optional authored prep section; otherwise all pre-boss sections form Prep. */
  prepSectionId?: string;
};

export type GuideSection = {
  id: string;
  order: number;
  kind: "prep" | "trash" | "boss" | "note";
  name: string;
  /** Legacy BNpcName row identity; prefer watch.enterWhen for new guides. */
  bossNameId?: number;
  watch?: EncounterWatch;
  cards: readonly GuideCard[];
};

/** What Raid Mode shows for one duty, whether a person or the agent wrote it. */
export type EncounterGuide = {
  schemaVersion: 3;
  id: string;
  dutyId: DutyId;
  locale: string;
  variant: string;
  origin: "authored" | "generated";
  reviewState: "reviewed" | "unreviewed" | "stale";
  createdAt: string;
  reviewedAt?: string;
  tracking?: GuideTracking;
  sections: readonly GuideSection[];
  sources: readonly GuideSource[];
  generation?: {
    agent: string;
    generatedAt: string;
    sourceRevisionIds: readonly string[];
  };
};

/** A guide with its duty, as stored in a file or published by the agent. */
export type RaidGuideArtifact = {
  schemaVersion: 1;
  duty: DutyCatalogEntry;
  guide: EncounterGuide;
};
