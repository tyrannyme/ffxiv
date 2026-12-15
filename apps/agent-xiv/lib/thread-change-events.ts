// oxlint-disable-next-line import/no-unassigned-import -- marks this module as server-only to Next.js.
import "server-only";

export type ThreadChange = {
  revision: number;
  source?: string;
};

type ThreadChangeListener = (change: ThreadChange) => void;

const globalEvents = globalThis as typeof globalThis & {
  agentXivThreadChangeEvents?: {
    listeners: Set<ThreadChangeListener>;
    revision: number;
  };
};

function getEvents() {
  globalEvents.agentXivThreadChangeEvents ??= {
    listeners: new Set(),
    revision: 0,
  };
  return globalEvents.agentXivThreadChangeEvents;
}

export function publishThreadChange(source?: string) {
  const events = getEvents();
  events.revision += 1;
  const change = { revision: events.revision, source };
  for (const listener of events.listeners) listener(change);
}

export function subscribeToThreadChanges(listener: ThreadChangeListener) {
  const events = getEvents();
  events.listeners.add(listener);
  return () => events.listeners.delete(listener);
}

export function threadChangeRevision() {
  return getEvents().revision;
}
