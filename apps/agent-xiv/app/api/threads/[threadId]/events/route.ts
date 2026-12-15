import type { ClientSessionState, MessageStreamEvent } from "eve/client";

import { THREAD_CLIENT_HEADER } from "@/app/_components/chat-thread-store";
import { publishThreadChange } from "@/lib/thread-change-events";
import { isMessageStreamEvent, isThreadSession } from "@/lib/thread-validation";
import { appendThreadEvents, replaceThreadEvents, threadExists } from "@/lib/thread-db";

type RouteContext = { params: Promise<{ threadId: string }> };

export async function POST(request: Request, context: RouteContext) {
  const input: unknown = await request.json().catch(() => undefined);
  if (!Array.isArray(input) || !input.every(isMessageStreamEvent)) {
    return Response.json({ error: "Invalid events." }, { status: 400 });
  }

  const { threadId } = await context.params;
  if (!threadExists(threadId)) {
    return Response.json({ error: "Thread not found." }, { status: 404 });
  }

  appendThreadEvents(threadId, input);
  return new Response(null, { status: 204 });
}

export async function PUT(request: Request, context: RouteContext) {
  const input: unknown = await request.json().catch(() => undefined);
  if (!isEventSnapshot(input)) {
    return Response.json({ error: "Invalid event snapshot." }, { status: 400 });
  }

  const { threadId } = await context.params;
  if (!threadExists(threadId)) {
    return Response.json({ error: "Thread not found." }, { status: 404 });
  }

  replaceThreadEvents(threadId, input.events, input.session);
  publishThreadChange(request.headers.get(THREAD_CLIENT_HEADER) ?? undefined);
  return new Response(null, { status: 204 });
}

function isEventSnapshot(value: unknown): value is {
  events: MessageStreamEvent[];
  session?: ClientSessionState;
} {
  if (typeof value !== "object" || value === null || !("events" in value)) return false;
  if (!Array.isArray(value.events) || !value.events.every(isMessageStreamEvent)) return false;
  if (!("session" in value) || value.session === undefined) return true;

  return isThreadSession(value.session);
}
