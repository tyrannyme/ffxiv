/**
 * Lodestone helpers for character portraits.
 *
 * Portrait URLs are not constructible from name/world alone. They look like:
 *   https://img2.finalfantasyxiv.com/f/{hashA}_{hashB}{sizeCode}.jpg?{cacheBuster}
 * where sizeCode is typically `fc0` (face crop) or `fl0` (larger portrait).
 * We scrape the official Lodestone HTML for the assigned asset.
 *
 * Cache layers:
 * 1. In-process Map (fast, lost on restart)
 * 2. Disk `.eve/cache/lodestone-portraits.json` (survives restarts; long TTL)
 */

import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

import { USER_AGENT } from "./user-agent";

const LODESTONE_ORIGIN = "https://na.finalfantasyxiv.com";

type LodestonePortrait = {
  characterId: number;
  profileUrl: string;
  /** Larger portrait (prefer for profile chrome). */
  portraitUrl: string;
  /** Face crop / list avatar. */
  faceUrl: string;
  name: string;
  world: string;
};

type CacheEntry = {
  expiresAt: number;
  value: LodestonePortrait | null;
};

const portraitCache = new Map<string, CacheEntry>();
/** Positive hits: 30 days — Lodestone art almost never changes for a character. */
const POSITIVE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
/** Misses: 1 hour so new characters / rename recover. */
const NEGATIVE_TTL_MS = 60 * 60 * 1000;
/** Transient errors: 5 minutes. */
const ERROR_TTL_MS = 5 * 60 * 1000;

let diskLoaded = false;
let diskDirty = false;

function cacheDir(): string {
  return join(process.cwd(), ".eve", "cache");
}

function diskPath(): string {
  return join(cacheDir(), "lodestone-portraits.json");
}

function cacheKey(name: string, world: string) {
  return `${name.trim().toLowerCase()}|${world.trim().toLowerCase()}`;
}

function loadDiskCache() {
  if (diskLoaded) return;
  diskLoaded = true;
  try {
    const path = diskPath();
    if (!existsSync(path)) return;
    const raw = readFileSync(path, "utf8");
    const parsed = JSON.parse(raw) as Record<string, CacheEntry>;
    const now = Date.now();
    for (const [k, v] of Object.entries(parsed)) {
      if (!v || typeof v.expiresAt !== "number") continue;
      if (v.expiresAt <= now) continue;
      portraitCache.set(k, v);
    }
  } catch {
    // Corrupt cache — ignore; next write recreates.
  }
}

function scheduleDiskFlush() {
  diskDirty = true;
  // Debounce: flush on next tick so burst lookups write once.
  queueMicrotask(() => {
    if (!diskDirty) return;
    diskDirty = false;
    try {
      mkdirSync(cacheDir(), { recursive: true });
      const out: Record<string, CacheEntry> = {};
      const now = Date.now();
      for (const [k, v] of portraitCache) {
        if (v.expiresAt > now) out[k] = v;
      }
      writeFileSync(diskPath(), JSON.stringify(out, null, 0), "utf8");
    } catch {
      // Non-fatal — memory cache still works.
    }
  });
}

function putCache(key: string, value: LodestonePortrait | null, ttlMs: number) {
  portraitCache.set(key, { expiresAt: Date.now() + ttlMs, value });
  scheduleDiskFlush();
}

/** Swap Lodestone face/portrait size codes when one URL is known. */
function withPortraitSize(url: string, size: "face" | "portrait"): string {
  const code = size === "face" ? "fc0" : "fl0";
  return url.replace(/(f\/[a-f0-9]{32}_[a-f0-9]{32})(fc0|fl0)/i, `$1${code}`);
}

export async function lookupLodestonePortrait(
  name: string,
  world: string,
): Promise<LodestonePortrait | null> {
  loadDiskCache();
  const key = cacheKey(name, world);
  const cached = portraitCache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  try {
    const value = await fetchLodestonePortrait(name, world);
    putCache(key, value, value ? POSITIVE_TTL_MS : NEGATIVE_TTL_MS);
    return value;
  } catch {
    putCache(key, null, ERROR_TTL_MS);
    return null;
  }
}

async function fetchLodestonePortrait(
  name: string,
  world: string,
): Promise<LodestonePortrait | null> {
  const searchUrl = new URL("/lodestone/character/", LODESTONE_ORIGIN);
  searchUrl.searchParams.set("q", name.trim());
  searchUrl.searchParams.set("worldname", world.trim());

  const searchHtml = await fetchText(searchUrl.toString());

  // Character search entries: href to character id near the name + face img.
  const entryRe =
    /href="(\/lodestone\/character\/(\d+)\/)"[\s\S]{0,1200}?class="entry__name"[^>]*>([^<]+)/gi;
  let match: RegExpExecArray | null;
  let characterId: number | undefined;
  let matchedName = "";

  while ((match = entryRe.exec(searchHtml)) !== null) {
    const id = Number(match[2]);
    const entryName = decodeHtml(match[3].trim());
    if (entryName.toLowerCase() === name.trim().toLowerCase()) {
      characterId = id;
      matchedName = entryName;
      break;
    }
  }

  // The search also lists partial matches, which are other people.
  if (characterId === undefined) return null;

  const profileUrl = `${LODESTONE_ORIGIN}/lodestone/character/${characterId}/`;
  const profileHtml = await fetchText(profileUrl);

  // Portrait (fl0) and face (fc0) from known Lodestone selectors / URL patterns.
  const portraitMatch =
    profileHtml.match(
      /js__image_popup[^>]*>\s*<img[^>]+src="(https:\/\/img2\.finalfantasyxiv\.com\/f\/[^"]+)"/i,
    ) ??
    profileHtml.match(
      /(https:\/\/img2\.finalfantasyxiv\.com\/f\/[a-f0-9]{32}_[a-f0-9]{32}fl0\.jpg\?[^"'\s]+)/i,
    );

  const faceMatch =
    profileHtml.match(
      /frame__chara__face[^>]*>\s*<img[^>]+src="(https:\/\/img2\.finalfantasyxiv\.com\/f\/[^"]+)"/i,
    ) ??
    profileHtml.match(
      /(https:\/\/img2\.finalfantasyxiv\.com\/f\/[a-f0-9]{32}_[a-f0-9]{32}fc0\.jpg\?[^"'\s]+)/i,
    );

  const portraitUrl = portraitMatch?.[1];
  const faceUrl = faceMatch?.[1];

  if (!portraitUrl && !faceUrl) return null;

  return {
    characterId,
    profileUrl,
    portraitUrl: portraitUrl ?? withPortraitSize(faceUrl!, "portrait"),
    faceUrl: faceUrl ?? withPortraitSize(portraitUrl!, "face"),
    name: matchedName,
    world: world.trim(),
  };
}

async function fetchText(url: string) {
  const response = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
      Accept: "text/html,application/xhtml+xml",
    },
    // Lodestone can be slow.
    signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) throw new Error(`The Lodestone returned HTTP ${response.status}.`);
  return response.text();
}

function decodeHtml(value: string) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
}
