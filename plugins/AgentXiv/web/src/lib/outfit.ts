export type OutfitPiece = {
  id: number;
  name: string;
  picture: string;
  /** Such as "in the glamour dresser". Missing when nobody could look. */
  where?: string;
  isMissing?: boolean;
  dyes?: { name: string; color: string }[];
};

export type Outfit = {
  /** From head to toe. */
  pieces: OutfitPiece[];
  /** What the dyes use up. */
  dyes?: { name: string; picture?: string; amount: number; have?: number }[];
};

const PIECE = String.raw`\d+(?:-\d+){0,2}`;
/** An outfit is its pieces and their dyes: `/outfit/3228-6-12.12035`. */
export const OUTFIT = String.raw`outfit\/${PIECE}(?:\.${PIECE}){0,11}`;
const LINK = new RegExp(String.raw`^\/${OUTFIT}(\/inline)?$`, "u");

/** The outfit that an address in an answer stands for. */
export function readOutfit(href: string | undefined) {
  const [address, inline] = LINK.exec(href ?? "") ?? [];
  return address ? { id: address.split("/")[2] ?? "", isInline: inline !== undefined } : undefined;
}

/** Where everything is that they own, when that is one place. Then the pieces don't have to say it. */
export function findOnePlace({ pieces }: Outfit) {
  const places = new Set(pieces.filter(({ isMissing }) => !isMissing).map(({ where }) => where));
  return places.size === 1 ? [...places][0] : undefined;
}

/** What the game did after a press on one of the card's buttons. */
export type Pressed = { shown?: true; filled?: true; notes?: string[]; problem?: string };

export function describePress({ filled, notes = [], problem, shown }: Pressed): string[] {
  if (problem) return [problem];
  if (shown) return ["It’s on you, in the game."];
  return filled ? ["It’s on the plate. If you like it, save it in the game.", ...notes] : [];
}
