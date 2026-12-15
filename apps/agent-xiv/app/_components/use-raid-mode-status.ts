"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { RaidModeStatusResponse } from "@/app/api/raid-mode/status/route";

const ACTIVE_POLL_MS = 1_250;
const BACKGROUND_POLL_MS = 15_000;
const TRANSIENT_STATUS_GRACE_MS = 30_000;

export function useRaidModeStatus() {
  const [data, setData] = useState<RaidModeStatusResponse>();
  const lastInGameRef = useRef<
    { at: number; dutyAt: number; data: RaidModeStatusResponse } | undefined
  >(undefined);

  const refresh = useCallback(async (signal: AbortSignal) => {
    try {
      const response = await fetch("/api/raid-mode/status", {
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal,
      });
      if (!response.ok) throw new Error("Raid Mode status request failed.");
      const result: unknown = await response.json();
      if (signal.aborted) return;
      if (!isRaidModeStatusResponse(result))
        throw new Error("Raid Mode status response is invalid.");
      if (result.status === "in_game") {
        const now = Date.now();
        const last = lastInGameRef.current;
        const sameCharacter = Boolean(
          last && last.data.characterKey && last.data.characterKey === result.characterKey,
        );
        const retainDuty = Boolean(
          sameCharacter &&
          !result.sources.duty &&
          last?.data.liveDuty &&
          now - last.dutyAt < TRANSIENT_STATUS_GRACE_MS,
        );
        const sameDuty = Boolean(
          sameCharacter &&
          result.liveDuty &&
          last?.data.liveDuty &&
          result.liveDuty.runId === last.data.liveDuty.runId,
        );
        const retainObjectives = Boolean(
          sameDuty &&
          result.liveDuty?.objectives.length === 0 &&
          last?.data.liveDuty?.objectives.length,
        );
        const stabilized = retainDuty
          ? { ...result, liveDuty: last?.data.liveDuty ?? null }
          : retainObjectives && result.liveDuty && last?.data.liveDuty
            ? {
                ...result,
                liveDuty: {
                  ...result.liveDuty,
                  objectives: last.data.liveDuty.objectives,
                },
              }
            : result;
        lastInGameRef.current = {
          at: now,
          dutyAt: result.sources.duty ? now : (last?.dutyAt ?? 0),
          data: stabilized,
        };
        setData(stabilized);
        return;
      }
      const last = lastInGameRef.current;
      if (last && Date.now() - last.at < TRANSIENT_STATUS_GRACE_MS) {
        setData({
          ...last.data,
          checkedAt: result.checkedAt,
          unlockedCfcIds: [...new Set([...last.data.unlockedCfcIds, ...result.unlockedCfcIds])],
          completedCfcIds: [...new Set([...last.data.completedCfcIds, ...result.completedCfcIds])],
        });
        return;
      }
      setData(result);
    } catch {
      if (signal.aborted) return;
      const last = lastInGameRef.current;
      if (last && Date.now() - last.at < TRANSIENT_STATUS_GRACE_MS) {
        setData({ ...last.data, checkedAt: new Date().toISOString() });
        return;
      }
      setData((current) => ({
        status: "offline",
        checkedAt: new Date().toISOString(),
        sources: { player: false, duty: false, target: false },
        characterKey: current?.characterKey ?? null,
        job: current?.job ?? null,
        level: current?.level ?? null,
        liveDuty: null,
        target: null,
        unlockedCfcIds: current?.unlockedCfcIds ?? [],
        completedCfcIds: current?.completedCfcIds ?? [],
      }));
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let timer: number | undefined;
    let running = false;
    let stopped = false;

    const schedule = () => {
      if (stopped) return;
      timer = window.setTimeout(
        tick,
        document.visibilityState === "visible" ? ACTIVE_POLL_MS : BACKGROUND_POLL_MS,
      );
    };
    const tick = async () => {
      if (running) return;
      running = true;
      try {
        await refresh(controller.signal);
      } finally {
        running = false;
        schedule();
      }
    };
    const onFocus = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      void tick();
    };

    void tick();
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      stopped = true;
      controller.abort();
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, [refresh]);

  return { data };
}

function isRaidModeStatusResponse(value: unknown): value is RaidModeStatusResponse {
  if (!value || typeof value !== "object") return false;
  const status = Reflect.get(value, "status");
  const liveDuty = Reflect.get(value, "liveDuty");
  const sources = Reflect.get(value, "sources");
  return (
    (status === "offline" || status === "no_character" || status === "in_game") &&
    typeof Reflect.get(value, "checkedAt") === "string" &&
    typeof sources === "object" &&
    sources !== null &&
    typeof Reflect.get(sources, "player") === "boolean" &&
    typeof Reflect.get(sources, "duty") === "boolean" &&
    typeof Reflect.get(sources, "target") === "boolean" &&
    Array.isArray(Reflect.get(value, "unlockedCfcIds")) &&
    Array.isArray(Reflect.get(value, "completedCfcIds")) &&
    (Reflect.get(value, "target") === null || typeof Reflect.get(value, "target") === "object") &&
    (liveDuty === null || (typeof liveDuty === "object" && liveDuty !== null))
  );
}
