import { NextResponse } from "next/server";

import { readAgentScreenshot, sanitizeScreenshotId } from "@/lib/agent-screenshots";

export const runtime = "nodejs";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { id: rawId } = await context.params;
  const id = sanitizeScreenshotId(rawId);
  if (!id) {
    return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  }

  const png = await readAgentScreenshot(id);
  if (!png) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(png), {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, max-age=3600",
      "Content-Length": String(png.length),
    },
  });
}
