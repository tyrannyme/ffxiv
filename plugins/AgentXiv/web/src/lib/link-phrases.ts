/** What this needs to know of the nodes that Markdown becomes. */
export type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};
export type Phrase = { start: number; end: number; href: string };
/** Finds the phrases in a line. `row` is all the text of the table row that it stands in. */
type Find = (text: string, row: string | undefined) => readonly Phrase[];

const LINE_TAGS = new Set(["p", "li", "td", "th", "h1", "h2", "h3", "h4", "h5", "h6"]);
const INLINE_TAGS = new Set(["strong", "b", "em", "i", "del", "u", "span", "a", "code", "br"]);
const CLOSED_TAGS = new Set(["a", "code", "pre"]);

/** A rehype plugin that makes links of what `find` knows. A phrase can go through bold words and the like. */
export function linkPhrases(find: Find) {
  return (tree: Node) => visit(tree, find);
}

function visit(node: Node, find: Find, row?: string) {
  if (!node.children || CLOSED_TAGS.has(node.tagName ?? "")) return;
  const text = node.tagName === "tr" ? node.children.map(readText).join("\n") : row;
  if (!LINE_TAGS.has(node.tagName ?? "")) {
    for (const child of node.children) visit(child, find, text);
    return;
  }

  const children: Node[] = [];
  let line: Node[] = [];
  const finishLine = () => {
    for (const phrase of find(line.map(readText).join(""), text).toReversed())
      line = wrap(line, phrase);
    children.push(...line);
    line = [];
  };
  for (const child of node.children) {
    if (child.type === "text" || INLINE_TAGS.has(child.tagName ?? "")) {
      line.push(child);
      continue;
    }
    finishLine();
    visit(child, find, text);
    children.push(child);
  }
  finishLine();
  node.children = children;
}

/** What is a link or code already keeps its length, and nothing is found in it. */
function readText(node: Node): string {
  const text = node.value ?? node.children?.map(readText).join("") ?? "";
  return CLOSED_TAGS.has(node.tagName ?? "") ? "￼".repeat(text.length) : text;
}

function wrap(nodes: readonly Node[], { end, href, start }: Phrase): Node[] {
  const before: Node[] = [];
  const inside: Node[] = [];
  const after: Node[] = [];
  let at = 0;
  for (const node of nodes) {
    const text = readText(node);
    const from = Math.max(0, start - at);
    const to = Math.min(text.length, end - at);
    if (to <= 0) (inside.length > 0 || at >= end ? after : before).push(node);
    else if (from >= text.length) before.push(node);
    else if (node.type === "text") {
      if (from > 0) before.push({ type: "text", value: text.slice(0, from) });
      inside.push({ type: "text", value: text.slice(from, to) });
      if (to < text.length) after.push({ type: "text", value: text.slice(to) });
    } else if (start > at && end < at + text.length) {
      // All of it is in here, with more words around it.
      before.push({
        ...node,
        children: wrap(node.children ?? [], { end: end - at, href, start: from }),
      });
    } else {
      inside.push(node);
    }
    at += text.length;
  }
  if (inside.length === 0) return [...before, ...after];
  return [
    ...before,
    { children: inside, properties: { href }, tagName: "a", type: "element" },
    ...after,
  ];
}
