import { type ChatThread, THREAD_CLIENT_HEADER } from "@/app/_components/chat-thread-store";
import { isAgentModelId, isAgentReasoningLevel } from "@/lib/agent-settings";
import { processPendingThreadDeletions } from "@/lib/thread-deletion";
import { publishThreadChange } from "@/lib/thread-change-events";
import { isThreadIconId } from "@/lib/thread-icons";
import {
  isMessageStreamEvent,
  isThreadId,
  isThreadSession,
  isTimestamp,
} from "@/lib/thread-validation";
import { createThread, listThreads } from "@/lib/thread-db";

export function GET(request: Request) {
  void processPendingThreadDeletions(new URL(request.url).origin);
  return Response.json({ threads: listThreads() });
}

export async function POST(request: Request) {
  let input: Partial<ChatThread> = {};

  if (request.headers.get("content-length") !== "0") {
    try {
      const body: unknown = await request.json();
      if (!isThreadInput(body)) {
        return Response.json({ error: "Invalid thread data." }, { status: 400 });
      }
      input = body;
    } catch {
      return Response.json({ error: "Invalid JSON body." }, { status: 400 });
    }
  }

  const thread = createThread(input);
  publishThreadChange(request.headers.get(THREAD_CLIENT_HEADER) ?? undefined);
  return Response.json({ thread }, { status: 201 });
}

function isThreadInput(value: unknown): value is Partial<ChatThread> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const thread = value as Partial<ChatThread>;

  return (
    (thread.id === undefined || isThreadId(thread.id)) &&
    (thread.icon === undefined || isThreadIconId(thread.icon)) &&
    (thread.model === undefined || isAgentModelId(thread.model)) &&
    (thread.pinned === undefined || typeof thread.pinned === "boolean") &&
    (thread.reasoning === undefined || isAgentReasoningLevel(thread.reasoning)) &&
    (thread.title === undefined || typeof thread.title === "string") &&
    (thread.titleGenerated === undefined || typeof thread.titleGenerated === "boolean") &&
    (thread.createdAt === undefined || isTimestamp(thread.createdAt)) &&
    (thread.updatedAt === undefined || isTimestamp(thread.updatedAt)) &&
    (thread.events === undefined ||
      (Array.isArray(thread.events) && thread.events.every(isMessageStreamEvent))) &&
    (thread.session === undefined || isThreadSession(thread.session))
  );
}
