import type { ClientSessionState } from "eve/client";

import { THREAD_CLIENT_HEADER } from "@/app/_components/chat-thread-store";
import {
  type AgentModelId,
  type AgentReasoningLevel,
  isAgentModelId,
  isAgentReasoningLevel,
} from "@/lib/agent-settings";
import { processPendingThreadDeletions } from "@/lib/thread-deletion";
import { queueThreadDeletion, updateThread } from "@/lib/thread-db";
import { publishThreadChange } from "@/lib/thread-change-events";
import { type ThreadIconId, isThreadIconId } from "@/lib/thread-icons";
import { isThreadSession, isTimestamp } from "@/lib/thread-validation";
import { clearThreadSendLease } from "@/lib/thread-send-leases";

type RouteContext = { params: Promise<{ threadId: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const input: unknown = await request.json().catch(() => undefined);
  if (!isThreadUpdate(input)) {
    return Response.json({ error: "Invalid thread update." }, { status: 400 });
  }

  const { threadId } = await context.params;
  const thread = updateThread(threadId, input);
  if (thread === undefined) {
    return Response.json({ error: "Thread not found." }, { status: 404 });
  }
  publishThreadChange(request.headers.get(THREAD_CLIENT_HEADER) ?? undefined);
  return Response.json({ thread });
}

export async function DELETE(request: Request, context: RouteContext) {
  const { threadId } = await context.params;
  if (!queueThreadDeletion(threadId)) {
    return Response.json({ error: "Thread not found." }, { status: 404 });
  }
  clearThreadSendLease(threadId);
  publishThreadChange(request.headers.get(THREAD_CLIENT_HEADER) ?? undefined);
  void processPendingThreadDeletions(new URL(request.url).origin);
  return new Response(null, { status: 204 });
}

function isThreadUpdate(value: unknown): value is {
  model?: AgentModelId;
  icon?: ThreadIconId;
  pinned?: boolean;
  reasoning?: AgentReasoningLevel;
  session?: ClientSessionState;
  title?: string;
  titleGenerated?: boolean;
  updatedAt?: string;
} {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const update = value as Record<string, unknown>;

  return (
    (update.model === undefined || isAgentModelId(update.model)) &&
    (update.icon === undefined || isThreadIconId(update.icon)) &&
    (update.pinned === undefined || typeof update.pinned === "boolean") &&
    (update.reasoning === undefined || isAgentReasoningLevel(update.reasoning)) &&
    (update.title === undefined ||
      (typeof update.title === "string" &&
        update.title.trim().length > 0 &&
        update.title.trim().length <= 120)) &&
    (update.titleGenerated === undefined || typeof update.titleGenerated === "boolean") &&
    (update.updatedAt === undefined || isTimestamp(update.updatedAt)) &&
    (update.session === undefined || isThreadSession(update.session))
  );
}
