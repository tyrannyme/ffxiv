import { useState, useSyncExternalStore } from "react";

import { api } from "@/lib/api";
import { isSameSpot, type Spot } from "@/lib/places";

/** The game has one flag, so the last place that was pressed is the one on the map. */
let last: Spot | undefined;
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Puts the game's flag on a place. Only the player's press may call `put`. */
export function useMapFlag({ x, y, zone }: Spot) {
  const isSet = useSyncExternalStore(
    subscribe,
    () => last !== undefined && isSameSpot(last, { x, y, zone }),
  );
  const [problem, setProblem] = useState<string>();

  const put = async () => {
    let refused: string | undefined;
    try {
      refused = (await api<{ problem?: string }>("POST", "/api/flag", { x, y, zone })).problem;
    } catch (error) {
      refused = (error as Error).message;
    }
    setProblem(refused);
    if (refused) return;
    last = { x, y, zone };
    for (const tell of listeners) tell();
  };

  return { isSet: isSet && !problem, problem, put };
}
