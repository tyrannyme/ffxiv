import { bridgeGet, type BridgeResult } from "@/lib/agent-bridge";
import { DUTY_CATALOG } from "@/lib/raid-mode/catalog";

export const dynamic = "force-dynamic";

export type RaidModeStatusResponse = {
  status: "offline" | "no_character" | "in_game";
  checkedAt: string;
  sources: {
    player: boolean;
    duty: boolean;
    target: boolean;
  };
  characterKey: string | null;
  job: string | null;
  level: number | null;
  liveDuty: {
    cfcId: number;
    name: string | null;
    started: boolean;
    runId: string;
    enteredAt: string | null;
    completed: boolean;
    timeRemainingSeconds: number | null;
    observedAt: string;
    objectives: DutyObjective[];
  } | null;
  target: {
    entityId: number | null;
    name: string;
    nameId: number | null;
    baseId: number | null;
    kind: string | null;
    castActionId: number | null;
  } | null;
  unlockedCfcIds: number[];
  completedCfcIds: number[];
};

export type DutyObjective = {
  text: string;
  current: number | null;
  required: number | null;
  completed: boolean;
};

const STATUS_COALESCE_MS = 750;
let statusCache: { expiresAt: number; body: RaidModeStatusResponse } | undefined;
let statusInFlight: Promise<RaidModeStatusResponse> | undefined;

export async function GET() {
  const body = await coalescedStatus();
  return Response.json(body, { headers: { "Cache-Control": "no-store" } });
}

function coalescedStatus() {
  const now = Date.now();
  if (statusCache && statusCache.expiresAt > now) return Promise.resolve(statusCache.body);
  if (statusInFlight) return statusInFlight;

  statusInFlight = readStatus()
    .then((body) => {
      statusCache = { expiresAt: Date.now() + STATUS_COALESCE_MS, body };
      return body;
    })
    .finally(() => {
      statusInFlight = undefined;
    });
  return statusInFlight;
}

async function readStatus(): Promise<RaidModeStatusResponse> {
  const snapshotResult = await bridgeGet("/v1/raid-mode", undefined, 4_000);
  const snapshotFacts = snapshotResult.ok ? (snapshotResult.data.facts ?? {}) : {};
  const playerFacts = recordFact(snapshotFacts, "player");
  const dutyFacts = recordFact(snapshotFacts, "duty");
  const targetFacts = recordFact(snapshotFacts, "targets");
  const playerLoaded = snapshotResult.ok && Boolean(stringFact(playerFacts, "name"));
  const allOffline = isOfflineResult(snapshotResult);
  const status = allOffline ? "offline" : playerLoaded ? "in_game" : "no_character";
  const characterKey = stringFact(playerFacts, "contentId") || null;
  const unlockResult = characterKey ? await cachedDutyUnlocks(characterKey) : null;

  const liveCfcId = numberFact(dutyFacts, "contentFinderConditionId");
  const unlockedCfcIds = unlockResult ? dutyIdsWith(unlockResult, "unlocked") : [];
  const completedCfcIds = unlockResult ? dutyIdsWith(unlockResult, "completed") : [];
  if (liveCfcId && !unlockedCfcIds.includes(liveCfcId)) unlockedCfcIds.push(liveCfcId);

  const knownIds = new Set<number>(DUTY_CATALOG.map((duty) => duty.cfcId));
  const checkedAt = new Date().toISOString();
  return {
    status,
    checkedAt,
    sources: {
      player: snapshotResult.ok,
      duty: snapshotResult.ok,
      target: snapshotResult.ok,
    },
    characterKey,
    job: stringFact(playerFacts, "job") || null,
    level: numberFact(playerFacts, "level"),
    liveDuty:
      snapshotResult.ok && Boolean(dutyFacts.inDuty) && liveCfcId
        ? {
            cfcId: liveCfcId,
            name: stringFact(dutyFacts, "name") || null,
            started: Boolean(dutyFacts.started),
            runId: stringFact(dutyFacts, "runId") || `cfc:${liveCfcId}:unknown`,
            enteredAt: stringFact(dutyFacts, "enteredAt") || null,
            completed: Boolean(dutyFacts.completed),
            timeRemainingSeconds: numberFact(dutyFacts, "timeRemainingSeconds"),
            observedAt: checkedAt,
            objectives: dutyObjectives(dutyFacts),
          }
        : null,
    target: targetFromFacts(targetFacts),
    unlockedCfcIds: unlockedCfcIds.filter((id) => knownIds.has(id)),
    completedCfcIds: completedCfcIds.filter((id) => knownIds.has(id)),
  };
}

const UNLOCK_CACHE_MS = 30_000;
/** A failed lookup is retried soon, but not on every status poll. */
const UNLOCK_RETRY_MS = 5_000;
let unlockCache: { characterKey: string; expiresAt: number; result: BridgeResult } | undefined;

async function cachedDutyUnlocks(characterKey: string) {
  if (unlockCache?.characterKey === characterKey && unlockCache.expiresAt > Date.now()) {
    return unlockCache.result;
  }

  const result = await bridgeGet(
    "/v1/duty-unlocks",
    { ids: DUTY_CATALOG.map((duty) => duty.cfcId).join(",") },
    6_000,
  );
  unlockCache = {
    characterKey,
    expiresAt: Date.now() + (result.ok ? UNLOCK_CACHE_MS : UNLOCK_RETRY_MS),
    result,
  };
  return result;
}

function targetFromFacts(facts: Record<string, unknown>): RaidModeStatusResponse["target"] {
  const hard = facts.hard;
  if (!hard || typeof hard !== "object") return null;
  const name = objectStringFact(hard, "name");
  if (!name) return null;
  return {
    entityId: objectNumberFact(hard, "entityId"),
    name,
    nameId: objectNumberFact(hard, "nameId"),
    baseId: objectNumberFact(hard, "baseId"),
    kind: objectStringFact(hard, "kind") || null,
    castActionId: objectNumberFact(hard, "castActionId"),
  };
}

function isOfflineResult(result: BridgeResult) {
  return (
    !result.ok &&
    (result.code === "bridge_offline" ||
      result.code === "timeout" ||
      result.code === "invalid_response")
  );
}

function dutyIdsWith(result: BridgeResult, flag: "unlocked" | "completed"): number[] {
  if (!result.ok) return [];
  const items = result.data.facts?.duties;
  if (!Array.isArray(items)) return [];

  const ids: number[] = [];
  for (const item of items) {
    if (typeof item !== "object" || item === null) continue;
    const id = objectNumberFact(item, "contentFinderConditionId");
    if (id && Reflect.get(item, flag) === true) ids.push(id);
  }
  return ids;
}

function dutyObjectives(facts: Record<string, unknown>): DutyObjective[] {
  const items = facts.objectives;
  if (!Array.isArray(items)) return [];

  const objectives: DutyObjective[] = [];
  for (const item of items) {
    if (typeof item !== "object" || item === null) continue;
    const text = objectStringFact(item, "text");
    if (!text) continue;
    objectives.push({
      text,
      current: objectNumberFact(item, "current"),
      required: objectNumberFact(item, "required"),
      completed: Reflect.get(item, "completed") === true,
    });
  }
  return objectives;
}

function objectNumberFact(facts: object, key: string): number | null {
  const value = Reflect.get(facts, key);
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function objectStringFact(facts: object, key: string): string {
  const value = Reflect.get(facts, key);
  return typeof value === "string" ? value : "";
}

function stringFact(facts: Record<string, unknown>, key: string): string {
  const value = facts[key];
  return typeof value === "string" ? value : "";
}

function numberFact(facts: Record<string, unknown>, key: string): number | null {
  const value = facts[key];
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function recordFact(facts: Record<string, unknown>, key: string): Record<string, unknown> {
  const value = facts[key];
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
}
