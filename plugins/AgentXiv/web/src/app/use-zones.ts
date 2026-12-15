import { useSyncExternalStore } from "react";

import { api } from "@/lib/api";
import { Zones } from "@/lib/places";

let zones: Zones | undefined;
let asked = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!asked) {
    asked = true;
    void api<string[]>("GET", "/api/zones")
      .then((names) => {
        zones = new Zones(names);
        for (const tell of listeners) tell();
        return undefined;
      })
      .catch(() => {
        // Places stay plain words until the next answer asks again.
        asked = false;
      });
  }
  return () => void listeners.delete(listener);
}

/** The game's zones, once the plugin has named them. */
export function useZones() {
  return useSyncExternalStore(subscribe, () => zones);
}
