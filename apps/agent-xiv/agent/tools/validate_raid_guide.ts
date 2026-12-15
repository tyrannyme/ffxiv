import { defineTool } from "eve/tools";
import { z } from "zod";

import { raidGuideArtifactSchema } from "../../lib/raid-mode/schema";

export default defineTool({
  description:
    "Validate a complete portable Raid Mode guide artifact without publishing it. Returns precise schema and evidence errors.",
  inputSchema: z.object({ artifact: z.unknown() }),
  execute({ artifact }) {
    const result = raidGuideArtifactSchema.safeParse(artifact);
    return result.success
      ? {
          valid: true as const,
          dutyId: result.data.duty.id,
          guideId: result.data.guide.id,
        }
      : {
          valid: false as const,
          issues: result.error.issues.map((issue) => ({
            path: issue.path.join("."),
            message: issue.message,
          })),
        };
  },
});
