import {
  subscribeToThreadChanges,
  threadChangeRevision,
  type ThreadChange,
} from "@/lib/thread-change-events";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const clientId = new URL(request.url).searchParams.get("client") ?? undefined;
  const encoder = new TextEncoder();
  let cleanup: (() => void) | undefined;

  const stream = new ReadableStream<Uint8Array>({
    cancel() {
      cleanup?.();
    },
    start(controller) {
      let closed = false;
      const send = (change: ThreadChange) => {
        if (closed || (clientId !== undefined && change.source === clientId)) return;
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(change)}\n\n`));
      };
      const unsubscribe = subscribeToThreadChanges(send);
      const heartbeat = setInterval(() => {
        if (!closed) controller.enqueue(encoder.encode(": keep-alive\n\n"));
      }, 15_000);
      const dispose = () => {
        if (closed) return;
        closed = true;
        clearInterval(heartbeat);
        unsubscribe();
        request.signal.removeEventListener("abort", close);
      };
      const close = () => {
        if (closed) return;
        dispose();
        controller.close();
      };

      cleanup = dispose;
      if (request.signal.aborted) {
        close();
        return;
      }
      request.signal.addEventListener("abort", close, { once: true });
      send({ revision: threadChangeRevision() });
    },
  });

  return new Response(stream, {
    headers: {
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "Content-Type": "text/event-stream",
    },
  });
}
