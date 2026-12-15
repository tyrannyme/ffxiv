"use client";

import { useEffect, useMemo, useState } from "react";

import type { RaidModeStatusResponse } from "@/app/api/raid-mode/status/route";
import { guideSections } from "@/lib/raid-mode/authoring";
import type {
  DutyId,
  EncounterGuide,
  EncounterWatchTrigger,
  GuideSection,
} from "@/lib/raid-mode/types";

const STORAGE_PREFIX = "agent-xiv:raid-tracking:v1";
const memoryRuns = new Map<string, StoredRunState>();

type StoredRunState = {
  runId: string;
  initialized: boolean;
  highestEncounterIndex: number;
  seenEncounterIds: string[];
  currentEncounterId: string | null;
  seenPhaseIds: string[];
  currentPhaseId: string | null;
  completed: boolean;
};

export type RaidEncounterTrackingState = {
  active: boolean;
  autoFollow: boolean;
  runId: string | null;
  stage: "idle" | "prep" | "encounter" | "complete";
  currentEncounterId: string | null;
  currentPhaseId: string | null;
  seenEncounterIds: readonly string[];
  seenPhaseIds: readonly string[];
};

type AutoNavigation = { view: "prep" } | { view: "fight"; encounterId: string };

export function useRaidEncounterTracking({
  dutyId,
  guide,
  onAutoNavigate,
  status,
}: {
  dutyId: DutyId;
  guide?: EncounterGuide;
  onAutoNavigate: (navigation: AutoNavigation) => void;
  status?: RaidModeStatusResponse;
}) {
  const [tracking, setTracking] = useState<RaidEncounterTrackingState>(IDLE_TRACKING);
  const encounters = useMemo(() => (guide ? guideSections(guide, "boss") : []), [guide]);

  useEffect(() => {
    const liveDuty = status?.liveDuty;
    const characterKey = status?.characterKey;
    if (
      status?.status !== "in_game" ||
      !guide ||
      !liveDuty ||
      liveDuty.cfcId !== Number(dutyId.slice(4)) ||
      !characterKey
    ) {
      setTracking(IDLE_TRACKING);
      return;
    }

    const storageKey = `${STORAGE_PREFIX}:${characterKey}:${liveDuty.runId}`;
    const stored = readStoredRun(storageKey, liveDuty.runId);
    if (liveDuty.completed) {
      const complete = { ...stored, completed: true };
      writeStoredRun(storageKey, complete);
      setTracking(toPublicState(complete));
      return;
    }

    if (!stored.initialized) {
      const initialized = { ...stored, initialized: true };
      writeStoredRun(storageKey, initialized);
      setTracking(toPublicState(initialized));
      onAutoNavigate({ view: "prep" });
      return;
    }

    const target = status.target;
    const matchedIndex = target
      ? encounters.findIndex(
          (encounter, index) =>
            index > stored.highestEncounterIndex && matchesEncounter(encounter, target),
        )
      : -1;

    let next = stored;
    if (matchedIndex >= 0) {
      const encounter = encounters[matchedIndex];
      next = {
        ...stored,
        highestEncounterIndex: matchedIndex,
        seenEncounterIds: appendUnique(stored.seenEncounterIds, encounter.id),
        currentEncounterId: encounter.id,
      };
      writeStoredRun(storageKey, next);
      onAutoNavigate({ view: "fight", encounterId: encounter.id });
    }

    const currentEncounter = encounters.find(
      (encounter) => encounter.id === next.currentEncounterId,
    );
    const phase =
      target && currentEncounter
        ? currentEncounter.watch?.phases?.find(
            (candidate) =>
              !next.seenPhaseIds.includes(candidate.id) &&
              candidate.enterWhen.some((trigger) => matchesTrigger(trigger, target)),
          )
        : undefined;
    if (phase) {
      next = {
        ...next,
        seenPhaseIds: appendUnique(next.seenPhaseIds, phase.id),
        currentPhaseId: phase.id,
      };
      writeStoredRun(storageKey, next);
    }

    setTracking(toPublicState(next));
  }, [dutyId, encounters, guide, onAutoNavigate, status]);

  return tracking;
}

const IDLE_TRACKING: RaidEncounterTrackingState = {
  active: false,
  autoFollow: false,
  runId: null,
  stage: "idle",
  currentEncounterId: null,
  currentPhaseId: null,
  seenEncounterIds: [],
  seenPhaseIds: [],
};

function emptyStoredRun(runId: string): StoredRunState {
  return {
    runId,
    initialized: false,
    highestEncounterIndex: -1,
    seenEncounterIds: [],
    currentEncounterId: null,
    seenPhaseIds: [],
    currentPhaseId: null,
    completed: false,
  };
}

function readStoredRun(key: string, runId: string): StoredRunState {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return memoryRuns.get(key) ?? emptyStoredRun(runId);
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Reflect.get(value, "runId") !== runId)
      return emptyStoredRun(runId);
    return {
      runId,
      initialized: Reflect.get(value, "initialized") === true,
      highestEncounterIndex: numberValue(value, "highestEncounterIndex", -1),
      seenEncounterIds: stringArray(value, "seenEncounterIds"),
      currentEncounterId: nullableString(value, "currentEncounterId"),
      seenPhaseIds: stringArray(value, "seenPhaseIds"),
      currentPhaseId: nullableString(value, "currentPhaseId"),
      completed: Reflect.get(value, "completed") === true,
    };
  } catch {
    return memoryRuns.get(key) ?? emptyStoredRun(runId);
  }
}

function writeStoredRun(key: string, state: StoredRunState) {
  memoryRuns.set(key, state);
  try {
    window.sessionStorage.setItem(key, JSON.stringify(state));
  } catch {
    // The module-local map preserves one-shot behavior when session storage is unavailable.
  }
}

function toPublicState(state: StoredRunState): RaidEncounterTrackingState {
  return {
    active: true,
    autoFollow: !state.completed,
    runId: state.runId,
    stage: state.completed ? "complete" : state.currentEncounterId ? "encounter" : "prep",
    currentEncounterId: state.currentEncounterId,
    currentPhaseId: state.currentPhaseId,
    seenEncounterIds: state.seenEncounterIds,
    seenPhaseIds: state.seenPhaseIds,
  };
}

function matchesEncounter(
  encounter: GuideSection,
  target: NonNullable<RaidModeStatusResponse["target"]>,
) {
  const triggers = encounter.watch?.enterWhen ?? [
    {
      type: "target" as const,
      names: [encounter.name],
      nameIds: encounter.bossNameId ? [encounter.bossNameId] : undefined,
    },
  ];
  return triggers.some((trigger) => matchesTrigger(trigger, target));
}

function matchesTrigger(
  trigger: EncounterWatchTrigger,
  target: NonNullable<RaidModeStatusResponse["target"]>,
) {
  if (trigger.type === "cast") {
    return target.castActionId !== null && trigger.actionIds.includes(target.castActionId);
  }

  if (target.nameId !== null && trigger.nameIds?.includes(target.nameId)) return true;
  const targetName = normalizeName(target.name);
  return Boolean(trigger.names?.some((name) => normalizeName(name) === targetName));
}

function normalizeName(value: string) {
  return value.normalize("NFKC").trim().replace(/\s+/g, " ").toLocaleLowerCase("en");
}

function appendUnique(values: string[], value: string) {
  return values.includes(value) ? values : [...values, value];
}

function stringArray(value: object, key: string) {
  const candidate = Reflect.get(value, key);
  return Array.isArray(candidate)
    ? candidate.filter((item): item is string => typeof item === "string")
    : [];
}

function nullableString(value: object, key: string) {
  const candidate = Reflect.get(value, key);
  return typeof candidate === "string" ? candidate : null;
}

function numberValue(value: object, key: string, fallback: number) {
  const candidate = Reflect.get(value, key);
  return typeof candidate === "number" && Number.isFinite(candidate) ? candidate : fallback;
}
