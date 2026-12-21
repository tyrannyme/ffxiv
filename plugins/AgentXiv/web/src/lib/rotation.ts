/** A skill or a potion, from the game's files. */
type Thing = {
  name: string;
  picture?: string;
  /** It goes between two weaponskills or spells. */
  isAbility?: boolean;
  cast?: number;
  recast?: number;
  does?: string;
};
type SavedStep = {
  /** A key of `things`. */
  thing?: string;
  /** Something the player chooses in the moment, such as "Filler". */
  any?: string;
  /** Seconds before the pull. */
  before?: number;
  note?: string;
};

/** An opener or a rotation. `Game/Rotations/RotationTools.cs` makes it. */
export type Rotation = {
  job: { name: string; picture: string };
  level: number;
  patch?: string;
  source?: string;
  parts: { name: string; note?: string; repeats?: boolean; steps: SavedStep[] }[];
  things: Record<string, Thing>;
};
export type Step = Thing & { isChoice?: boolean; before?: string; note?: string };

/** The rotation that an address in an answer stands for: `/rotation/0a1b2c3d4e`. */
export function readRotation(href: string | undefined) {
  const [, id, inline] = /^\/rotation\/([0-9a-f]{10})(\/inline)?$/u.exec(href ?? "") ?? [];
  return id ? { id, isInline: inline !== undefined } : undefined;
}

/** Weaponskills and spells wait for each other this long, and every player knows that. */
const SHARED = 2.5;

const seconds = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 });

/** Every step with what the game says about it. `pull` is how many come before the fight starts. */
export function layOut({ steps }: Rotation["parts"][number], things: Rotation["things"]) {
  const row = steps.map(({ any, before, note, thing }): Step => {
    const known = thing ? things[thing] : undefined;
    return {
      ...(known ?? { isChoice: true, name: any ?? "" }),
      before: before === undefined ? undefined : `${seconds.format(-before)} s`,
      note,
    };
  });
  const pull = row.findLastIndex(({ before }) => before !== undefined) + 1;
  return { hasAbilities: row.some(({ isAbility }) => isAbility), pull, row };
}

/** "Grade 4 Gemdraught of Strength" is wider than anything else in the row, and the grade says little. */
export const shortenName = (name: string) => name.replace(/^Grade \d+ /u, "");

/** "Between two others, every 60 s". */
export function describeTiming({ cast, isAbility, isChoice, recast, does }: Step) {
  if (isChoice || !does) return "";
  const parts = [
    isAbility ? "between two others" : "",
    cast ? `${seconds.format(cast)} s cast` : "",
    recast && recast !== SHARED ? `every ${seconds.format(recast)} s` : "",
  ].filter(Boolean);
  const words = parts.join(", ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
