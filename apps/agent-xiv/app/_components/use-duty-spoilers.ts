"use client";

import { useCallback, useEffect, useState } from "react";

const CACHE_PREFIX = "agent-xiv:raid-mode:duties:v2:";
const LAST_CHARACTER_KEY = "agent-xiv:raid-mode:last-character";

type CharacterDutyCache = {
  completedCfcIds: number[];
  revealedCfcIds: number[];
  updatedAt: string;
};

export function useDutySpoilers({
  characterKey,
  liveCompletedCfcIds,
}: Readonly<{
  characterKey: string | null | undefined;
  liveCompletedCfcIds: readonly number[] | undefined;
}>) {
  const [cache, setCache] = useState<CharacterDutyCache>(EMPTY_CACHE);

  useEffect(() => {
    const key = resolveStorageKey(characterKey);
    setCache(key ? readCache(key) : EMPTY_CACHE);
  }, [characterKey]);

  useEffect(() => {
    if (!liveCompletedCfcIds) return;
    const storageKey = resolveStorageKey(characterKey);
    setCache((current) => {
      if (liveCompletedCfcIds.every((id) => current.completedCfcIds.includes(id))) return current;
      const next = {
        ...current,
        completedCfcIds: unique([...current.completedCfcIds, ...liveCompletedCfcIds]),
        updatedAt: new Date().toISOString(),
      };
      if (storageKey) writeCache(storageKey, next);
      return next;
    });
  }, [characterKey, liveCompletedCfcIds]);

  const revealDuty = useCallback(
    (cfcId: number) => {
      const storageKey = resolveStorageKey(characterKey);
      setCache((current) => {
        const next = {
          ...current,
          revealedCfcIds: unique([...current.revealedCfcIds, cfcId]),
          updatedAt: new Date().toISOString(),
        };
        if (storageKey) writeCache(storageKey, next);
        return next;
      });
    },
    [characterKey],
  );

  const isDutyVisible = useCallback(
    (cfcId: number) =>
      cache.completedCfcIds.includes(cfcId) || cache.revealedCfcIds.includes(cfcId),
    [cache.completedCfcIds, cache.revealedCfcIds],
  );

  return {
    isDutyVisible,
    revealDuty,
  };
}

const EMPTY_CACHE: CharacterDutyCache = {
  completedCfcIds: [],
  revealedCfcIds: [],
  updatedAt: "",
};

function resolveStorageKey(characterKey: string | null | undefined) {
  if (typeof window === "undefined") return null;
  if (characterKey) {
    const key = `${CACHE_PREFIX}${characterKey}`;
    try {
      window.localStorage.setItem(LAST_CHARACTER_KEY, key);
    } catch {
      return null;
    }
    return key;
  }
  try {
    return window.localStorage.getItem(LAST_CHARACTER_KEY);
  } catch {
    return null;
  }
}

function readCache(key: string): CharacterDutyCache {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) ?? "null") as unknown;
    if (!value || typeof value !== "object") return EMPTY_CACHE;
    const record = value as Partial<CharacterDutyCache>;
    return {
      completedCfcIds: numericArray(record.completedCfcIds),
      revealedCfcIds: numericArray(record.revealedCfcIds),
      updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : "",
    };
  } catch {
    return EMPTY_CACHE;
  }
}

function writeCache(key: string, value: CharacterDutyCache) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Raid Mode still works for the current session when storage is unavailable.
  }
}

function numericArray(value: unknown): number[] {
  return Array.isArray(value)
    ? value.filter((item): item is number => typeof item === "number" && Number.isFinite(item))
    : [];
}

function unique(values: readonly number[]): number[] {
  return [...new Set(values)];
}
