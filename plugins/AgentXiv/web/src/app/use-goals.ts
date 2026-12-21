import { useEffect, useSyncExternalStore } from "react";
import { toast } from "sonner";

import { api } from "@/lib/api";
import type { Goal } from "@/lib/goals";

type Answer = { goals?: Goal[]; problem?: string };

const LOOK_MS = 30_000;
const NONE: readonly Goal[] = [];

let known = NONE;
const listeners = new Set<() => void>();

/** Without goals in it the game couldn't be asked, and what was there stays. */
function keep({ goals }: Answer) {
  if (!goals) return;
  known = goals;
  for (const tell of listeners) tell();
}

/** Also when the AI has pinned something. */
export async function refreshGoals() {
  keep(await api<Answer>("GET", "/api/goals"));
}

async function change(method: "POST" | "DELETE", path: string, body?: object) {
  const answer = await api<Answer>(method, path, body).catch(
    (error: Error): Answer => ({ problem: error.message }),
  );
  keep(answer);
  if (answer.problem) toast.error(answer.problem);
}

/** An item by its number, or what quests open: `duty/281`. */
export const pinGoal = (what: { item: number } | { unlock: string }) =>
  change("POST", "/api/goals", what);
export const dropGoal = (id: string) => change("DELETE", `/api/goals/${id}`);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useGoals = () => useSyncExternalStore(subscribe, () => known);

/** Asks the game again while somebody looks. Used once, by the list next to the chats. */
export function useFreshGoals() {
  useEffect(() => {
    const look = () => {
      if (!document.hidden) void refreshGoals().catch(() => undefined);
    };
    look();
    const interval = window.setInterval(look, LOOK_MS);
    window.addEventListener("focus", look);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", look);
    };
  }, []);
  return useGoals();
}
