import { readRuntimeRaidGuideArtifacts } from "@/lib/raid-mode/runtime-guide-store";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(
    { artifacts: await readRuntimeRaidGuideArtifacts() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
