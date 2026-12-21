export type GoalPart = { name: string; picture?: string; percent: number; text: string };
export type GoalTask = { text: string; isDone?: boolean };

/** Something the player wants. `Game/Goals/GoalBook.cs` measures it in the running game. */
export type Goal = {
  id: string;
  name: string;
  picture?: string;
  percent: number;
  /** They have it. */
  isDone?: boolean;
  /** Everything for it is there, and they only have to go and get it. */
  isReady?: boolean;
  how?: string;
  parts: GoalPart[];
  /** What of today's and this week's things brings them closer, the open ones first. */
  today?: GoalTask[];
};

const GOAL = /^\/goal\/([\da-f]{8})(\/inline)?$/u;

/** The goal that an address in an answer stands for. */
export function readGoal(href: string | undefined) {
  const [, id, inline] = GOAL.exec(href ?? "") ?? [];
  return id ? { id, isInline: inline !== undefined } : undefined;
}

/** The one line that helps most right now. */
export function describeNow({ isDone, isReady, parts, today = [] }: Goal): GoalTask | undefined {
  if (isDone) return { isDone: true, text: "It’s yours" };
  if (isReady) return { text: "You have everything for it" };
  const open = today.find((task) => !task.isDone);
  if (open) return open;
  if (today.length > 0) return { isDone: true, text: "Done for today" };
  return parts.length === 1 && parts[0] ? { text: parts[0].text } : undefined;
}
