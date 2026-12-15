import { defineTool, toolOutput } from "eve/tools";

import { uiDraftInputSchema } from "../../lib/generative-ui/catalog";
import { prepareGenerativeUiDraft } from "../../lib/generative-ui/validation";

export default defineTool({
  description:
    "Privately check and normalize a complete generative UI draft before showing anything to the user. This is the required first half of the UI workflow: verify facts and icons, compose one intent-shaped spec, call check_ui, and repair every field-level error here. A successful check returns a deterministic receipt. Then call present_ui once with the same summary and semantically identical spec plus that exact receipt. check_ui never renders a surface, so validation attempts stay out of the final answer.",
  inputSchema: uiDraftInputSchema,
  async execute({ summary, spec }) {
    const prepared = prepareGenerativeUiDraft(summary, spec);
    return {
      ready: true as const,
      receipt: prepared.receipt,
      summary,
      normalizedRoot: prepared.spec.root,
      elementCount: Object.keys(prepared.spec.elements).length,
      componentTypes: [...new Set(Object.values(prepared.spec.elements).map((item) => item.type))],
    };
  },
  toModelOutput(output) {
    return toolOutput.text(
      `UI draft is valid and ready. Receipt: ${output.receipt}. Now call present_ui exactly once with the same summary, the same semantically identical spec, and this exact receipt.`,
    );
  },
});
