import { defineTool } from "eve/tools";
import { z } from "zod";

import { getEtroBisForJob } from "../../lib/etro";

export default defineTool({
  description:
    "Look up Etro's official current-endgame Best-in-Slot (BiS) gearsets for a job (etro.gg /api/gearsets/bis/). These are the latest-tier sets (e.g. current Arcadion savage tier / patch BiS), named by GCD or build (2.45, 2.5), NOT per-duty BiS. Use for 'WAR BiS', 'current BiS', GCD variants. Do NOT present these as FRU/ultimate/older-tier BiS — FRU is Futures Rewritten (Ultimate); its weapon/path is separate (Ultimate Edenmorn, Oracle Totem). If the user asked for a specific duty, say clearly that this tool only returns current official Etro BiS and does not map 1:1 to that duty. Not for market prices or rotations.",
  inputSchema: z.object({
    job: z.string().min(1).describe("Job code or name, e.g. WAR, Warrior, PLD, White Mage."),
    nameFilter: z
      .string()
      .optional()
      .describe(
        "Optional substring filter on gearset *name* only (e.g. '2.45', '2.5'). Do not pass duty codes like FRU/TEA — they are not BiS set names.",
      ),
    limit: z
      .number()
      .int()
      .min(1)
      .max(6)
      .default(3)
      .describe("Max BiS gearsets to expand for this job."),
    resolveNames: z
      .boolean()
      .default(true)
      .describe("Resolve equipment/food ids to display names (extra API calls)."),
  }),
  async execute({ job, nameFilter, limit, resolveNames }, ctx) {
    const fetchedAt = new Date().toISOString();
    const signal = AbortSignal.any([ctx.abortSignal, AbortSignal.timeout(45_000)]);

    try {
      const result = await getEtroBisForJob({
        job,
        ...(nameFilter === undefined ? {} : { nameFilter }),
        expandLimit: limit,
        resolveNames,
        signal,
      });

      return {
        fetchedAt,
        found: result.gearsets.length > 0,
        job: result.abbrev,
        /** What this list actually is — not duty-specific BiS. */
        scope: "current_official_endgame_bis",
        scopeExplanation:
          "Etro /gearsets/bis/ is the site's current endgame BiS per job (latest savage/raid tier and patch, GCD variants). It is not FRU BiS, not a historical tier list, and not filtered by duty.",
        matchedNameFilter: result.matchedByName,
        gearsets: result.gearsets,
        ...(result.note === undefined ? {} : { note: result.note }),
        source: "Etro official BiS API (GET /api/gearsets/bis/)",
        etroBisIndexUrl: "https://etro.gg/",
      };
    } catch (error) {
      return {
        fetchedAt,
        found: false as const,
        job,
        scope: "current_official_endgame_bis",
        gearsets: [],
        error: error instanceof Error ? error.message : String(error),
        source: "Etro official BiS API",
      };
    }
  },
});
