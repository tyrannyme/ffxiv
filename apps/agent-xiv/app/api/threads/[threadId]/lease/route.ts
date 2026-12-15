import {
  THREAD_CLIENT_HEADER,
  THREAD_LEASE_TOKEN_HEADER,
} from "@/app/_components/chat-thread-store";
import {
  acquireThreadSendLease,
  getThreadSendLease,
  releaseThreadSendLease,
  renewThreadSendLease,
} from "@/lib/thread-send-leases";
import { threadExists } from "@/lib/thread-db";

type RouteContext = { params: Promise<{ threadId: string }> };

export async function GET(request: Request, context: RouteContext) {
  const { threadId } = await context.params;
  const ownerId = request.headers.get(THREAD_CLIENT_HEADER);
  const lease = getThreadSendLease(threadId);
  return Response.json({
    lockedByOther: lease !== undefined && lease.ownerId !== ownerId,
  });
}

export async function POST(request: Request, context: RouteContext) {
  const { threadId } = await context.params;
  const ownerId = request.headers.get(THREAD_CLIENT_HEADER);
  if (!ownerId) return Response.json({ error: "Missing thread client ID." }, { status: 400 });
  if (!threadExists(threadId)) {
    return Response.json({ error: "Thread not found." }, { status: 404 });
  }

  const lease = acquireThreadSendLease(threadId, ownerId);
  if (lease === undefined) {
    return Response.json({ error: "This conversation is active in another tab." }, { status: 409 });
  }
  return Response.json({ token: lease.token }, { status: 201 });
}

export async function PUT(request: Request, context: RouteContext) {
  const { threadId } = await context.params;
  const ownerId = request.headers.get(THREAD_CLIENT_HEADER);
  const token = request.headers.get(THREAD_LEASE_TOKEN_HEADER);
  if (!ownerId || !token) return Response.json({ error: "Missing thread lease." }, { status: 400 });

  if (!renewThreadSendLease(threadId, ownerId, token)) {
    return Response.json({ error: "The thread lease expired." }, { status: 409 });
  }
  return new Response(null, { status: 204 });
}

export async function DELETE(request: Request, context: RouteContext) {
  const { threadId } = await context.params;
  const ownerId = request.headers.get(THREAD_CLIENT_HEADER);
  const token = request.headers.get(THREAD_LEASE_TOKEN_HEADER);
  if (ownerId && token) releaseThreadSendLease(threadId, ownerId, token);
  return new Response(null, { status: 204 });
}
