import { type NextRequest, NextResponse } from "next/server";

import { isTrustedLocalRequest } from "@/lib/local-request";

/** Runs before every page, API route and proxied Eve route. */
export function proxy(request: NextRequest) {
  if (isTrustedLocalRequest(request)) return NextResponse.next();
  return NextResponse.json(
    { error: "Agent XIV only accepts requests from its own page." },
    { status: 403 },
  );
}

export const config = {
  // The pictures in `public/` hold nothing private, and Next.js's image optimizer reads
  // them with an internal request that has no headers to check.
  matcher: "/((?!icons/|images/|favicon\\.png$).*)",
};
