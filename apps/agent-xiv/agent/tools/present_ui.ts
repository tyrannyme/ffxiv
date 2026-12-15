import { defineTool, toolOutput } from "eve/tools";

import { presentUiInputSchema } from "../../lib/generative-ui/catalog";
import { prepareGenerativeUiDraft } from "../../lib/generative-ui/validation";

export default defineTool({
  description:
    "Commit one already-checked native answer UI to chat. Do not draft or repair UI here. First call check_ui with the complete summary/spec and fix any detailed errors privately. Then pass the exact receipt from check_ui with the same summary and semantically identical spec. present_ui revalidates the draft and rejects stale or fabricated receipts. Call it at most once successfully per answer. After success, write at most one short takeaway or caveat sentence—never repeat the UI as Markdown.",
  inputSchema: presentUiInputSchema,
  async execute({ receipt, summary, spec }) {
    const prepared = prepareGenerativeUiDraft(summary, spec);
    if (receipt !== prepared.receipt) {
      throw new Error(
        "This UI draft changed after check_ui or the receipt is invalid. Call check_ui again with the exact final summary/spec, then copy its new receipt into present_ui.",
      );
    }

    return {
      version: 1 as const,
      summary,
      spec: prepared.spec,
    };
  },
  toModelOutput(output) {
    return toolOutput.text(
      `The complete native interface is now visible to the user: ${output.summary} Stop presenting details. Your final reply must be at most one short takeaway or caveat sentence—no heading, table, list, per-entry recap, or duplicate values.`,
    );
  },
});
