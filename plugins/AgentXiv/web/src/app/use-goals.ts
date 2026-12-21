import type { Goal } from "@/lib/goals";
import { liveList } from "./live-list";

const goals = liveList<Goal>("goals");

export const refreshGoals = goals.refresh;
export const useGoals = goals.use;
export const useFreshGoals = goals.useFresh;

/** An item or an achievement by its number, or what quests open: `duty/281`. */
export type GoalWish = { item: number } | { unlock: string } | { achievement: number };
export const pinGoal = (what: GoalWish) => goals.change("POST", "", what);
export const dropGoal = (id: string) => goals.change("DELETE", `/${id}`);
