/**
 * Etro.gg open gearset API (trailing slashes required).
 * @see https://etro.gg/api/docs/
 */

import { USER_AGENT } from "./user-agent";

const ETRO_ORIGIN = "https://etro.gg";

const JOB_ALIASES = new Map(
  Object.entries({
    warrior: "WAR",
    war: "WAR",
    marauder: "MRD",
    mrd: "MRD",
    paladin: "PLD",
    pld: "PLD",
    gladiator: "GLA",
    gla: "GLA",
    darkknight: "DRK",
    "dark knight": "DRK",
    drk: "DRK",
    gunbreaker: "GNB",
    gnb: "GNB",
    whitemage: "WHM",
    "white mage": "WHM",
    whm: "WHM",
    scholar: "SCH",
    sch: "SCH",
    astrologian: "AST",
    ast: "AST",
    sage: "SGE",
    sge: "SGE",
    monk: "MNK",
    mnk: "MNK",
    dragoon: "DRG",
    drg: "DRG",
    ninja: "NIN",
    nin: "NIN",
    samurai: "SAM",
    sam: "SAM",
    reaper: "RPR",
    rpr: "RPR",
    viper: "VPR",
    vpr: "VPR",
    bard: "BRD",
    brd: "BRD",
    machinist: "MCH",
    mch: "MCH",
    dancer: "DNC",
    dnc: "DNC",
    blackmage: "BLM",
    "black mage": "BLM",
    blm: "BLM",
    summoner: "SMN",
    smn: "SMN",
    redmage: "RDM",
    "red mage": "RDM",
    rdm: "RDM",
    pictomancer: "PCT",
    pct: "PCT",
  }),
);

const SLOT_ORDER = [
  "weapon",
  "offHand",
  "head",
  "body",
  "hands",
  "legs",
  "feet",
  "ears",
  "neck",
  "wrists",
  "fingerL",
  "fingerR",
] as const;

type EtroJob = {
  abbrev: string;
  id: number;
  name: string;
};

type EtroBisSummary = {
  averageItemLevel?: number;
  foodId?: number;
  foodName?: string;
  gcd?: number;
  id: string;
  jobAbbrev: string;
  lastUpdate?: string;
  maxItemLevel?: number;
  medicineId?: number;
  medicineName?: string;
  minItemLevel?: number;
  name: string;
  patch?: number | string;
  slots: Array<{
    id: number;
    itemLevel?: number;
    name?: string;
    slot: string;
  }>;
  totalParams?: Array<{ name: string; units?: string; value: number | string }>;
  url: string;
  weaponId?: number;
  weaponName?: string;
};

async function etroGet(path: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(`${ETRO_ORIGIN}${path}`, {
    headers: {
      Accept: "application/json",
      "User-Agent": USER_AGENT,
    },
    signal,
  });
  if (!response.ok) {
    throw new Error(`Etro returned HTTP ${response.status} for ${path}.`);
  }
  return response.json();
}

function normalizeJobAbbrev(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  if (/^\d+$/.test(trimmed)) {
    // numeric job id — resolved against jobs list by caller if needed
    return trimmed;
  }
  const key = trimmed
    .toLowerCase()
    .replaceAll(/[^a-z0-9 +]/g, "")
    .replaceAll(/\s+/g, " ");
  const alias = JOB_ALIASES.get(key) ?? JOB_ALIASES.get(key.replaceAll(" ", ""));
  if (alias) return alias;
  if (/^[a-z]{3}$/i.test(trimmed)) return trimmed.toUpperCase();
  return null;
}

async function listEtroJobs(signal: AbortSignal): Promise<EtroJob[]> {
  const payload = (await etroGet("/api/jobs/", signal)) as Array<Record<string, unknown>>;
  return payload
    .map((row) => ({
      id: Number(row.id),
      abbrev: readString(row.abbrev, ""),
      name: readString(row.name, ""),
    }))
    .filter((job) => job.abbrev.length > 0);
}

async function resolveJobAbbrev(
  job: string,
  signal: AbortSignal,
): Promise<{ abbrev: string; jobId?: number } | { error: string }> {
  const normalized = normalizeJobAbbrev(job);
  if (normalized === null) {
    return { error: `Unrecognized job "${job}". Use a code like WAR or a name like Warrior.` };
  }

  const jobs = await listEtroJobs(signal);
  if (/^\d+$/.test(normalized)) {
    const id = Number(normalized);
    const match = jobs.find((row) => row.id === id);
    if (!match) return { error: `No Etro job with id ${id}.` };
    return { abbrev: match.abbrev, jobId: match.id };
  }

  const match = jobs.find((row) => row.abbrev.toUpperCase() === normalized.toUpperCase());
  if (!match) {
    return {
      error: `Job "${job}" not found on Etro. Known combat codes include WAR, PLD, DRK, GNB, …`,
    };
  }
  return { abbrev: match.abbrev, jobId: match.id };
}

function gearsetUrl(id: string) {
  return `${ETRO_ORIGIN}/gearset/${encodeURIComponent(id)}`;
}

function extractGcd(totalParams: unknown): number | undefined {
  if (!Array.isArray(totalParams)) return undefined;
  for (const row of totalParams) {
    if (typeof row !== "object" || row === null) continue;
    const rec = row as Record<string, unknown>;
    if (rec.name === "GCD" && typeof rec.value === "number") return rec.value;
  }
  return undefined;
}

function extractAverageIlvl(totalParams: unknown): number | undefined {
  if (!Array.isArray(totalParams)) return undefined;
  for (const row of totalParams) {
    if (typeof row !== "object" || row === null) continue;
    const rec = row as Record<string, unknown>;
    if (rec.name === "Average Item Level" && typeof rec.value === "number") return rec.value;
  }
  return undefined;
}

function pickParams(totalParams: unknown) {
  if (!Array.isArray(totalParams)) return undefined;
  const keep = new Set([
    "STR",
    "DEX",
    "INT",
    "MND",
    "VIT",
    "CRT",
    "DET",
    "DH",
    "SKS",
    "SPS",
    "TEN",
    "PIE",
    "GCD",
    "HP",
    "Average Item Level",
    "Critical Hit Rate",
    "Direct Hit Rate",
  ]);
  const out: Array<{ name: string; units?: string; value: number | string }> = [];
  for (const row of totalParams) {
    if (typeof row !== "object" || row === null) continue;
    const rec = row as Record<string, unknown>;
    const name = typeof rec.name === "string" ? rec.name : undefined;
    if (name === undefined || !keep.has(name)) continue;
    if (typeof rec.value === "number" || typeof rec.value === "string") {
      out.push({
        name,
        value: rec.value,
        ...(typeof rec.units === "string" ? { units: rec.units } : {}),
      });
    }
  }
  return out.length > 0 ? out : undefined;
}

const equipmentCache = new Map<number, { itemLevel?: number; name: string }>();
const foodCache = new Map<number, string>();
const medicineCache = new Map<number, string>();

async function getEquipmentMeta(
  id: number,
  signal: AbortSignal,
): Promise<{ itemLevel?: number; name: string } | undefined> {
  if (equipmentCache.has(id)) return equipmentCache.get(id);
  try {
    const payload = (await etroGet(`/api/equipment/${id}/`, signal)) as Record<string, unknown>;
    const meta = {
      name: readString(payload.name, `Item ${id}`),
      ...(typeof payload.itemLevel === "number" ? { itemLevel: payload.itemLevel } : {}),
    };
    equipmentCache.set(id, meta);
    return meta;
  } catch {
    return undefined;
  }
}

async function getFoodName(id: number, signal: AbortSignal): Promise<string | undefined> {
  if (foodCache.has(id)) return foodCache.get(id);
  try {
    const payload = (await etroGet(`/api/food/${id}/`, signal)) as Record<string, unknown>;
    const name = readString(payload.name, `Food ${id}`);
    foodCache.set(id, name);
    return name;
  } catch {
    return undefined;
  }
}

async function getMedicineName(id: number, signal: AbortSignal): Promise<string | undefined> {
  if (medicineCache.has(id)) return medicineCache.get(id);
  try {
    const payload = (await etroGet(`/api/medicine/${id}/`, signal)) as Record<string, unknown>;
    const name = readString(payload.name, `Medicine ${id}`);
    medicineCache.set(id, name);
    return name;
  } catch {
    return undefined;
  }
}

async function fetchEtroBisList(signal: AbortSignal): Promise<Array<Record<string, unknown>>> {
  const payload = await etroGet("/api/gearsets/bis/", signal);
  if (!Array.isArray(payload)) {
    throw new Error("Etro /api/gearsets/bis/ did not return an array.");
  }
  return payload as Array<Record<string, unknown>>;
}

async function fetchEtroGearset(id: string, signal: AbortSignal): Promise<Record<string, unknown>> {
  return (await etroGet(`/api/gearsets/${encodeURIComponent(id)}/`, signal)) as Record<
    string,
    unknown
  >;
}

async function expandGearset(
  raw: Record<string, unknown>,
  signal: AbortSignal,
  resolveNames: boolean,
): Promise<EtroBisSummary> {
  const id = readString(raw.id);
  const slots: EtroBisSummary["slots"] = [];

  for (const slot of SLOT_ORDER) {
    const value = raw[slot];
    if (typeof value !== "number" || value <= 0) continue;
    let name: string | undefined;
    let itemLevel: number | undefined;
    if (resolveNames) {
      const meta = await getEquipmentMeta(value, signal);
      name = meta?.name;
      itemLevel = meta?.itemLevel;
    }
    slots.push({
      slot,
      id: value,
      ...(name === undefined ? {} : { name }),
      ...(itemLevel === undefined ? {} : { itemLevel }),
    });
  }

  const weaponId = typeof raw.weapon === "number" ? raw.weapon : undefined;
  const foodId = typeof raw.food === "number" ? raw.food : undefined;
  const medicineId = typeof raw.medicine === "number" ? raw.medicine : undefined;

  let weaponName: string | undefined;
  let foodName: string | undefined;
  let medicineName: string | undefined;
  if (resolveNames) {
    if (weaponId !== undefined) weaponName = (await getEquipmentMeta(weaponId, signal))?.name;
    if (foodId !== undefined) foodName = await getFoodName(foodId, signal);
    if (medicineId !== undefined) medicineName = await getMedicineName(medicineId, signal);
  }

  return {
    id,
    name: readString(raw.name, "BiS"),
    jobAbbrev: readString(raw.jobAbbrev, ""),
    url: gearsetUrl(id),
    ...(raw.patch !== undefined ? { patch: raw.patch as number | string } : {}),
    ...(typeof raw.minItemLevel === "number" ? { minItemLevel: raw.minItemLevel } : {}),
    ...(typeof raw.maxItemLevel === "number" ? { maxItemLevel: raw.maxItemLevel } : {}),
    ...(typeof raw.lastUpdate === "string" ? { lastUpdate: raw.lastUpdate } : {}),
    ...(weaponId === undefined ? {} : { weaponId }),
    ...(weaponName === undefined ? {} : { weaponName }),
    ...(foodId === undefined ? {} : { foodId }),
    ...(foodName === undefined ? {} : { foodName }),
    ...(medicineId === undefined ? {} : { medicineId }),
    ...(medicineName === undefined ? {} : { medicineName }),
    ...(extractGcd(raw.totalParams) === undefined ? {} : { gcd: extractGcd(raw.totalParams) }),
    ...(extractAverageIlvl(raw.totalParams) === undefined
      ? {}
      : { averageItemLevel: extractAverageIlvl(raw.totalParams) }),
    slots,
    ...(pickParams(raw.totalParams) === undefined
      ? {}
      : { totalParams: pickParams(raw.totalParams) }),
  };
}

export async function getEtroBisForJob(options: {
  expandLimit?: number;
  job: string;
  nameFilter?: string;
  resolveNames?: boolean;
  signal: AbortSignal;
}): Promise<{
  abbrev: string;
  gearsets: EtroBisSummary[];
  matchedByName: boolean;
  note?: string;
}> {
  const { signal, job, nameFilter, resolveNames = true, expandLimit = 3 } = options;
  const resolved = await resolveJobAbbrev(job, signal);
  if ("error" in resolved) {
    throw new Error(resolved.error);
  }

  const all = await fetchEtroBisList(signal);
  let forJob = all.filter(
    (row) => readString(row.jobAbbrev, "").toUpperCase() === resolved.abbrev.toUpperCase(),
  );

  let matchedByName = false;
  if (nameFilter && nameFilter.trim()) {
    const needle = nameFilter.trim().toLowerCase();
    const filtered = forJob.filter((row) =>
      readString(row.name, "").toLowerCase().includes(needle),
    );
    if (filtered.length > 0) {
      forJob = filtered;
      matchedByName = true;
    }
  }

  // Prefer higher max ilvl / newer updates when multiple GCD variants exist
  forJob.sort((a, b) => {
    const ilvl = Number(b.maxItemLevel ?? 0) - Number(a.maxItemLevel ?? 0);
    if (ilvl !== 0) return ilvl;
    return readString(b.lastUpdate, "").localeCompare(readString(a.lastUpdate, ""));
  });

  const selected = forJob.slice(0, expandLimit);
  const gearsets: EtroBisSummary[] = [];
  for (const row of selected) {
    // List payload already includes slots; expand names without re-fetch when possible
    const detail =
      resolveNames && row.id
        ? await fetchEtroGearset(readString(row.id), signal).catch(() => row)
        : row;
    gearsets.push(await expandGearset(detail, signal, resolveNames));
  }

  let note: string | undefined;
  if (nameFilter && !matchedByName && forJob.length > 0) {
    const looksLikeDuty =
      /^(fru|tea|top|dsr|ucob|uwu|m\d+s?|p\d+s?|e\d+s?|savage|ultimate|arcadion|cruiser|heavyweight)$/i.test(
        nameFilter.trim(),
      );
    note = looksLikeDuty
      ? `Etro official BiS has no set named "${nameFilter}". Returned sets are current endgame BiS for ${resolved.abbrev} (latest Arcadion/savage tier on Etro), not BiS labeled for that duty. Do not describe them as "${nameFilter} BiS". For FRU/ultimate weapons use catalog/Garland/wiki (e.g. Ultimate Edenmorn + Oracle Totem).`
      : `No official Etro BiS set name matched "${nameFilter}". Returning current endgame BiS for ${resolved.abbrev} (GCD/build names like 2.45 / 2.5).`;
  } else if (forJob.length === 0) {
    note = `No official Etro BiS gearsets found for ${resolved.abbrev}.`;
  } else {
    note = `These are Etro's current official endgame BiS builds for ${resolved.abbrev} (latest raid tier on the site), not duty-specific BiS.`;
  }

  return {
    abbrev: resolved.abbrev,
    gearsets,
    matchedByName,
    ...(note === undefined ? {} : { note }),
  };
}

function readString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}
