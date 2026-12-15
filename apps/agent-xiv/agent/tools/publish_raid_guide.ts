import { defineTool } from "eve/tools";
import { z } from "zod";

import { raidGuideArtifactSchema } from "../../lib/raid-mode/schema";
import { writeRuntimeRaidGuideArtifact } from "../../lib/raid-mode/runtime-guide-store";

export default defineTool({
  description:
    "Validate and publish a generated Raid Mode guide to this local app. Use only after research and validate_raid_guide succeed.",
  inputSchema: z.object({ artifact: z.unknown() }),
  async execute({ artifact }) {
    const result = raidGuideArtifactSchema.safeParse(artifact);
    if (!result.success) {
      return {
        published: false as const,
        issues: result.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      };
    }
    if (result.data.guide.origin !== "generated") {
      return {
        published: false as const,
        issues: [
          {
            path: "guide.origin",
            message: 'Only guides with origin "generated" can be published.',
          },
        ],
      };
    }
    await writeRuntimeRaidGuideArtifact(result.data);
    return {
      published: true as const,
      dutyId: result.data.duty.id,
      guideId: result.data.guide.id,
      reviewState: result.data.guide.reviewState,
    };
  },
});
