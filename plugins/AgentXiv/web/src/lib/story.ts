import type { Place } from "@/app/place-map";
import { gatherList } from "./gather-list";
import type { Node } from "./link-phrases";

export type Story = {
  picture?: string;
  /** Which of the quests in the list they have finished. */
  done: number[];
  /** Missing when they have finished the whole story. */
  now?: {
    id: number;
    name: string;
    level?: number;
    isStarted?: true;
    person?: string;
    place?: Place;
  };
};

/** The AI writes an event as a list item that starts with a link to its quest. The page puts a whole list of those behind one link. */
export function readStory(href: string | undefined) {
  const [, ids] = /^\/story\/(\d+(?:,\d+)*)$/u.exec(href ?? "") ?? [];
  return ids?.split(",").map(Number);
}

export function describeNow({ level, person, place }: NonNullable<Story["now"]>) {
  return [[person, place?.zone].filter(Boolean).join(" in "), level && `Level ${level}`]
    .filter(Boolean)
    .join(" · ");
}

/** Makes one link of a list in which every item is an event, or of an event on a line of its own. */
export function gatherStory(node: Node): Node | undefined {
  return gatherList(
    node,
    (href) => {
      const ids = readStory(href);
      return ids?.length === 1 ? `${ids[0]}` : undefined;
    },
    (ids) => `/story/${ids.join(",")}`,
    true,
  );
}
