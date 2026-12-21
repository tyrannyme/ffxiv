import { readClosest } from "./closest";
import { readDiary } from "./diary";
import { readDuty } from "./duty";
import { linkPhrases, type Node, type Phrase } from "./link-phrases";
import { readGoal } from "./goals";
import { readOutfit } from "./outfit";
import { readParties } from "./parties";
import { readReminder } from "./reminders";
import { readRotation } from "./rotation";
import { hasContent } from "./gather-list";
import { gatherStory, readStory } from "./story";
import { gatherUnlocks, readUnlock, readUnlocks } from "./unlock";

/** From `/api/items`: the number, the icon, the item level when it is worn, its place in `kinds`, and whether something else has its name. */
export type ItemList = {
  kinds: string[];
  items: Record<string, [id: number, icon: number, level: number, kind: number, isShared: number]>;
};
export type KnownItem = {
  id: number;
  name: string;
  picture: string;
  itemLevel?: number;
  kind?: string;
  /** A job, a duty, an attack or an enemy has the same name. */
  isShared: boolean;
};

const WORD = /[^\s,;:!?()[\]{}"“”/]+/gu;
/** Without the end of a possessive or a plural: "9 Allagan Tomestones of Poetics". */
const simplify = (name: string) =>
  (name.replace(/’/gu, "'").match(WORD) ?? []).map((word) => word.replace(/(?:'s|s'?)?\.?$/u, ""));

/** Every item of the game by name. */
export class Items {
  private readonly known = new Map<string, KnownItem>();
  private readonly byId = new Map<number, KnownItem>();
  /** How many words the longest name has that starts with this one. */
  private readonly longest = new Map<string, number>();

  constructor({ items, kinds }: ItemList) {
    for (const [name, [id, icon, level, kind, isShared]] of Object.entries(items)) {
      const item: KnownItem = {
        id,
        isShared: isShared === 1,
        itemLevel: level || undefined,
        kind: kinds[kind] || undefined,
        name,
        picture: `/game/icon/${icon}.png`,
      };
      const words = simplify(name);
      const key = words.join(" ");
      this.byId.set(id, item);
      // Where two names only differ in this, the first is the one that players know.
      if (!this.known.has(key)) this.known.set(key, item);
      const [first = ""] = words;
      this.longest.set(first, Math.max(this.longest.get(first) ?? 0, words.length));
    }
  }

  find(nameOrId: string | number) {
    return typeof nameOrId === "number"
      ? this.byId.get(nameOrId)
      : this.known.get(simplify(nameOrId).join(" "));
  }

  /** The names in a text. One word alone, such as "Potion" or "Ring", is too often something else. */
  findAll(text: string) {
    const found: { item: KnownItem; start: number; end: number }[] = [];
    const words = [...text.matchAll(WORD)];
    const simple = words.map(([word]) => simplify(word)[0] ?? "");
    for (let at = 0; at < words.length; at++) {
      const most = Math.min(this.longest.get(simple[at]) ?? 0, words.length - at);
      for (let count = most; count >= 2; count--) {
        const item = this.known.get(simple.slice(at, at + count).join(" "));
        const start = words[at].index;
        const last = words[at + count - 1];
        const end = last.index + last[0].replace(/(?:\.|(?<!s)['’]s)+$/u, "").length;
        // A comma or a bracket in the middle isn't in any name.
        if (!item || item.isShared || !/^[^,;:!?()[\]{}"“”/]+$/u.test(text.slice(start, end)))
          continue;
        found.push({ end, item, start });
        at += count - 1;
        break;
      }
    }
    return found;
  }
}

/** An item in the middle of a text. `/item/<number>` alone in its paragraph is a card. */
const address = (item: KnownItem) => `/item/${item.id}/inline`;

/** The item that an address in an answer stands for, and whether it stands in a text. */
export function readItem(href: string | undefined) {
  const [, id, inline] = /^\/item\/(\d+)(\/inline)?$/u.exec(href ?? "") ?? [];
  return id ? { id, isInline: inline !== undefined } : undefined;
}

/** The recipe that an address in an answer stands for, and how many the player wants. */
export function readCraft(href: string | undefined) {
  const [, id, amount = "1"] = /^\/craft\/(\d+)(?:\/(\d{1,3}))?$/u.exec(href ?? "") ?? [];
  return id ? { amount: Math.max(1, Number(amount)), id } : undefined;
}

const isText = (node: Node) => node.type === "text";
const isInline = (node: Node) =>
  node.tagName === "a" && readItem(node.properties?.href as string)?.isInline === true;
/** What stands between the things in a list. */
const JOINT = /^\s*[,;]?\s*(?:(?:and|or|&)\s*)?$/u;

/** A rehype plugin that finds the items in an answer, and makes a list of three or more that follow each other. */
export function linkItems({ items }: { items?: Items }) {
  const link = linkPhrases((text): Phrase[] =>
    items
      ? items.findAll(text).map(({ end, item, start }) => ({ end, href: address(item), start }))
      : [],
  );
  return (tree: Node) => {
    markInline(tree);
    link(tree);
    makeRows(tree);
  };
}

const isCard = (node: Node) => {
  const href = node.properties?.href as string | undefined;
  return (
    node.tagName === "a" &&
    [
      readItem,
      readClosest,
      readCraft,
      readDiary,
      readDuty,
      readGoal,
      readOutfit,
      readParties,
      readReminder,
      readRotation,
      readUnlock,
      readUnlocks,
      readStory,
    ].some((read) => read(href))
  );
};

/** The AI often leaves out the empty line above a card. Then the card is on a line of its own, but in the paragraph of the words. */
function freeCards(node: Node): Node[] {
  if (node.tagName !== "p" || !node.children?.some(isCard)) return [node];
  const lines: Node[][] = [[]];
  for (const child of node.children) {
    if (child.tagName === "br") lines.push([]);
    else if (child.type === "text")
      for (const [index, value] of (child.value ?? "").split("\n").entries()) {
        if (index > 0) lines.push([]);
        if (value) lines.at(-1)?.push({ ...child, value });
      }
    else lines.at(-1)?.push(child);
  }
  const isAlone = (line: Node[]) => {
    const [first, ...more] = line.filter(hasContent);
    return first !== undefined && !more.length && isCard(first);
  };
  const full = lines.filter((line) => line.some(hasContent));
  if (full.length < 2 || !full.some(isAlone)) return [node];

  const parts: Node[] = [];
  let words: Node[] | undefined;
  for (const line of full) {
    if (isAlone(line)) {
      parts.push({ ...node, children: line.filter(hasContent) });
      words = undefined;
    } else if (words) {
      words.push({ type: "element", tagName: "br", properties: {}, children: [] }, ...line);
    } else {
      words = [...line];
      parts.push({ ...node, children: words });
    }
  }
  return parts;
}

/** Only a link that the AI put on a line of its own becomes a card. */
function markInline(node: Node) {
  const isAlone = node.tagName === "p" && node.children?.filter(hasContent).length === 1;
  node.children = node.children
    ?.flatMap(freeCards)
    .map((child) => gatherStory(child) ?? gatherUnlocks(child) ?? child);
  for (const child of node.children ?? []) {
    // In the middle of a sentence an event is only its words.
    if (
      child.tagName === "a" &&
      node.tagName &&
      readStory(child.properties?.href as string) &&
      child.children?.[0]?.tagName !== "span"
    )
      Object.assign(child, { tagName: "span", properties: {} });
    const href = child.properties?.href as string | undefined;
    const item = child.tagName === "a" ? readItem(href) : undefined;
    const craft = child.tagName === "a" ? readCraft(href) : undefined;
    const id = item?.id ?? craft?.id;
    const closest = child.tagName === "a" ? readClosest(href) : undefined;
    const reminder = child.tagName === "a" ? readReminder(href) : undefined;
    const day = child.tagName === "a" ? readDiary(href) : undefined;
    const duty = child.tagName === "a" ? readDuty(href) : undefined;
    const goal = child.tagName === "a" ? readGoal(href) : undefined;
    const outfit = child.tagName === "a" ? readOutfit(href) : undefined;
    const parties = child.tagName === "a" ? readParties(href) : undefined;
    const rotation = child.tagName === "a" ? readRotation(href) : undefined;
    const unlock = child.tagName === "a" ? readUnlock(href) : undefined;
    if (id && !isAlone) child.properties = { ...child.properties, href: `/item/${id}/inline` };
    else if (day && !isAlone)
      child.properties = { ...child.properties, href: `/diary/${day.id}/inline` };
    else if (duty && !isAlone)
      child.properties = { ...child.properties, href: `/duty/${duty.id}/inline` };
    else if (goal && !isAlone)
      child.properties = { ...child.properties, href: `/goal/${goal.id}/inline` };
    else if (closest && !isAlone)
      child.properties = { ...child.properties, href: `/closest/${closest.id}/inline` };
    else if (reminder && !isAlone)
      child.properties = { ...child.properties, href: `/reminder/${reminder.id}/inline` };
    else if (outfit && !isAlone)
      child.properties = { ...child.properties, href: `/outfit/${outfit.id}/inline` };
    else if (rotation && !isAlone)
      child.properties = { ...child.properties, href: `/rotation/${rotation.id}/inline` };
    else if (parties && !isAlone)
      child.properties = { ...child.properties, href: `/parties/${parties.id}/inline` };
    else if (unlock && !isAlone)
      child.properties = {
        ...child.properties,
        href: `/unlock/${unlock.kind}/${unlock.id}/inline`,
      };
    else markInline(child);
  }
}

function makeRows(node: Node) {
  const { children } = node;
  if (!children) return;
  for (let start = 0; start < children.length; start++) {
    if (!isInline(children[start])) {
      makeRows(children[start]);
      continue;
    }
    let last = start;
    while (
      children[last + 2] &&
      isText(children[last + 1]) &&
      JOINT.test(children[last + 1].value ?? "") &&
      isInline(children[last + 2])
    )
      last += 2;
    if (last - start < 4) {
      start = last;
      continue;
    }
    const row = children.slice(start, last + 1).map((child) =>
      // Whoever copies the text or has it read out still needs the commas.
      isText(child)
        ? {
            children: [child],
            properties: { className: ["sr-only"] },
            tagName: "span",
            type: "element",
          }
        : child,
    );
    const next = children[last + 1];
    // The list ends the line, so the dot after it would stand alone.
    if (next && isText(next)) next.value = next.value?.replace(/^\s*[.,;]\s*/u, "");
    children.splice(start, row.length, {
      children: row,
      properties: { className: ["item-row"] },
      tagName: "span",
      type: "element",
    });
  }
}
