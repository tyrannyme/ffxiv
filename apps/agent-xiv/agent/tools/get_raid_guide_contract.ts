import { defineTool } from "eve/tools";
import { z } from "zod";

import { getRaidGuideContract } from "../../lib/raid-mode/contract";

export default defineTool({
  description:
    "Return Raid Mode's canonical portable guide schema and authoring rules. Call this before generating or updating any duty guide.",
  inputSchema: z.object({}),
  execute() {
    return getRaidGuideContract();
  },
});
