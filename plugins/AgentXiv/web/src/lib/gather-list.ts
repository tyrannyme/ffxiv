import type { Node } from "./link-phrases";

/**
 * Makes one link of a list in which every item starts with a link that `read` knows. Its children are the titles and
 * what the AI says about each, for one card.
 */
export function gatherList(
  node: Node,
  read: (href: string | undefined) => string | undefined,
  address: (ids: string[]) => string,
  alsoAlone = false,
): Node | undefined {
  const items =
    node.tagName === "ul" || node.tagName === "ol"
      ? node.children?.filter((child) => child.tagName === "li")
      : alsoAlone && node.tagName === "p" && node.children?.filter(hasContent).length === 1
        ? [node]
        : undefined;
  const found = items?.map((item) => readListed(item, read)) ?? [];
  if (!found.length || !found.every((one) => one !== undefined)) return undefined;
  return {
    type: "element",
    tagName: "a",
    properties: { href: address(found.map(({ id }) => id)) },
    children: found.map(({ title, text }) => ({
      type: "element",
      tagName: "span",
      properties: {},
      children: [wrap(title, "listed-title"), wrap(text, "listed-text")],
    })),
  };
}

export const hasContent = (node: Node) => node.type !== "text" || !!node.value?.trim();

const wrap = (children: Node[], className: string): Node => ({
  type: "element",
  tagName: "span",
  properties: { className },
  children,
});

function readListed(item: Node, read: (href: string | undefined) => string | undefined) {
  const parts = item.children?.filter(hasContent) ?? [];
  // With empty lines between the items, Markdown makes paragraphs of them.
  const isParagraph = parts.length === 1 && parts[0].tagName === "p";
  const [link, ...text] = isParagraph ? (parts[0].children ?? []).filter(hasContent) : parts;
  // Some write the link in bold.
  const found = link?.tagName === "strong" ? link.children?.[0] : link;
  const id = read(found?.properties?.href as string | undefined);
  if (!id || text.some(({ tagName }) => tagName === "ul" || tagName === "ol")) return undefined;
  // A line break between the link and the words is one too many on a card.
  if (text[0]?.tagName === "br") text.shift();
  const [first, ...rest] = text;
  return {
    id,
    title: found?.children ?? [],
    text:
      first?.type === "text"
        ? [{ ...first, value: first.value?.replace(/^[\s:.,–—-]+/u, "") }, ...rest]
        : text,
  };
}
