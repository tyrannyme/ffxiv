import { useSyncExternalStore } from "react";

import { api } from "@/lib/api";

/** `custom` is what the player calls the AI. The app itself stays Agent XIV. */
export type AgentName = { custom: string | null; normal: string; longest: number };

let known: AgentName = { custom: null, longest: 24, normal: "Agent XIV" };
const listeners = new Set<() => void>();

export function changeName(next: Partial<AgentName>) {
  known = { ...known, ...next };
  for (const tell of listeners) tell();
}

export async function refreshName() {
  changeName(await api<AgentName>("GET", "/api/name"));
}

/** An empty one goes back to the normal name. */
export async function saveName(name: string) {
  changeName(await api<AgentName>("POST", "/api/name", { name }));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const useName = () => useSyncExternalStore(subscribe, () => known);
/** Only when the player has picked one. */
export const useAgentName = () => useName().custom ?? undefined;
