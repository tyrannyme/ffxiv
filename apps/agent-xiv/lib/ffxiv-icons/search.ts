import { readFileSync } from "node:fs";
import { join } from "node:path";

import raidAssets from "../raid-mode/generated/raid-assets.json";
import semanticCatalog from "./semantic-catalog.json";

/** Action and status icons, written by `pnpm sync:icons`. */
const SHEET_ICON_INDEX_PATH = join(process.cwd(), "data", "ffxiv", "icon-index.json");

export const FFXIV_ICON_KINDS = [
  "action",
  "status",
  "actor",
  "marker",
  "shape",
  "duty",
  "social",
  "currency",
  "content",
  "travel",
] as const;
export type FfxivIconKind = (typeof FFXIV_ICON_KINDS)[number];

type IconIndexEntry = {
  id: string;
  assetId: string;
  kind: FfxivIconKind;
  rowId?: number;
  name: string;
  description?: string;
  job?: string;
  jobName?: string;
  jobs?: string[];
  jobNames?: string[];
  category?: string;
  level?: number;
  playerAction?: boolean;
  pvp?: boolean;
  dispellable?: boolean;
  aliases: string[];
};

export type FfxivIconSearchHit = Omit<IconIndexEntry, "aliases"> & { score: number };

export type FfxivIconSearchOptions = {
  kinds?: readonly FfxivIconKind[];
  limit?: number;
};

const DUTY_ICONS: readonly IconIndexEntry[] = [
  duty("dungeon", "Dungeon", ["duty", "instance"]),
  duty("high-end-duty", "High-end Duty", ["savage", "extreme", "ultimate", "raid finder"]),
  duty("raid", "Raid", ["normal raid", "alliance raid"]),
  duty("trial", "Trial", ["boss duty"]),
  duty("ultimate", "Ultimate", ["high-end duty"]),
];

const RAID_ICONS: readonly IconIndexEntry[] = raidAssets.assets.map((asset) => ({
  id: asset.id,
  assetId: asset.id,
  kind: asset.kind as FfxivIconKind,
  name: asset.label,
  aliases: [
    ...asset.tags,
    ...Object.entries(raidAssets.cueAliases)
      .filter(([, assetIds]) => assetIds.includes(asset.id))
      .map(([cue]) => cue),
  ],
}));

const BUILT_IN_ICONS: readonly IconIndexEntry[] = [
  ...RAID_ICONS,
  ...DUTY_ICONS,
  ...semanticCatalog.entries.map(({ source, ...entry }) => ({
    ...entry,
    kind: entry.kind as FfxivIconKind,
    rowId: source.rowId,
  })),
];

type IconIndex = { assetIds: ReadonlySet<string>; entries: readonly IconIndexEntry[] };

const builtInIndex = createIndex(BUILT_IN_ICONS);
let fullIndex: IconIndex | undefined;

/** Without synced game data, search still covers roles, markers, duties, and common concepts. */
function iconIndex(): IconIndex {
  if (fullIndex) return fullIndex;
  try {
    const { entries } = JSON.parse(readFileSync(SHEET_ICON_INDEX_PATH, "utf8")) as {
      entries: IconIndexEntry[];
    };
    fullIndex = createIndex([...BUILT_IN_ICONS, ...entries]);
    return fullIndex;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return builtInIndex;
  }
}

function createIndex(entries: readonly IconIndexEntry[]): IconIndex {
  return { assetIds: new Set(entries.map((entry) => entry.assetId)), entries };
}

function duty(type: string, name: string, aliases: string[]): IconIndexEntry {
  return { id: `duty:${type}`, assetId: `duty:${type}`, kind: "duty", name, aliases };
}

export function isKnownFfxivIconAssetId(value: string) {
  return iconIndex().assetIds.has(value);
}

/**
 * Reject a visually plausible but semantically unrelated selection (for example using a
 * tankbuster marker for an item visibly labelled “Tank”). This intentionally accepts a small
 * top-result band because several raid cues have multiple equally valid visual conventions.
 */
export function isFfxivIconRelevantToLabel(assetId: string, label: string) {
  const hits = searchFfxivIcons(label, { limit: 20 });
  const selected = hits.find((hit) => hit.assetId === assetId);
  const topScore = hits[0]?.score;
  if (selected === undefined || topScore === undefined) return false;
  return selected.score >= Math.max(100, topScore * 0.7);
}

export function searchFfxivIcons(
  query: string,
  { kinds, limit = 8 }: FfxivIconSearchOptions = {},
): readonly FfxivIconSearchHit[] {
  const normalizedQuery = normalize(query);
  const queryTokens = tokenize(normalizedQuery);
  if (!normalizedQuery || queryTokens.length === 0) return [];
  const meaningQuery = queryTokens.join(" ");

  const allowedKinds = kinds?.length ? new Set(kinds) : undefined;
  const bestByAsset = new Map<string, { entry: IconIndexEntry; score: number }>();

  for (const entry of iconIndex().entries) {
    if (allowedKinds && !allowedKinds.has(entry.kind)) continue;
    const score = scoreEntry(entry, meaningQuery, queryTokens);
    if (score <= 0) continue;
    const previous = bestByAsset.get(entry.assetId);
    if (
      !previous ||
      score > previous.score ||
      (score === previous.score && prefer(entry, previous.entry))
    ) {
      bestByAsset.set(entry.assetId, { entry, score });
    }
  }

  return [...bestByAsset.values()]
    .toSorted(
      (a, b) =>
        b.score - a.score ||
        Number(Boolean(b.entry.playerAction)) - Number(Boolean(a.entry.playerAction)) ||
        a.entry.name.localeCompare(b.entry.name, "en") ||
        a.entry.id.localeCompare(b.entry.id, "en"),
    )
    .slice(0, Math.max(1, Math.min(limit, 20)))
    .map(({ entry, score }) => ({
      id: entry.id,
      assetId: entry.assetId,
      kind: entry.kind,
      name: entry.name,
      score,
      ...(entry.rowId === undefined ? {} : { rowId: entry.rowId }),
      ...(entry.description ? { description: entry.description } : {}),
      ...(entry.job ? { job: entry.job } : {}),
      ...(entry.jobName ? { jobName: entry.jobName } : {}),
      ...(entry.jobs?.length ? { jobs: entry.jobs } : {}),
      ...(entry.jobNames?.length ? { jobNames: entry.jobNames } : {}),
      ...(entry.category ? { category: entry.category } : {}),
      ...(entry.level === undefined ? {} : { level: entry.level }),
      ...(entry.playerAction ? { playerAction: true } : {}),
      ...(entry.pvp ? { pvp: true } : {}),
      ...(entry.dispellable ? { dispellable: true } : {}),
    }));
}

function scoreEntry(entry: IconIndexEntry, query: string, queryTokens: readonly string[]) {
  const name = normalize(entry.name);
  const id = normalize(entry.id);
  const aliases = new Set(entry.aliases.map(normalize));
  const context = normalize(
    [
      entry.kind,
      entry.category,
      entry.job,
      entry.jobName,
      ...(entry.jobs ?? []),
      ...(entry.jobNames ?? []),
      ...entry.aliases,
    ]
      .filter(Boolean)
      .join(" "),
  );
  const searchable = `${name} ${context} ${id}`;

  let score = 0;
  if (name === query) score += 1_000;
  else if (name.startsWith(query)) score += 500;
  else if (name.includes(query)) score += 320;
  if (id === query) score += 900;
  if (aliases.has(query)) score += 850;

  let matchedTokens = 0;
  for (const token of queryTokens) {
    if (name.split(" ").includes(token)) {
      score += 100;
      matchedTokens += 1;
    } else if (aliases.has(token)) {
      score += 90;
      matchedTokens += 1;
    } else if (context.split(" ").includes(token)) {
      score += 65;
      matchedTokens += 1;
    } else if (searchable.includes(token)) {
      score += 20;
      matchedTokens += 1;
    }
  }
  if (matchedTokens !== queryTokens.length) return 0;
  score += matchedTokens * 30;

  if (entry.kind === "action" && entry.playerAction) score += 80;
  if (entry.kind === "action" && !entry.playerAction) score -= 15;
  if (entry.kind === "actor") score += 45;
  if (entry.kind === "marker" || entry.kind === "shape") score += 35;
  if (entry.kind === "duty") score += 25;
  if (
    entry.kind === "social" ||
    entry.kind === "currency" ||
    entry.kind === "content" ||
    entry.kind === "travel"
  ) {
    score += 60;
  }
  if (entry.assetId === "game:405") score -= 100;
  if (entry.pvp && !queryTokens.includes("pvp")) score -= 20;
  return score;
}

function prefer(candidate: IconIndexEntry, current: IconIndexEntry) {
  return (
    Number(Boolean(candidate.playerAction)) > Number(Boolean(current.playerAction)) ||
    (candidate.rowId ?? Number.MAX_SAFE_INTEGER) < (current.rowId ?? Number.MAX_SAFE_INTEGER)
  );
}

function normalize(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, " ")
    .replaceAll(/\s+/g, " ")
    .trim();
}

function tokenize(value: string) {
  return value.split(" ").filter((token) => token.length > 0 && !STOP_WORDS.has(token));
}

const STOP_WORDS = new Set([
  "a",
  "an",
  "for",
  "icon",
  "image",
  "marker",
  "of",
  "role",
  "symbol",
  "the",
  "to",
  "visual",
]);
