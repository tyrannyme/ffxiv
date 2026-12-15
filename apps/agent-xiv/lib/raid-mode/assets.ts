import { getRaidAssetPath } from "./asset-manifest";
import type { RaidAssetId } from "./generated/raid-asset-ids";
import type { MechanicCue, RaidActorToken, RaidMarkerToken, RaidShapeToken } from "./types";

/**
 * UI-owned semantic → asset map.
 * Guides reference MechanicCue / tokens only; they never invent paths.
 * Paths resolve through the raid asset manifest except Status icons (poison).
 */

const CUE_PRIMARY = {
  adds: "actor:enemy2",
  cleave: "shape:ff-wedge",
  donut: "shape:ff-donut",
  knockback: "shape:ff-knock",
  lane: "marker:crosshairs",
  "line-stack": "shape:ff-stackline",
  proximity: "marker:proximity",
  push: "shape:ff-push",
  raidwide: "shape:ff-ring",
  sequence: "marker:attack1",
  spread: "marker:target_red",
  stack: "shape:ff-stack",
  tankbuster: "marker:tankbuster",
} as const satisfies Record<Exclude<MechanicCue, "poison">, RaidAssetId>;

const ACTOR_IDS = {
  boss: "actor:enemy1",
  add: "actor:enemy2",
  turret: "actor:enemy3",
  player: "actor:any",
  tank: "actor:tank",
  healer: "actor:healer",
  melee: "actor:melee",
  ranged: "actor:physical_ranged",
  caster: "actor:magic_ranged",
} as const satisfies Record<RaidActorToken, RaidAssetId>;

const MARKER_IDS = {
  attack1: "marker:attack1",
  attack2: "marker:attack2",
  attack3: "marker:attack3",
  attack4: "marker:attack4",
  bind1: "marker:bind1",
  ignore1: "marker:ignore1",
  tankbuster: "marker:tankbuster",
  waymark_a: "marker:waymark_a",
  waymark_b: "marker:waymark_b",
  waymark_c: "marker:waymark_c",
  waymark_d: "marker:waymark_d",
  waymark_1: "marker:waymark_1",
  waymark_2: "marker:waymark_2",
  waymark_3: "marker:waymark_3",
  waymark_4: "marker:waymark_4",
  shape_circle: "marker:shape_circle",
  shape_cross: "marker:shape_cross",
  shape_square: "marker:shape_square",
  shape_triangle: "marker:shape_triangle",
} as const satisfies Record<RaidMarkerToken, RaidAssetId>;

const SHAPE_IDS = {
  circle: "shape:ff-circle",
  donut: "shape:ff-donut",
  half: "shape:ff-half",
  knock: "shape:ff-knock",
  pie: "shape:ff-pie",
  push: "shape:ff-push",
  quarter: "shape:ff-quarter",
  ring: "shape:ff-ring",
  square: "shape:ff-square",
  stack: "shape:ff-stack",
  "stack-line": "shape:ff-stackline",
  wedge: "shape:ff-wedge",
} as const satisfies Record<RaidShapeToken, RaidAssetId>;

const POISON_STATUS_ICON = "/icons/ffxiv/215000/215007.png";

function mapAssets<T extends string>(ids: Record<T, RaidAssetId>): Record<T, string> {
  const entries = Object.entries(ids) as [T, RaidAssetId][];
  return Object.fromEntries(entries.map(([key, id]) => [key, getRaidAssetPath(id)])) as Record<
    T,
    string
  >;
}

export const MECHANIC_CUE_ASSETS: Record<MechanicCue, string> = {
  ...mapAssets(CUE_PRIMARY),
  poison: POISON_STATUS_ICON,
};

export const ACTOR_ASSETS = mapAssets(ACTOR_IDS);
export const MARKER_ASSETS = mapAssets(MARKER_IDS);
export const SHAPE_ASSETS = mapAssets(SHAPE_IDS);

const JOB_ASSET_IDS = {
  AST: "actor:AST",
  BLM: "actor:BLM",
  BLU: "actor:BLU",
  BRD: "actor:BRD",
  BST: "actor:BST",
  DNC: "actor:DNC",
  DRG: "actor:DRG",
  DRK: "actor:DRK",
  GNB: "actor:GNB",
  MCH: "actor:MCH",
  MNK: "actor:MNK",
  NIN: "actor:NIN",
  PCT: "actor:PCT",
  PLD: "actor:PLD",
  RDM: "actor:RDM",
  RPR: "actor:RPR",
  SAM: "actor:SAM",
  SCH: "actor:SCH",
  SGE: "actor:SGE",
  SMN: "actor:SMN",
  VPR: "actor:VPR",
  WAR: "actor:WAR",
  WHM: "actor:WHM",
} as const satisfies Record<string, RaidAssetId>;

export function jobActorAsset(job: string | undefined): string {
  if (!job || !Object.hasOwn(JOB_ASSET_IDS, job)) return ACTOR_ASSETS.player;
  return getRaidAssetPath(JOB_ASSET_IDS[job as keyof typeof JOB_ASSET_IDS]);
}
