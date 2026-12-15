import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { USER_AGENT } from "./user-agent";

const CGW_API = "https://ffxiv.consolegameswiki.com/mediawiki/api.php";
const CGW_WIKI = "https://ffxiv.consolegameswiki.com/wiki/";
export const WIKI_PAGE_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

type WikiSearchHit = {
  title: string;
  url: string;
  snippet?: string;
};

type WikiPage = {
  title: string;
  url: string;
  text: string;
  truncated: boolean;
  pageId?: number;
};

type CachedWikiPage = Omit<WikiPage, "truncated">;

type WikiPageCacheEntry = {
  expiresAt: number;
  value: CachedWikiPage;
};

const wikiPageCache = new Map<string, WikiPageCacheEntry>();
let diskCacheLoaded = false;
let diskCacheDirty = false;

function cacheDirectory() {
  return join(process.cwd(), ".eve", "cache");
}

function cachePath() {
  return join(cacheDirectory(), "wiki-pages.json");
}

function wikiPageCacheKey(title: string) {
  return title.trim().replaceAll("_", " ").replaceAll(/\s+/g, " ");
}

function isWikiPageCacheEntry(value: unknown): value is WikiPageCacheEntry {
  if (typeof value !== "object" || value === null) return false;
  if (!("expiresAt" in value) || !("value" in value)) return false;
  const page = value.value;
  if (typeof page !== "object" || page === null) return false;
  return (
    typeof value.expiresAt === "number" &&
    "title" in page &&
    "url" in page &&
    "text" in page &&
    typeof page.title === "string" &&
    typeof page.url === "string" &&
    typeof page.text === "string" &&
    (!("pageId" in page) || page.pageId === undefined || typeof page.pageId === "number")
  );
}

function loadWikiPageCache() {
  if (diskCacheLoaded) return;
  diskCacheLoaded = true;

  try {
    const path = cachePath();
    if (!existsSync(path)) return;
    const entries: unknown = JSON.parse(readFileSync(path, "utf8"));
    if (typeof entries !== "object" || entries === null) return;
    const now = Date.now();
    for (const [key, entry] of Object.entries(entries)) {
      if (isWikiPageCacheEntry(entry) && entry.expiresAt > now) {
        wikiPageCache.set(key, entry);
      }
    }
  } catch {
    // A missing or corrupt cache is non-fatal; the next successful fetch recreates it.
  }
}

function scheduleWikiPageCacheFlush() {
  diskCacheDirty = true;
  queueMicrotask(() => {
    if (!diskCacheDirty) return;
    diskCacheDirty = false;

    try {
      mkdirSync(cacheDirectory(), { recursive: true });
      const entries: Record<string, WikiPageCacheEntry> = {};
      const now = Date.now();
      for (const [key, entry] of wikiPageCache) {
        if (entry.expiresAt > now) entries[key] = entry;
      }
      writeFileSync(cachePath(), JSON.stringify(entries), "utf8");
    } catch {
      // Keep serving the in-memory cache if persistence is unavailable.
    }
  });
}

function cacheSuccessfulWikiPage(title: string, page: CachedWikiPage) {
  wikiPageCache.set(wikiPageCacheKey(title), {
    expiresAt: Date.now() + WIKI_PAGE_CACHE_TTL_MS,
    value: page,
  });
  scheduleWikiPageCacheFlush();
}

function truncateWikiPage(page: CachedWikiPage, maxChars: number): WikiPage {
  if (page.text.length <= maxChars) return { ...page, truncated: false };
  return {
    ...page,
    text: `${page.text.slice(0, maxChars).trimEnd()}\n\n[truncated]`,
    truncated: true,
  };
}

function wikiPageUrl(title: string) {
  return `${CGW_WIKI}${encodeURIComponent(title.replaceAll(" ", "_"))}`;
}

async function wikiGet(params: Record<string, string>, signal: AbortSignal): Promise<unknown> {
  const url = new URL(CGW_API);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  url.searchParams.set("format", "json");

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      "User-Agent": USER_AGENT,
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`Console Games Wiki API returned HTTP ${response.status}.`);
  }

  return response.json();
}

/** OpenSearch → title list (CGW). */
export async function searchWiki(
  query: string,
  limit: number,
  signal: AbortSignal,
): Promise<WikiSearchHit[]> {
  const payload = (await wikiGet(
    {
      action: "opensearch",
      search: query,
      limit: String(limit),
      namespace: "0",
      redirects: "resolve",
    },
    signal,
  )) as unknown[];

  // MediaWiki opensearch: [query, titles[], descriptions[], urls[]]
  const titles = Array.isArray(payload[1]) ? (payload[1] as string[]) : [];
  const descriptions = Array.isArray(payload[2]) ? (payload[2] as string[]) : [];
  const urls = Array.isArray(payload[3]) ? (payload[3] as string[]) : [];

  return titles.map((title, index) => {
    const snippet = descriptions[index]?.trim();
    return {
      title,
      url: urls[index] ?? wikiPageUrl(title),
      ...(snippet ? { snippet } : {}),
    };
  });
}

/** HTML → readable plain text for model consumption. */
function htmlToPlainText(html: string): string {
  let text = html;
  text = text.replaceAll(/<script[\s\S]*?<\/script>/gi, "");
  text = text.replaceAll(/<style[\s\S]*?<\/style>/gi, "");
  text = text.replaceAll(/<!--[\s\S]*?-->/g, "");
  text = text.replaceAll(/<br\s*\/?>/gi, "\n");
  text = text.replaceAll(/<\/(p|div|h[1-6]|li|tr|table|section|article)>/gi, "\n");
  text = text.replaceAll(/<\/(td|th)>/gi, "\t");
  text = text.replaceAll(/<[^>]+>/g, "");
  text = text
    .replaceAll("&nbsp;", " ")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll(/&#(\d+);/g, (entity, n) => fromCodePoint(Number(n)) ?? entity)
    .replaceAll(/&#x([0-9a-f]+);/gi, (entity, h) => fromCodePoint(Number.parseInt(h, 16)) ?? entity)
    // Last, so that text such as "&amp;lt;" stays the "&lt;" that its author wrote.
    .replaceAll("&amp;", "&");
  text = text.replaceAll(/\r\n/g, "\n");
  text = text.replaceAll(/[ \t]+\n/g, "\n");
  text = text.replaceAll(/\n{3,}/g, "\n\n");
  text = text.replaceAll(/[ \t]{2,}/g, " ");
  return text.trim();
}

function fromCodePoint(value: number) {
  return value <= 0x10_ff_ff ? String.fromCodePoint(value) : undefined;
}

export async function getWikiPage(
  title: string,
  maxChars: number,
  signal: AbortSignal,
): Promise<WikiPage | { error: string; title: string }> {
  loadWikiPageCache();
  const cacheKey = wikiPageCacheKey(title);
  const cached = wikiPageCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return truncateWikiPage(cached.value, maxChars);
  }
  if (cached) wikiPageCache.delete(cacheKey);

  const payload = (await wikiGet(
    {
      action: "parse",
      page: title,
      prop: "text|displaytitle|revid",
      disableeditsection: "1",
      disabletoc: "1",
      redirects: "1",
    },
    signal,
  )) as {
    error?: { code?: string; info?: string };
    parse?: {
      title?: string;
      pageid?: number;
      text?: { "*": string };
      displaytitle?: string;
    };
  };

  if (payload.error) {
    return {
      title,
      error: payload.error.info ?? payload.error.code ?? "Unknown wiki error",
    };
  }

  const parsed = payload.parse;
  if (parsed === undefined) {
    return { title, error: "Wiki parse returned no page." };
  }

  const resolvedTitle = parsed.title ?? title;
  const html = parsed.text?.["*"] ?? "";
  const page = {
    title: resolvedTitle,
    url: wikiPageUrl(resolvedTitle),
    text: htmlToPlainText(html),
    ...(parsed.pageid === undefined ? {} : { pageId: parsed.pageid }),
  };
  cacheSuccessfulWikiPage(title, page);
  return truncateWikiPage(page, maxChars);
}
