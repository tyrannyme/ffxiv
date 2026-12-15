/**
 * Garland Tools informal JSON API (frontend doc endpoints).
 * @see https://www.garlandtools.org/
 */

import { USER_AGENT } from "./user-agent";

const GARLAND_ORIGIN = "https://www.garlandtools.org";
/** Item document schema version path segment (v2 404s; v3 is current). */
const ITEM_DOC_VERSION = "3";

const CRAFT_JOB_NAMES: Record<number, string> = {
  8: "CRP",
  9: "BSM",
  10: "ARM",
  11: "GSM",
  12: "LTW",
  13: "WVR",
  14: "ALC",
  15: "CUL",
};

export type GarlandSearchHit = {
  id: number;
  name: string;
  type: string;
  levelItem?: number;
  levelEquip?: number;
  category?: number;
};

export type GarlandIngredient = {
  amount: number;
  id: number;
  name?: string;
};

export type GarlandCraftRecipe = {
  craftsmanshipReq?: number;
  controlReq?: number;
  id: number;
  ingredients: GarlandIngredient[];
  job?: number;
  jobName?: string;
  level?: number;
  stars?: number;
  yield?: number;
};

export type GarlandNamedRef = {
  id: number;
  name?: string;
  extra?: Record<string, unknown>;
};

export type GarlandTradeListing = {
  cost: Array<{ amount: number; id: number; name?: string }>;
  receive: Array<{ amount: number; id: number; name?: string }>;
};

export type GarlandTradeShop = {
  listings: GarlandTradeListing[];
  npcs: GarlandNamedRef[];
  shop: string;
};

export type GarlandItemSources = {
  craft?: GarlandCraftRecipe[];
  drops?: GarlandNamedRef[];
  garlandUrl: string;
  id: number;
  instances?: GarlandNamedRef[];
  name: string;
  nodes?: GarlandNamedRef[];
  patch?: string | number;
  quests?: GarlandNamedRef[];
  tradeShops?: GarlandTradeShop[];
  tradeable?: boolean;
  unique?: boolean;
  unlistable?: boolean;
  vendors?: GarlandNamedRef[];
  description?: string;
  ilvl?: number;
  category?: number;
  /** Other source-ish keys present but lightly summarized */
  otherSources?: string[];
};

type PartialEntry = {
  id?: string | number;
  obj?: {
    c?: unknown;
    i?: number;
    l?: number;
    n?: string;
    s?: unknown;
    t?: unknown;
    z?: unknown;
    min_lvl?: number;
    max_lvl?: number;
    min_ilvl?: number;
    max_ilvl?: number;
  };
  type?: string;
};

function asNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const n = Number(value);
    if (Number.isFinite(n)) return n;
  }
  return undefined;
}

function partialKey(type: string, id: number | string) {
  return `${type}:${id}`;
}

function buildPartialIndex(partials: PartialEntry[] | undefined) {
  const map = new Map<string, PartialEntry["obj"] & { name?: string }>();
  for (const partial of partials ?? []) {
    const type = partial.type ?? "unknown";
    const id = partial.id ?? partial.obj?.i;
    if (id === undefined) continue;
    map.set(partialKey(type, id), {
      ...partial.obj,
      name: partial.obj?.n,
    });
  }
  return map;
}

function nameFrom(
  index: ReturnType<typeof buildPartialIndex>,
  type: string,
  id: number,
): string | undefined {
  return index.get(partialKey(type, id))?.name;
}

function namedRefs(
  ids: unknown,
  type: string,
  index: ReturnType<typeof buildPartialIndex>,
  limit: number,
): GarlandNamedRef[] | undefined {
  if (!Array.isArray(ids) || ids.length === 0) return undefined;
  const refs: GarlandNamedRef[] = [];
  for (const raw of ids.slice(0, limit)) {
    const id = asNumber(raw);
    if (id === undefined) continue;
    const entry = index.get(partialKey(type, id));
    const name = entry?.name;
    const extra: Record<string, unknown> = {};
    if (type === "instance" && entry) {
      if (entry.t !== undefined) extra.contentType = entry.t;
      if (entry.min_lvl !== undefined) extra.minLevel = entry.min_lvl;
      if (entry.max_lvl !== undefined) extra.maxLevel = entry.max_lvl;
      if (entry.min_ilvl !== undefined) extra.minItemLevel = entry.min_ilvl;
      if (entry.max_ilvl !== undefined) extra.maxItemLevel = entry.max_ilvl;
    }
    if (type === "npc" && entry) {
      if (Array.isArray(entry.c)) extra.coords = entry.c;
      if (entry.l !== undefined) extra.locationId = entry.l;
      if (entry.t !== undefined) extra.title = entry.t;
    }
    if (type === "node" && entry) {
      if (entry.l !== undefined) extra.level = entry.l;
      if (entry.z !== undefined) extra.zoneId = entry.z;
      if (entry.t !== undefined) extra.nodeType = entry.t;
    }
    refs.push({
      id,
      ...(name === undefined ? {} : { name }),
      ...(Object.keys(extra).length > 0 ? { extra } : {}),
    });
  }
  return refs.length > 0 ? refs : undefined;
}

function parseTradeListings(
  shops: unknown,
  index: ReturnType<typeof buildPartialIndex>,
  listingLimit: number,
): GarlandTradeShop[] | undefined {
  if (!Array.isArray(shops) || shops.length === 0) return undefined;
  const out: GarlandTradeShop[] = [];

  for (const shop of shops.slice(0, 12)) {
    if (typeof shop !== "object" || shop === null) continue;
    const record = shop as Record<string, unknown>;
    const shopName = typeof record.shop === "string" ? record.shop : "Shop";
    const npcIds = Array.isArray(record.npcs) ? record.npcs : [];
    const npcs =
      namedRefs(npcIds, "npc", index, 8) ??
      npcIds
        .map((id) => asNumber(id))
        .filter((id): id is number => id !== undefined)
        .map((id) => ({ id }));

    const listingsRaw = Array.isArray(record.listings) ? record.listings : [];
    const listings: GarlandTradeListing[] = [];
    for (const listing of listingsRaw.slice(0, listingLimit)) {
      if (typeof listing !== "object" || listing === null) continue;
      const row = listing as Record<string, unknown>;
      const receive = parseIdAmountList(row.item, index, "item");
      const cost = parseIdAmountList(row.currency, index, "item");
      if (receive.length === 0 && cost.length === 0) continue;
      listings.push({ receive, cost });
    }

    out.push({ shop: shopName, npcs, listings });
  }

  return out.length > 0 ? out : undefined;
}

function parseIdAmountList(
  value: unknown,
  index: ReturnType<typeof buildPartialIndex>,
  type: string,
): Array<{ amount: number; id: number; name?: string }> {
  if (!Array.isArray(value)) return [];
  const out: Array<{ amount: number; id: number; name?: string }> = [];
  for (const entry of value) {
    if (typeof entry !== "object" || entry === null) continue;
    const row = entry as Record<string, unknown>;
    const id = asNumber(row.id);
    const amount = asNumber(row.amount) ?? 1;
    if (id === undefined) continue;
    const name = nameFrom(index, type, id);
    out.push({ id, amount, ...(name === undefined ? {} : { name }) });
  }
  return out;
}

function parseCraft(
  craft: unknown,
  index: ReturnType<typeof buildPartialIndex>,
): GarlandCraftRecipe[] | undefined {
  if (!Array.isArray(craft) || craft.length === 0) return undefined;
  return craft.slice(0, 5).flatMap((recipe) => {
    if (typeof recipe !== "object" || recipe === null) return [];
    const row = recipe as Record<string, unknown>;
    const job = asNumber(row.job);
    const ingredientsRaw = Array.isArray(row.ingredients) ? row.ingredients : [];
    const ingredients: GarlandIngredient[] = [];
    for (const ingredient of ingredientsRaw) {
      if (typeof ingredient !== "object" || ingredient === null) continue;
      const ing = ingredient as Record<string, unknown>;
      const id = asNumber(ing.id);
      const amount = asNumber(ing.amount) ?? 1;
      if (id === undefined) continue;
      const name = nameFrom(index, "item", id);
      ingredients.push({ id, amount, ...(name === undefined ? {} : { name }) });
    }
    return {
      id: asNumber(row.id) ?? 0,
      ...(job === undefined
        ? {}
        : { job, ...(CRAFT_JOB_NAMES[job] ? { jobName: CRAFT_JOB_NAMES[job] } : {}) }),
      ...(asNumber(row.lvl) === undefined ? {} : { level: asNumber(row.lvl) }),
      ...(asNumber(row.stars) === undefined ? {} : { stars: asNumber(row.stars) }),
      ...(asNumber(row.yield) === undefined ? {} : { yield: asNumber(row.yield) }),
      ...(asNumber(row.craftsmanshipReq) === undefined
        ? {}
        : { craftsmanshipReq: asNumber(row.craftsmanshipReq) }),
      ...(asNumber(row.controlReq) === undefined ? {} : { controlReq: asNumber(row.controlReq) }),
      ingredients,
    };
  });
}

async function garlandFetch(path: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(`${GARLAND_ORIGIN}${path}`, {
    headers: {
      Accept: "application/json",
      "User-Agent": USER_AGENT,
    },
    signal,
  });
  if (!response.ok) {
    throw new Error(`Garland Tools returned HTTP ${response.status} for ${path}.`);
  }
  return response.json();
}

export async function searchGarland(
  query: string,
  signal: AbortSignal,
  lang = "en",
): Promise<GarlandSearchHit[]> {
  const path = `/api/search.php?text=${encodeURIComponent(query)}&lang=${encodeURIComponent(lang)}`;
  const payload = (await garlandFetch(path, signal)) as unknown[];
  if (!Array.isArray(payload)) return [];

  const hits: GarlandSearchHit[] = [];
  for (const entry of payload) {
    if (typeof entry !== "object" || entry === null) continue;
    const row = entry as { id?: string; type?: string; obj?: Record<string, unknown> };
    const id = asNumber(row.id ?? row.obj?.i);
    const name = typeof row.obj?.n === "string" ? row.obj.n : undefined;
    if (id === undefined || name === undefined) continue;
    hits.push({
      id,
      name,
      type: typeof row.type === "string" ? row.type : "unknown",
      ...(asNumber(row.obj?.l) === undefined ? {} : { levelItem: asNumber(row.obj?.l) }),
      ...(asNumber(row.obj?.e) === undefined ? {} : { levelEquip: asNumber(row.obj?.e) }),
      ...(asNumber(row.obj?.t) === undefined ? {} : { category: asNumber(row.obj?.t) }),
    });
  }
  return hits;
}

export async function getGarlandItem(
  itemId: number,
  signal: AbortSignal,
  options: { lang?: string; listingLimit?: number; listLimit?: number } = {},
): Promise<GarlandItemSources | null> {
  const lang = options.lang ?? "en";
  const listingLimit = options.listingLimit ?? 6;
  const listLimit = options.listLimit ?? 12;
  const path = `/db/doc/item/${lang}/${ITEM_DOC_VERSION}/${itemId}.json`;

  let payload: {
    item?: Record<string, unknown>;
    partials?: PartialEntry[];
  };
  try {
    payload = (await garlandFetch(path, signal)) as typeof payload;
  } catch (error) {
    if (error instanceof Error && /HTTP 404/.test(error.message)) return null;
    throw error;
  }

  const item = payload.item;
  if (item === undefined) return null;

  const index = buildPartialIndex(payload.partials);
  const id = asNumber(item.id) ?? itemId;
  const name = typeof item.name === "string" ? item.name : `Item ${id}`;

  const otherKeys = [
    "treasure",
    "ventures",
    "seeds",
    "fishingSpots",
    "leves",
    "voyages",
    "reducedFrom",
    "desynthedFrom",
    "masterpiece",
    "supply",
    "fates",
    "achievements",
    "relic",
    "upgrades",
    "loot",
  ].filter((key) => item[key] !== undefined);

  const craft = parseCraft(item.craft, index);
  const tradeShops = [
    ...(parseTradeListings(item.tradeShops, index, listingLimit) ?? []),
    ...(parseTradeListings(item.tradeCurrency, index, listingLimit) ?? []),
  ];
  const vendors = namedRefs(item.vendors, "npc", index, listLimit);
  const instances = namedRefs(item.instances, "instance", index, listLimit);
  const nodes = namedRefs(item.nodes, "node", index, listLimit);
  const quests = namedRefs(item.quests, "quest", index, listLimit);
  const drops = namedRefs(item.drops, "mob", index, listLimit);

  return {
    id,
    name,
    garlandUrl: `${GARLAND_ORIGIN}/db/#item/${id}`,
    ...(typeof item.description === "string" ? { description: item.description } : {}),
    ...(asNumber(item.ilvl) === undefined ? {} : { ilvl: asNumber(item.ilvl) }),
    ...(asNumber(item.category) === undefined ? {} : { category: asNumber(item.category) }),
    ...(item.patch !== undefined ? { patch: item.patch as string | number } : {}),
    ...(item.tradeable === 1 || item.tradeable === true ? { tradeable: true } : {}),
    ...(item.tradeable === 0 || item.tradeable === false ? { tradeable: false } : {}),
    ...(item.unique === 1 || item.unique === true ? { unique: true } : {}),
    ...(item.unlistable === 1 || item.unlistable === true ? { unlistable: true } : {}),
    ...(craft === undefined ? {} : { craft }),
    ...(tradeShops.length > 0 ? { tradeShops } : {}),
    ...(vendors === undefined ? {} : { vendors }),
    ...(instances === undefined ? {} : { instances }),
    ...(nodes === undefined ? {} : { nodes }),
    ...(quests === undefined ? {} : { quests }),
    ...(drops === undefined ? {} : { drops }),
    ...(otherKeys.length > 0 ? { otherSources: otherKeys } : {}),
  };
}
