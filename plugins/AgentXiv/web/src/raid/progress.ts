import { guideSections } from "./authoring";
import type { LiveDuty, Objective } from "./game";
import type { Run } from "./tracking";
import type { EncounterGuide } from "./types";

export type BossProgress = { objective?: Objective; done: boolean; reached: boolean };
export type Progress = {
  bosses: BossProgress[];
  current: number;
  phaseIds: string[];
  done: boolean;
};

/**
 * How a run stands. The game's own list of objectives decides where there is one, and otherwise the bosses that
 * the player has targeted.
 */
export function readProgress(
  guide: EncounterGuide,
  duty: LiveDuty,
  run: Run | undefined,
): Progress {
  const reached = run?.bossIndex ?? -1;
  const bosses = guideSections(guide, "boss").map((boss, index) => {
    const objective: Objective | undefined = duty.objectives[boss.watch?.objectiveIndex ?? -1];
    return {
      objective,
      done: duty.completed || (objective?.completed ?? index < reached),
      reached: index <= reached || (objective?.completed ?? false),
    };
  });
  const done = duty.completed || (bosses.length > 0 && bosses.every((boss) => boss.done));
  return {
    bosses,
    current:
      done || reached < 0
        ? -1
        : Math.max(
            reached,
            bosses.findIndex((boss) => !boss.done),
          ),
    done,
    phaseIds: run?.phaseIds ?? [],
  };
}
