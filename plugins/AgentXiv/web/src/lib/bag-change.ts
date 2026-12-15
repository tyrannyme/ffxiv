export type Spot = { page: number; x: number; y: number; amount: number };
export type BagItem = {
  name: string;
  picture: string;
  hq?: boolean;
  before: Spot;
  after: Spot;
  /** It went onto another stack. */
  joined?: boolean;
  /** It only moved to make room for something else. */
  madeRoom?: boolean;
};
export type BagPage = { name?: string; columns: number; rows: number };
type Reason = { name: string; reason: string };
/** What the AI moved in the player's bags, from `/api/inventory/changes/…`. */
export type BagChange = {
  id: string;
  pages: BagPage[];
  items: BagItem[];
  joined: number;
  /** Why it ended before everything had moved. */
  stopped?: string;
  leftOut?: Reason[];
  putBack: { count: number; done?: boolean; problem?: string; stays?: Reason[] };
};

/** A page and where it stands on the board, in slots. Its name has the row above it. */
export type PlacedPage = BagPage & { left: number; top: number };

export const isMoved = ({ after, before, joined }: BagItem) =>
  joined === true || after.page !== before.page || after.x !== before.x || after.y !== before.y;

/** Puts the pages next to each other as far as there is room, with one slot between them. */
export function placePages(pages: readonly BagPage[], room: number) {
  let left = 0;
  let top = 0;
  let rows = 0;
  let columns = 0;
  const placed = pages.map((page): PlacedPage => {
    if (left > 0 && left + page.columns > room) {
      left = 0;
      top = rows + 0.5;
    }
    const place = { ...page, left, top: top + (page.name ? 1 : 0) };
    left += page.columns + 1;
    rows = Math.max(rows, place.top + page.rows);
    columns = Math.max(columns, place.left + page.columns);
    return place;
  });
  return { columns, pages: placed, rows };
}

const count = (amount: number, one: string, many: string) =>
  amount === 1 ? one : `${amount} ${many}`;

export function describeChange({ items, joined }: BagChange) {
  const moved = items.filter((item) => isMoved(item) && !item.joined);
  const madeRoom = moved.filter((item) => item.madeRoom).length;
  return {
    more: [
      ...(madeRoom > 0 ? [`${count(madeRoom, "1 other", "others")} made room.`] : []),
      ...(joined > 0 ? [`${count(joined, "1 stack", "stacks")} went onto another one.`] : []),
    ].join(" "),
    title: `${count(moved.length - madeRoom, "1 thing", "things")} moved`,
  };
}
