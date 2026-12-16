import type { Place } from "@/app/place-map";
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
  const items =
    node.tagName === "ul" || node.tagName === "ol"
      ? node.children?.filter((child) => child.tagName === "li")
      : node.tagName === "p" && node.children?.filter((child) => !isBlank(child)).length === 1
        ? [node]
        : undefined;
  const events = items?.map(readEvent) ?? [];
  if (!events.length || !events.every((event) => event !== undefined)) return undefined;
  return {
    type: "element",
    tagName: "a",
    properties: { href: `/story/${events.map(({ id }) => id).join(",")}` },
    children: events.map(({ title, text }) => ({
      type: "element",
      tagName: "span",
      properties: {},
      children: [
        wrap(title, "block font-semibold"),
        wrap(text, "block text-sm text-muted-foreground empty:hidden"),
      ],
    })),
  };
}

const isBlank = (node: Node) => node.type === "text" && !node.value?.trim();
const wrap = (children: Node[], className: string): Node => ({
  type: "element",
  tagName: "span",
  properties: { className },
  children,
});

function readEvent(item: Node) {
  const parts = item.children?.filter((child) => !isBlank(child)) ?? [];
  // With empty lines between the items, Markdown makes paragraphs of them.
  const isParagraph = parts.length === 1 && parts[0].tagName === "p";
  const [link, ...text] = isParagraph
    ? (parts[0].children ?? []).filter((child) => !isBlank(child))
    : parts;
  // Some write the link in bold.
  const found = link?.tagName === "strong" ? link.children?.[0] : link;
  const ids = readStory(found?.properties?.href as string | undefined);
  if (ids?.length !== 1 || text.some(({ tagName }) => tagName === "ul" || tagName === "ol"))
    return undefined;
  const [first, ...rest] = text;
  return {
    id: ids[0],
    title: found?.children ?? [],
    text:
      first?.type === "text"
        ? [{ ...first, value: first.value?.replace(/^[\s:.,–—-]+/u, "") }, ...rest]
        : text,
  };
}
