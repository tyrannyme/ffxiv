import { useEffect, useEffectEvent } from "react";

/** Shortcuts with Ctrl, or Cmd on a Mac. The keys of `actions` are such as "k" and "shift+o". */
export function useShortcuts(actions: Readonly<Record<string, () => void>>) {
  const run = useEffectEvent((event: KeyboardEvent) => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.repeat) return;
    // With Shift, the bracket keys write braces.
    const key = { "{": "[", "}": "]" }[event.key] ?? event.key.toLowerCase();
    const action = actions[`${event.shiftKey ? "shift+" : ""}${key}`];
    if (!action) return;
    event.preventDefault();
    action();
  });

  useEffect(() => {
    window.addEventListener("keydown", run);
    return () => window.removeEventListener("keydown", run);
  }, []);
}
