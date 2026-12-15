/** A spot on one of the game's maps, as the player reads it there. */
export type Spot = { zone: string; x: number; y: number };

/** What this needs to know of the nodes that Markdown becomes. */
type Node = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
};
type Match = { start: number; end: number; spot: Spot };

const LINE_TAGS = new Set(["p", "li", "td", "th", "h1", "h2", "h3", "h4", "h5", "h6"]);
const INLINE_TAGS = new Set(["strong", "b", "em", "i", "del", "u", "span", "a", "code", "br"]);
const CLOSED_TAGS = new Set(["a", "code", "pre"]);

const NUMBER = String.raw`~?(\d{1,2}(?:\.\d{1,2})?)`;
/** "X: 10.8, Y: 10.4" in the ways people write it, or "(10.8, 10.4)". */
const COORDINATES = new RegExp(
  String.raw`(?<![\p{L}\d])X\s*[:=]?\s*${NUMBER}\s*[,;/]?\s*Y\s*[:=]?\s*${NUMBER}(?![\d%])|(?<=\()\s*${NUMBER}\s*,\s*${NUMBER}\s*(?=\))`,
  "giu",
);
/** What can stand between a zone and its coordinates when they are one phrase. */
const JOINT = /^[\s,–—-]*(?:(?:at|around|near)\s+)?\(?$/iu;
const NAME = String.raw`(?<![\p{L}\d])(\p{Lu}[\p{L}'’-]*(?:\s+(?:(?:of|the)\s+)?\p{Lu}[\p{L}'’-]*)*)`;
const PERSON_IN = new RegExp(String.raw`${NAME}\s*,?\s+(?:(?:in|at)\s+)?(?:the\s+)?$`, "u");
/** These start a sentence and aren't a part of the name after them. */
const NOT_A_NAME =
  /^(?:(?:And|Ask|At|Check|Find|From|Go|In|Meet|Or|See|The|Then|Try|Use|Visit)(?:\s+|$))+/u;
/** Another place that isn't known, so the zone before it isn't where this is. */
const ELSEWHERE = /\b(?:in|at|to|near|inside)\s+(?:the\s+)?\p{Lu}/u;

const simplify = (name: string) =>
  name
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]/gu, "")
    .toLowerCase();

/** The zones that a flag can be put in, by name. */
export class Zones {
  private readonly known: ReadonlyMap<string, string>;
  private readonly pattern: RegExp | undefined;

  constructor(names: readonly string[]) {
    this.known = new Map(names.map((name) => [simplify(name), name]));
    const written = names
      .toSorted((a, b) => b.length - a.length)
      .map((name) =>
        name.replace(/[.*+?^${}()|[\]\\]/gu, String.raw`\$&`).replace(/['’]/gu, "['’]"),
      );
    if (written.length > 0)
      this.pattern = new RegExp(
        String.raw`(?<![\p{L}\d])(?:${written.join("|")})(?![\p{L}\d])`,
        "gu",
      );
  }

  /** The game's name of it, also from an address, where it has hyphens for its spaces. */
  find(name: string) {
    return this.known.get(simplify(name));
  }

  findAll(text: string) {
    if (!this.pattern) return [];
    return [...text.matchAll(this.pattern)].map((match) => ({
      name: this.find(match[0]) ?? match[0],
      start: match.index,
      end: match.index + match[0].length,
    }));
  }
}

/** The address of a place in an answer: `/flag/Old-Sharlayan/5.1/9.9`. */
export function flagAddress({ x, y, zone }: Spot) {
  return `/flag/${encodeURIComponent(zone.replace(/\s+/gu, "-"))}/${x}/${y}`;
}

/** The place that an address stands for. Without `zones` the game has to say whether there is such a zone. */
export function readFlag(href: string | undefined, zones?: Zones): Spot | "unknown" | undefined {
  const [, name, x, y] =
    /^\/flag\/([^/]+)\/(\d{1,2}(?:\.\d+)?)\/(\d{1,2}(?:\.\d+)?)$/u.exec(href ?? "") ?? [];
  if (!name) return href?.startsWith("/flag/") ? "unknown" : undefined;
  let written: string;
  try {
    written = decodeURIComponent(name);
  } catch {
    return "unknown";
  }
  const zone = zones ? zones.find(written) : written;
  return zone ? { zone, x: Number(x), y: Number(y) } : "unknown";
}

/** Two ways to write one spot can differ in the last digit. */
export function isSameSpot(a: Spot, b: Spot) {
  return (
    simplify(a.zone) === simplify(b.zone) &&
    Math.abs(a.x - b.x) < 0.25 &&
    Math.abs(a.y - b.y) < 0.25
  );
}

/** An address with a space isn't a link in Markdown, and the AI sometimes forgets that. */
export function repairFlagLinks(markdown: string) {
  return markdown.replace(/\]\(\/flag\/[^)\n]+\)/gu, (link) => link.replace(/ +/gu, "-"));
}

/** The AI's links that are buttons or cards on the page. Outside of it only their words make sense. */
export function removeAppLinks(markdown: string) {
  return repairFlagLinks(markdown).replace(
    /\[([^\]]+)\]\(\/(?:(?:teleport|item|time)\/\d+|flag\/[^)\s]+)\)/gu,
    "$1",
  );
}

const COORDINATES_IN_PHRASE = new RegExp(
  String.raw`(?:,?\s*\bat)?[\s,:–—-]*(?:\(\s*)?(?:${COORDINATES.source})(?:\s*\))?`,
  "giu",
);

export function removeCoordinates(text: string) {
  return text.replace(COORDINATES_IN_PHRASE, (match) =>
    match.includes(")") && !match.includes("(") ? ")" : "",
  );
}

/** So that a line never ends in the middle of them. */
export function keepCoordinatesTogether(text: string) {
  return text.replace(COORDINATES, (match) => match.replace(/ /gu, "\u00A0"));
}

/**
 * The words of a place without its coordinates, which the page shows in another way. There are none when only the
 * zone's name is left, as a list of eight spots in one zone couldn't be told apart.
 */
export function readPlaceName(text: string, zone: string) {
  const name = removeCoordinates(text)
    .replace(/^\s*,?\s*in\s+/u, "")
    .trim();
  return simplify(name) === simplify(zone) || simplify(name) === "" ? undefined : name;
}

/**
 * Finds the places in a line: the person, the zone and the coordinates as one phrase when they stand together, or else
 * only the coordinates. Coordinates without a zone that we know aren't a place.
 */
export function findPlaces(text: string, zones: Zones, zoneOfRow?: string): Match[] {
  const places: Match[] = [];
  const names = zones.findAll(text);
  let from = 0;
  for (const match of text.matchAll(COORDINATES)) {
    const x = Number(match[1] ?? match[3]);
    const y = Number(match[2] ?? match[4]);
    let start = match.index;
    let end = start + match[0].length;
    if (x < 1 || y < 1 || x > 44 || y > 44) continue;

    const before = names.findLast((name) => name.end <= start && name.start >= from);
    const after = names.find((name) => name.start >= end);
    let zone: string | undefined;
    if (before && JOINT.test(text.slice(before.end, start))) {
      zone = before.name;
      start = before.start;
      if (text[end] === ")" && text.slice(before.end, match.index).includes("(")) end++;
      const isInside = text[start - 1] === "(" && text[end] === ")";
      if (isInside) {
        start--;
        end++;
      }
      const person = PERSON_IN.exec(text.slice(from, start) + (isInside ? " " : ""));
      const lead = text.slice(from, start).trimEnd();
      // "Gridania, Old Sharlayan" are two places, and "in" says that the first one is a person or a thing in it.
      if (person?.[1] && (isInside || /[\s(](?:in|at)(?:\s+the)?$/u.test(lead))) {
        const name = person[1].replace(NOT_A_NAME, "");
        if (name) start = from + person.index + person[1].length - name.length;
      }
    } else {
      if (text[start - 1] === "(" && text[end] === ")") {
        start--;
        end++;
      }
      if (after && /^,?\s+in\s+(?:the\s+)?$/u.test(text.slice(end, after.start))) {
        zone = after.name;
        end = after.end;
      } else if (zoneOfRow) {
        zone = zoneOfRow;
      } else {
        const last = names.findLast((name) => name.end <= start);
        if (last && !ELSEWHERE.test(text.slice(last.end, start))) zone = last.name;
      }
    }
    if (!zone) continue;
    places.push({ end, spot: { x, y, zone }, start });
    from = end;
  }
  return places;
}

/** A rehype plugin that makes links of the places that the AI wrote without one. */
export function linkPlaces({ zones }: { zones: Zones }) {
  return (tree: Node) => visit(tree, zones);
}

function visit(node: Node, zones: Zones, zoneOfRow?: string) {
  if (!node.children || CLOSED_TAGS.has(node.tagName ?? "")) return;
  let row = zoneOfRow;
  if (node.tagName === "tr") {
    const names = new Set(
      zones.findAll(node.children.map(readText).join("\n")).map((zone) => zone.name),
    );
    row = names.size === 1 ? [...names][0] : undefined;
  }
  if (!LINE_TAGS.has(node.tagName ?? "")) {
    for (const child of node.children) visit(child, zones, row);
    return;
  }

  const children: Node[] = [];
  let line: Node[] = [];
  const finishLine = () => {
    const places = findPlaces(line.map(readText).join(""), zones, row);
    for (const place of places.toReversed()) line = wrap(line, place);
    children.push(...line);
    line = [];
  };
  for (const child of node.children) {
    if (child.type === "text" || INLINE_TAGS.has(child.tagName ?? "")) {
      line.push(child);
      continue;
    }
    finishLine();
    visit(child, zones, row);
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

function wrap(nodes: readonly Node[], { end, spot, start }: Match): Node[] {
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
        children: wrap(node.children ?? [], { end: end - at, spot, start: from }),
      });
    } else {
      inside.push(node);
    }
    at += text.length;
  }
  if (inside.length === 0) return [...before, ...after];
  return [
    ...before,
    { children: inside, properties: { href: flagAddress(spot) }, tagName: "a", type: "element" },
    ...after,
  ];
}
