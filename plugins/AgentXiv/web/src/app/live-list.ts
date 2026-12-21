import { useEffect, useSyncExternalStore } from "react";
import { toast } from "sonner";

import { api } from "@/lib/api";

const LOOK_MS = 30_000;

/** A list next to the chats that the plugin keeps, at `/api/<key>`. The cards in answers show the same one. */
export function liveList<T>(key: string) {
  type Answer = { problem?: string } & { [name: string]: T[] | undefined };
  const path = `/api/${key}`;
  let known: readonly T[] = [];
  let isAsked = false;
  const listeners = new Set<() => void>();

  /** Without a list in it the game couldn't be asked, and what was there stays. */
  const keep = (answer: Answer) => {
    const list = answer[key];
    if (!list) return;
    known = list;
    for (const tell of listeners) tell();
  };

  /** Also when the AI has changed something. */
  const refresh = async () => keep(await api<Answer>("GET", path));

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    // On a phone the list itself is out of sight, and a card still needs it.
    if (!isAsked) {
      isAsked = true;
      void refresh().catch(() => undefined);
    }
    return () => void listeners.delete(listener);
  };
  const use = () => useSyncExternalStore(subscribe, () => known);

  return {
    change: async (method: "POST" | "DELETE", what = "", body?: object) => {
      const answer = await api<Answer>(method, `${path}${what}`, body).catch(
        (error: Error) => ({ problem: error.message }) as Answer,
      );
      keep(answer);
      if (answer.problem) toast.error(answer.problem);
    },
    refresh,
    use,
    /** Asks the game again while somebody looks. Used once, by the list next to the chats. */
    useFresh: () => {
      useEffect(() => {
        const look = () => {
          if (!document.hidden) void refresh().catch(() => undefined);
        };
        look();
        const interval = window.setInterval(look, LOOK_MS);
        window.addEventListener("focus", look);
        return () => {
          window.clearInterval(interval);
          window.removeEventListener("focus", look);
        };
      }, []);
      return use();
    },
  };
}
