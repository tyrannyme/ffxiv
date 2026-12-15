import { Suspense } from "react";

import { ThreadedAgentChatSkeleton } from "./_components/thread-panel";
import { ThreadedAgentChat } from "./_components/threaded-agent-chat";

export default function Home() {
  return (
    <>
      <a
        className="fixed start-4 top-3 z-50 -translate-y-16 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium transition-transform focus-visible:translate-y-0 focus-visible:ring-2 focus-visible:ring-ring"
        href="#main-content"
      >
        Skip to main content
      </a>
      <Suspense fallback={<ThreadedAgentChatSkeleton />}>
        <ThreadedAgentChat />
      </Suspense>
    </>
  );
}
