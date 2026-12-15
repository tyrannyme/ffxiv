import {
  THREAD_CLIENT_HEADER,
  THREAD_LEASE_TOKEN_HEADER,
} from "@/app/_components/chat-thread-store";
import { validateThreadSendLease } from "@/lib/thread-send-leases";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ path: string[]; threadId: string }> };

export async function GET(request: Request, context: RouteContext) {
  return forwardToEve(request, context);
}

export async function POST(request: Request, context: RouteContext) {
  return forwardToEve(request, context);
}

async function forwardToEve(request: Request, context: RouteContext) {
  const { path, threadId } = await context.params;
  // Encoding keeps "." and ".." intact, and URL would then resolve them to another route.
  const isPlainPath = path.every((segment) => !["", ".", ".."].includes(segment));
  if (path[0] !== "eve" || path[1] !== "v1" || !isPlainPath) {
    return Response.json({ error: "Invalid Eve proxy path." }, { status: 404 });
  }
  const evePath = path.slice(2);
  if (request.method === "POST" && isTurnSubmission(evePath)) {
    const ownerId = request.headers.get(THREAD_CLIENT_HEADER);
    const token = request.headers.get(THREAD_LEASE_TOKEN_HEADER);
    if (!ownerId || !token || !validateThreadSendLease(threadId, ownerId, token)) {
      return Response.json(
        { error: "This conversation is active in another tab. Wait for it to finish, then retry." },
        { status: 409 },
      );
    }
  }

  const target = new URL(`/eve/v1/${evePath.map(encodeURIComponent).join("/")}`, request.url);
  target.search = new URL(request.url).search;
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("content-length");

  let upstream: Response;
  try {
    upstream = await fetch(target, {
      body: request.method === "GET" ? undefined : request.body,
      // Node's fetch requires duplex for a streamed request body; it is not part of lib.dom's type.
      duplex: "half",
      headers,
      method: request.method,
      redirect: "manual",
      signal: request.signal,
    } as RequestInit & { duplex: "half" });
  } catch (error) {
    if (!request.signal.aborted) console.error("Failed to reach the Eve server", error);
    return Response.json({ error: "The agent server did not answer." }, { status: 502 });
  }

  // fetch has already decompressed the body, so these no longer describe it.
  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.delete("content-encoding");
  responseHeaders.delete("content-length");
  return new Response(upstream.body, {
    headers: responseHeaders,
    status: upstream.status,
    statusText: upstream.statusText,
  });
}

function isTurnSubmission(path: readonly string[]) {
  return path[0] === "session" && path.length <= 2;
}
