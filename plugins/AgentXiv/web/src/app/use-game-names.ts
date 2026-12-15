import { useSyncExternalStore } from "react";

import { api } from "@/lib/api";
import { type ItemList, Items } from "@/lib/items";
import { Zones } from "@/lib/places";

/** Something that the plugin tells the page once, when the first answer needs it. */
function createKnown<Known>(path: string, read: (answer: never) => Known) {
  let known: Known | undefined;
  let asked = false;
  const listeners = new Set<() => void>();

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    if (!asked) {
      asked = true;
      void api<never>("GET", path)
        .then((answer) => {
          known = read(answer);
          for (const tell of listeners) tell();
          return undefined;
        })
        .catch(() => {
          // The names stay plain words until the next answer asks again.
          asked = false;
        });
    }
    return () => void listeners.delete(listener);
  };
  return () => useSyncExternalStore(subscribe, () => known);
}

/** The game's zones, once the plugin has named them. */
export const useZones = createKnown("/api/zones", (names: string[]) => new Zones(names));
/** The game's items, once the plugin has named them. */
export const useItems = createKnown("/api/items", (list: ItemList) => new Items(list));
