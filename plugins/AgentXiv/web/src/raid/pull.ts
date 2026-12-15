import type { Cast, Now } from "./game";
import { normalize, starts } from "./tracking";
import type { GuideCard, GuideSection } from "./types";

/** A mechanic stays up for a moment after its cast, because that is often when it hits. */
const HOLD_MS = 3_000;
/** The least of that when another cast already waits. */
const SHORT_HOLD_MS = 800;
/** An enemy that stays targeted is news for this long. After that it's just there. */
const NEWS_MS = 6_000;
/** The boss was nearly dead, and nobody has seen it since. */
const DOWN_MS = 6_000;

export type Active = {
  cardId: string;
  /** The action, or nothing when an enemy to target is what it's about. */
  action?: number;
  startedAt: number;
  elapsed: number;
  total?: number;
  until: number;
};

/** One try at one boss. */
export type Pull = {
  bossId: string;
  engaged: boolean;
  down: boolean;
  dead: boolean;
  /** The player died in this try, so a boss at full health is a new try and not a new phase. */
  died: boolean;
  health: number;
  sawBossAt: number;
  active?: Active;
  /** Another mechanic that is being cast at the same time. */
  alsoId?: string;
  /** Cards in the order they came. */
  seen: readonly string[];
  /** The same for the try before this one, which tells what comes next. */
  before: readonly string[];
  /** The card the last try ended on, until this one is under way. */
  endedOn?: string;
};

export const newPull = (bossId: string, before: readonly string[] = []): Pull => ({
  bossId,
  engaged: false,
  down: false,
  dead: false,
  died: false,
  health: 1,
  sawBossAt: 0,
  seen: [],
  before,
});

export const isNews = (active: Active, at: number) =>
  active.action !== undefined || at - active.startedAt < NEWS_MS;

const abilitiesOf = ({ castBar }: GuideCard) =>
  castBar
    ? [
        castBar.abilityName,
        ...(castBar.alternateAbilityNames ?? []),
        ...(castBar.followupAbilityNames ?? []),
      ]
    : [];

const actionsOf = (card: GuideCard) => [
  ...(("castActionIds" in card && card.castActionIds) || []),
  ...(card.glance?.cases?.flatMap((version) => version.casts) ?? []),
];

/** As a name, with its capitals, so that "Fire" isn't found in "fire". Most names of one short word are just words. */
function isNamedIn(text: string, action: string) {
  const at = action.length > 3 ? text.indexOf(action) : -1;
  return at >= 0 && !/\w/.test(text[at - 1] ?? "") && !/\w/.test(text[at + action.length] ?? "");
}

/**
 * The card a cast belongs to: by the number of its action, then the name of its cast bar, then the card's own name.
 * Many cards have neither number nor cast bar. Those also count when the cast is named in what the player sees. The
 * others don't, because they name casts that aren't theirs, and a wrong card is worse than none.
 */
export function findCard(boss: GuideSection, cast: Pick<Cast, "action" | "actionId">) {
  const name = normalize(cast.action);
  const byNumber = boss.cards.find((card) => actionsOf(card).includes(cast.actionId));
  if (byNumber || name === "") return byNumber;
  return (
    boss.cards.find((card) =>
      abilitiesOf(card).some((ability) => ability && normalize(ability) === name),
    ) ??
    boss.cards.find((card) => {
      const own = ("mechanicName" in card && card.mechanicName) || "";
      // "Dark II / Soul Douse" is one card for both.
      return [own, ...own.split(/[/→+]/)].some((part) => normalize(part) === name);
    }) ??
    boss.cards.find(
      (card) =>
        actionsOf(card).length === 0 && !card.castBar && isNamedIn(card.see ?? "", cast.action),
    )
  );
}

type Found = { card: GuideCard; action: number; elapsed: number; total: number };

/** What is being cast, the first to end first. Several helpers with the same action are one. */
function findCasts(boss: GuideSection, casts: readonly Cast[], isFighting: boolean): Found[] {
  const found = new Map<number, Found>();
  for (const cast of casts) {
    const isBoss = starts(boss, { casts: [], target: { ...cast, castActionId: null } });
    // On the way to the boss, other enemies can cast something with the same name.
    if (!isFighting && !isBoss) continue;
    const card = findCard(boss, cast);
    const other = found.get(cast.actionId);
    if (card && (!other || cast.total - cast.elapsed < other.total - other.elapsed))
      found.set(cast.actionId, {
        card,
        action: cast.actionId,
        elapsed: cast.elapsed * 1000,
        total: cast.total * 1000,
      });
  }
  return [...found.values()].toSorted((a, b) => a.total - a.elapsed - (b.total - b.elapsed));
}

/** A mechanic can be an enemy to target, such as Titan's Heart. A phase of the guide then knows its name. */
function findTargetCard(boss: GuideSection, { casts, target }: Now) {
  if (!target || starts(boss, { casts, target })) return undefined;
  const name = normalize(target.name);
  return boss.cards.find((card) => {
    const own = "mechanicName" in card && card.mechanicName ? normalize(card.mechanicName) : "";
    return (
      own === name ||
      (own !== "" &&
        boss.watch?.phases?.some(
          (phase) =>
            normalize(phase.name) === own &&
            phase.enterWhen.some(
              (trigger) =>
                trigger.type === "target" &&
                trigger.names?.some((candidate) => normalize(candidate) === name),
            ),
        ))
    );
  });
}

/**
 * Follows a boss from one look at the game to the next. The casts decide: the player often has no target, so
 * losing it changes nothing.
 */
export function follow(pull: Pull, boss: GuideSection, now: Now): Pull {
  const { at, target } = now;
  const dead = now.dead ?? false;
  const isBoss = Boolean(target && starts(boss, { casts: [], target }));
  const health = isBoss && target?.maxHp ? (target.hp ?? 0) / target.maxHp : undefined;
  const isNewTry = pull.died && !dead && health !== undefined && health > 0.999;
  const last = isNewTry
    ? {
        ...newPull(pull.bossId, pull.seen.length >= pull.before.length ? pull.seen : pull.before),
        endedOn: pull.seen.at(-1),
      }
    : pull;
  const casts = findCasts(boss, now.casts, last.engaged || isBoss);
  const next: Pull = {
    ...last,
    dead,
    died: last.died || (dead && last.engaged),
    engaged: last.engaged || isBoss || casts.length > 0,
    health: health ?? last.health,
    sawBossAt: isBoss || casts.length > 0 ? at : last.sawBossAt,
    alsoId: undefined,
  };
  next.down =
    !isBoss &&
    casts.length === 0 &&
    (last.down || (next.engaged && next.health < 0.05 && at - next.sawBossAt > DOWN_MS));
  if (next.health < 0.97) next.endedOn = undefined;

  const { active } = last;
  const isEnding = active && !casts.some((cast) => cast.action === active.action);
  if (isEnding && active.total && casts.length > 0 && at < active.until - HOLD_MS + SHORT_HOLD_MS) {
    next.alsoId = casts[0].card.id;
    return next;
  }

  const targetCard = findTargetCard(boss, now);
  if (casts.length > 0) {
    const [{ action, card, elapsed, total }] = casts;
    const isSame =
      active?.action === action && active.cardId === card.id && elapsed + 500 >= active.elapsed;
    next.active = {
      cardId: card.id,
      action,
      startedAt: isSame ? active.startedAt : at - elapsed,
      elapsed,
      total,
      until: at + total - elapsed + HOLD_MS,
    };
    next.alsoId = casts.find((cast) => cast.card.id !== card.id)?.card.id;
  } else if (active && active.total && at <= active.until) {
    return next;
  } else if (targetCard) {
    const isSame = active?.cardId === targetCard.id && !active.total;
    next.active = {
      cardId: targetCard.id,
      startedAt: isSame ? active.startedAt : at,
      elapsed: 0,
      until: at + HOLD_MS,
    };
  } else {
    next.active = active && at <= active.until ? active : undefined;
    return next;
  }
  next.endedOn = undefined;
  if (next.seen.at(-1) !== next.active.cardId) next.seen = [...next.seen, next.active.cardId];
  return next;
}

/** The card after the last one, when the try before this one went the same way up to here. */
export const comingUp = (pull: Pull) =>
  pull.seen.every((id, index) => pull.before[index] === id)
    ? pull.before[pull.seen.length]
    : undefined;
