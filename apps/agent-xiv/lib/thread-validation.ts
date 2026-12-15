import type { ClientSessionState, MessageStreamEvent } from "eve/client";

/** The id becomes a URL segment, so an empty one or a dot segment could not be opened again. */
export function isThreadId(value: unknown): value is string {
  return typeof value === "string" && value.length <= 200 && !["", ".", ".."].includes(value);
}

/** Conversations are sorted by these strings. */
export function isTimestamp(value: unknown): value is string {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

export function isThreadSession(value: unknown): value is ClientSessionState {
  return (
    isRecord(value) &&
    typeof value.sessionId === "string" &&
    /^wrun_[a-z0-9]+$/i.test(value.sessionId) &&
    typeof value.streamIndex === "number" &&
    Number.isSafeInteger(value.streamIndex) &&
    value.streamIndex >= 0
  );
}

// Check the persisted envelope without tying imports to one Eve event version.
export function isMessageStreamEvent(value: unknown): value is MessageStreamEvent {
  return (
    isRecord(value) &&
    typeof value.type === "string" &&
    value.type.length > 0 &&
    isRecord(value.data) &&
    isRecord(value.meta) &&
    typeof value.meta.id === "string" &&
    value.meta.id.length > 0 &&
    isTimestamp(value.meta.at)
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
