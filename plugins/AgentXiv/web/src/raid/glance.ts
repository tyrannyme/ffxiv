import { cardLabel } from "./helpers";
import type { GuideCard, GuideScene, GuideSection, PlayerRole, SceneMark } from "./types";

/** One mechanic, said for one role. */
export type Mechanic = {
  id: string;
  name?: string;
  see?: string;
  do: string;
  say?: string;
  deadly: boolean;
  /** There are words for exactly this role. */
  mine: boolean;
  /** The AI found it on a single page, and nobody else says so. */
  unsure: boolean;
  scene?: GuideScene;
};

/** In a picture with a tank in it, the tank is you when you are one. */
function place(scene: GuideScene | undefined, role?: PlayerRole): GuideScene | undefined {
  if (role !== "tank" || !scene?.marks.some((mark) => mark.kind === "tank")) return scene;
  const marks = scene.marks.flatMap((mark): SceneMark[] => {
    if (mark.kind === "tank") return [{ ...mark, kind: "you", label: undefined }];
    return [mark.kind === "you" ? { ...mark, kind: "ally" } : mark];
  });
  return { ...scene, marks };
}

/** Without a glance, the card's own fields say the same in more words. */
export function describe(card: GuideCard, role?: PlayerRole, cast?: number): Mechanic {
  const { glance } = card;
  const name = cardLabel(card);
  const unsure = card.trust.facts === "unverified";
  if (!glance) {
    const note = role && card.roleNotes?.[role];
    return {
      id: card.id,
      name,
      see: card.see,
      do: card.command,
      say: note ?? card.detail,
      deadly: card.placement === "lead",
      mine: Boolean(note),
      unsure,
    };
  }
  const version =
    cast === undefined
      ? undefined
      : glance.cases?.find((candidate) => candidate.casts.includes(cast));
  const said = version ?? glance;
  const own = role && said.roles?.[role];
  return {
    id: card.id,
    name,
    see: said.see,
    do: own?.do ?? said.do,
    say: own?.say ?? said.say,
    deadly: glance.deadly ?? false,
    mine: Boolean(role && (glance.roles?.[role] || glance.job === role)),
    unsure,
    scene: place(version ? version.scene : glance.scene, role),
  };
}

/**
 * What to know before the pull: at most three things that kill, and what this role does. When nothing is known to
 * kill, what the boss does first.
 */
export function briefing(boss: GuideSection, role?: PlayerRole) {
  const all = boss.cards.map((card) => describe(card, role));
  const deadly = all.filter((mechanic) => mechanic.deadly);
  const kills = deadly.length > 0;
  const main = (kills ? deadly : all.filter((mechanic) => !mechanic.mine)).slice(0, 3);
  const mine = all.filter((mechanic) => mechanic.mine && !main.includes(mechanic)).slice(0, 2);
  return { kills, main, mine };
}
