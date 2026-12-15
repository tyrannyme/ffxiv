import { useCallback, useEffect, useState } from "react";

const key = (character: string) => `agent-xiv:raid-seen:${character}`;
const LAST_CHARACTER_KEY = "agent-xiv:raid-character";

function load(character: string | null): number[] {
  try {
    return character ? (JSON.parse(localStorage.getItem(key(character)) ?? "[]") as number[]) : [];
  } catch {
    return [];
  }
}

/**
 * The duties whose names and bosses this character may see: the ones it cleared, and the ones the player asked to
 * see. Remembered, so that the list also works at the title screen.
 */
export function useSeenDuties(live: string | undefined, cleared: readonly number[] | undefined) {
  const character = live ?? localStorage.getItem(LAST_CHARACTER_KEY);
  const [seen, setSeen] = useState<readonly number[]>([]);
  useEffect(() => {
    if (live) localStorage.setItem(LAST_CHARACTER_KEY, live);
    setSeen(load(character));
  }, [character, live]);

  const add = useCallback(
    (duties: readonly number[]) => {
      const before = load(character);
      const next = [...new Set([...before, ...duties])];
      if (next.length === before.length) return;
      if (character) localStorage.setItem(key(character), JSON.stringify(next));
      setSeen(next);
    },
    [character],
  );
  useEffect(() => {
    if (cleared) add(cleared);
  }, [add, cleared]);
  return {
    isKnown: character !== null,
    reveal: useCallback((duty: number) => add([duty]), [add]),
    seen,
  };
}
