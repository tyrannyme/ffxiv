import { useCallback, useEffect, useRef, useState } from "react";

import { api } from "@/lib/api";
import type { DutyCatalogEntry, EncounterGuide } from "./types";

export type Objective = {
  text: string;
  current: number | null;
  required: number | null;
  completed: boolean;
};

export type LiveDuty = {
  contentFinderConditionId: number;
  name: string;
  runId: string;
  completed: boolean;
  timeRemainingSeconds: number | null;
  objectives: Objective[];
};

export type Target = {
  name: string;
  nameId: number | null;
  castActionId: number | null;
  hp?: number | null;
  maxHp?: number | null;
};

/** A cast that some enemy has started. `action` is its English name, and the times are seconds. */
export type Cast = {
  entityId: number;
  name: string;
  nameId: number;
  actionId: number;
  action: string;
  elapsed: number;
  total: number;
};

/** The game at one moment. */
export type Now = {
  at: number;
  character: string;
  job: string | null;
  level: number | null;
  dead?: boolean;
  duty?: LiveDuty;
  target?: Target;
  /** What every enemy casts, also while the player has no target. */
  casts: Cast[];
};

/** `Game/AgentFormat.cs` writes these. They are empty while no character is in the world. */
type Snapshot = {
  player?: { contentId: string; job?: string; level?: number; hp?: number | null };
  duty?: { inDuty: false } | ({ inDuty: true } & LiveDuty);
  targets?: { hard?: Target | null };
  casts?: Cast[];
};
type Unlocks = { duties?: { contentFinderConditionId: number; completed: boolean | null }[] };

const POLL_MS = 1_250;
/** Most casts give three to five seconds to react, so a late look costs a lot. */
const DUTY_POLL_MS = 300;
const HIDDEN_POLL_MS = 15_000;
/** The game goes quiet for a moment while it loads a zone. */
const GRACE_MS = 30_000;
const RETRY_MS = 3_000;

/** Asks again and again, less often while the page is in the background, and at once when `about` changes. */
function usePoll(ask: () => Promise<void>, every: number, about?: string) {
  const latest = useRef(ask);
  useEffect(() => {
    latest.current = ask;
  }, [ask]);
  useEffect(() => {
    let timer = 0;
    let stopped = false;
    const run = async () => {
      window.clearTimeout(timer);
      await latest.current().catch(() => undefined);
      window.clearTimeout(timer);
      if (!stopped)
        timer = window.setTimeout(() => void run(), document.hidden ? HIDDEN_POLL_MS : every);
    };
    const wake = () => {
      if (!document.hidden) void run();
    };
    void run();
    document.addEventListener("visibilitychange", wake);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [about, every]);
}

/** What happens in the game, or undefined when no character is in the world. */
export function useNow(): { now?: Now; asked: boolean } {
  const [state, setState] = useState<{ now?: Now; asked: boolean }>({ asked: false });
  usePoll(
    async () => {
      const at = Date.now();
      const snapshot = await api<Snapshot>("GET", "/api/raid/now").catch((): Snapshot => ({}));
      setState((last) => {
        if (!snapshot.player?.contentId)
          return last.now && at - last.now.at < GRACE_MS ? last : { asked: true };
        const duty = snapshot.duty?.inDuty ? snapshot.duty : undefined;
        const before = last.now?.duty;
        return {
          asked: true,
          now: {
            at,
            character: snapshot.player.contentId,
            job: snapshot.player.job ?? null,
            level: snapshot.player.level ?? null,
            dead: snapshot.player.hp === 0,
            // The list is empty for a moment whenever the game draws it again.
            duty:
              duty && duty.objectives.length === 0 && before?.runId === duty.runId
                ? { ...duty, objectives: before.objectives }
                : duty,
            target: snapshot.targets?.hard ?? undefined,
            casts: snapshot.casts ?? [],
          },
        };
      });
    },
    state.now?.duty ? DUTY_POLL_MS : POLL_MS,
  );
  return state;
}

/** The duties this character has cleared. */
export function useCleared(character: string | undefined) {
  const [cleared, setCleared] = useState<{ character: string; ids: number[] }>();
  usePoll(
    async () => {
      if (!character) return;
      const { duties } = await api<Unlocks>("GET", "/api/raid/unlocks");
      if (duties)
        setCleared({
          character,
          ids: duties.filter((duty) => duty.completed).map((duty) => duty.contentFinderConditionId),
        });
    },
    GRACE_MS,
    character,
  );
  return cleared?.character === character ? cleared?.ids : undefined;
}

/** Every duty with a guide. `failed` while the plugin doesn't answer, and then this keeps asking. */
export function useDuties() {
  const [duties, setDuties] = useState<DutyCatalogEntry[]>();
  const [failed, setFailed] = useState(false);
  const reload = useCallback(
    () =>
      void api<DutyCatalogEntry[]>("GET", "/api/raid/duties")
        .then((answer) => {
          setDuties(answer);
          setFailed(false);
          return undefined;
        })
        .catch(() => setFailed(true)),
    [],
  );
  useEffect(reload, [reload]);
  useEffect(() => {
    if (!failed) return undefined;
    const interval = window.setInterval(reload, RETRY_MS);
    return () => window.clearInterval(interval);
  }, [failed, reload]);
  return { duties, failed, reload };
}

const loaded = new Map<number, EncounterGuide>();

export function useGuide(duty: number | undefined) {
  const [, setCount] = useState(0);
  useEffect(() => {
    // The AI can write its own guides again, so those are read each time.
    if (!duty || (loaded.has(duty) && !loaded.get(duty)?.id.startsWith("written-"))) return;
    api<EncounterGuide>("GET", `/api/raid/guides/${duty}`)
      .then((guide) => {
        loaded.set(duty, guide);
        setCount((count) => count + 1);
        return undefined;
      })
      .catch(() => undefined);
  }, [duty]);
  return duty ? loaded.get(duty) : undefined;
}

/** Only for a guide that the AI wrote here. The ones that come with the plugin stay. */
export async function deleteGuide(duty: number) {
  await api("DELETE", `/api/raid/guides/${duty}`);
  loaded.delete(duty);
}
