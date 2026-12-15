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

/** Places in a picture of the floor, from 0 to 100 both ways, seen from above. Angles are clockwise from up. */
export type SceneShape =
  | { shape: "all" }
  | { shape: "circle"; x: number; y: number; r: number }
  | { shape: "ring"; x: number; y: number; r: number; inner: number }
  | { shape: "rect"; x: number; y: number; w: number; h: number }
  | { shape: "cone"; x: number; y: number; r: number; angle: number; width: number }
  | { shape: "poly"; points: readonly (readonly [number, number])[] };

export type SceneMark = {
  kind: "boss" | "you" | "tank" | "ally" | "thing" | "wall";
  x: number;
  y: number;
  label?: string;
  tone?: "danger";
  facing?: number;
};

/** Where is safe and where you stand. Only drawn when the guide's facts say where. */
export type GuideScene = {
  floor: "round" | "hall" | "open";
  danger?: readonly SceneShape[];
  /** Less dangerous, or dangerous without a mark on the floor. */
  soft?: readonly SceneShape[];
  safe?: readonly SceneShape[];
  marks: readonly SceneMark[];
  path?: readonly (readonly [number, number])[];
  /** What the picture is drawn around, and what it leaves out. */
  note: string;
};

type GlanceWords = { do: string; say: string };

/** The card in the words of a friend, short enough to read in the middle of a fight. The facts are the card's. `glance.test.ts` has the most that fits. */
export type GuideGlance = GlanceWords & {
  see: string;
  /** It kills you or the whole party. */
  deadly?: boolean;
  /** The role that this is really about. The others get less of it. */
  job?: PlayerRole;
  roles?: Partial<Record<PlayerRole, GlanceWords>>;
  scene?: GuideScene;
  /** When the cast says which version it is. */
  cases?: readonly (GlanceWords & {
    casts: readonly number[];
    see: string;
    roles?: Partial<Record<PlayerRole, GlanceWords>>;
    scene?: GuideScene;
  })[];
};

type GuideCardBase = {
  id: string;
  placement: GuideCardPlacement;
  /** The short action the player should take. */
  command: string;
  /** The thing on screen that should trigger the action. */
  see?: string;
  detail?: string;
  glance?: GuideGlance;
  cues?: readonly MechanicCue[];
  roleNotes?: Partial<Record<PlayerRole, string>>;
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
  /** The day it was checked against the fight, such as "2026-12-15". Missing until somebody did. */
  checkedOn?: string;
  createdAt: string;
  tracking?: GuideTracking;
  sections: readonly GuideSection[];
  sources: readonly GuideSource[];
  generation?: {
    agent: string;
    generatedAt: string;
    sourceRevisionIds: readonly string[];
  };
};
