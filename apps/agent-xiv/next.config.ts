import { join } from "node:path";

import type { NextConfig } from "next";
import { withEve } from "eve/next";

const nextConfig: NextConfig = {
  // Without this, `next dev` writes an AGENTS.md and a CLAUDE.md into this folder.
  agentRules: false,
  experimental: {
    // `proxy.ts` sees every request, and Next.js cuts bodies above this size short.
    // Saving a conversation with attachments can take far more than the default of 10 MB.
    proxyClientMaxBodySize: "1gb",
  },
  turbopack: {
    // The pnpm workspace: dependencies are linked from its node_modules folder.
    root: join(import.meta.dirname, "../.."),
  },
};

export default withEve(nextConfig);
