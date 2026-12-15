import {
  RAID_ASSET_CUES,
  RAID_ASSET_IDS,
  type RaidAssetCue,
  type RaidAssetId,
} from "./generated/raid-asset-ids";
import rawManifest from "./generated/raid-assets.json";

export { RAID_ASSET_CUES, RAID_ASSET_IDS, type RaidAssetCue, type RaidAssetId };

export type RaidAssetKind = "actor" | "marker" | "shape";
export type RaidAssetFormat = "png" | "svg";

export type RaidAsset = {
  id: RaidAssetId;
  kind: RaidAssetKind;
  label: string;
  path: `/icons/raid/${string}`;
  format: RaidAssetFormat;
  width: number;
  height: number;
  tags: readonly string[];
};

export type RaidAssetManifest = {
  schemaVersion: 1;
  sourceRoot: "/icons/raid";
  cueAliases: Readonly<Record<RaidAssetCue, readonly RaidAssetId[]>>;
  assets: readonly RaidAsset[];
};

export type RaidAssetSearchOptions = {
  kind?: RaidAssetKind;
  tags?: readonly string[];
  limit?: number;
};

export const raidAssetManifest = rawManifest as RaidAssetManifest;

const raidAssetIds = new Set<string>(RAID_ASSET_IDS);
const raidAssetCues = new Set<string>(RAID_ASSET_CUES);
const assetsById = new Map(raidAssetManifest.assets.map((asset) => [asset.id, asset]));

export function isRaidAssetId(value: string): value is RaidAssetId {
  return raidAssetIds.has(value);
}

export function isRaidAssetCue(value: string): value is RaidAssetCue {
  return raidAssetCues.has(value);
}

export function getRaidAsset(id: RaidAssetId): RaidAsset {
  const asset = assetsById.get(id);
  if (!asset) throw new Error(`Raid asset manifest does not contain “${id}”.`);
  return asset;
}

export function getRaidAssetPath(id: RaidAssetId): RaidAsset["path"] {
  return getRaidAsset(id).path;
}

export function getRaidCueAssets(cue: RaidAssetCue): readonly RaidAsset[] {
  return raidAssetManifest.cueAliases[cue].map(getRaidAsset);
}

export function searchRaidAssets(
  query: string,
  { kind, limit = 20, tags = [] }: RaidAssetSearchOptions = {},
): readonly RaidAsset[] {
  const terms = normalize(query).split(" ").filter(Boolean);
  const requiredTags = tags.map(normalize);

  return raidAssetManifest.assets
    .filter((asset) => !kind || asset.kind === kind)
    .filter((asset) =>
      requiredTags.every((tag) => asset.tags.some((item) => normalize(item) === tag)),
    )
    .map((asset) => ({ asset, score: scoreAsset(asset, terms) }))
    .filter(({ score }) => terms.length === 0 || score > 0)
    .toSorted((a, b) => b.score - a.score || a.asset.id.localeCompare(b.asset.id))
    .slice(0, Math.max(0, limit))
    .map(({ asset }) => asset);
}

function scoreAsset(asset: RaidAsset, terms: readonly string[]) {
  const id = normalize(asset.id);
  const label = normalize(asset.label);
  const tags = asset.tags.map(normalize);
  return terms.reduce((score, term) => {
    if (id === term || label === term) return score + 12;
    if (tags.includes(term)) return score + 8;
    if (id.includes(term) || label.includes(term)) return score + 4;
    if (tags.some((tag) => tag.includes(term))) return score + 2;
    return score;
  }, 0);
}

function normalize(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replaceAll(/[_:-]+/g, " ")
    .replaceAll(/\s+/g, " ");
}
