import { ExternalLinkIcon } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { AbilityCastBar } from "./ability-cast-bar";
import { sectionCards, sectionLead } from "./authoring";
import { CardCues, CueSign } from "./cues";
import { cardLabel, roleLabel } from "./helpers";
import { RevealQuestion } from "./reveal-question";
import type { EncounterGuide, GuideCard, GuideSection, PlayerRole } from "./types";

/** One boss: the thing to do first, what else to recognise, and the rest for who asks. */
export function FightSurface({ boss, role }: Readonly<{ boss: GuideSection; role?: PlayerRole }>) {
  const lead = sectionLead(boss);
  const support = sectionCards(boss, "support");
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <section aria-labelledby={`fight-${boss.id}`} className="raid-callout-stage">
        <header className="raid-callout-identity">
          <CueSign className="size-5" />
          <h2
            className="min-w-0 truncate text-sm font-medium tracking-tight text-muted-foreground"
            id={`fight-${boss.id}`}
          >
            {boss.name}
          </h2>
        </header>

        <article className="raid-callout-lead">
          <CardCues cues={lead.cues} large />
          <div className="max-w-[42rem] min-w-0">
            <p aria-atomic="true" aria-live="polite" className="raid-callout-command text-balance">
              {lead.command}
            </p>
            {lead.castBar ? <AbilityCastBar {...lead.castBar} /> : null}
            {lead.see ? <p className="raid-callout-see text-pretty">{lead.see}</p> : null}
            {!lead.castBar && cardLabel(lead) ? (
              <p className="raid-callout-mechanic truncate">{cardLabel(lead)}</p>
            ) : null}
          </div>
        </article>
        <div aria-hidden="true" className="raid-callout-quiet" />

        {support.length > 0 ? (
          <aside aria-label="Other mechanics" className="raid-callout-dock">
            {support.map((card) => (
              <SupportRow card={card} key={card.id} />
            ))}
          </aside>
        ) : null}
        <MoreGuidance boss={boss} lead={lead} role={role} />
      </section>
    </div>
  );
}

function SupportRow({ card }: Readonly<{ card: GuideCard }>) {
  const about = [card.castBar ? undefined : cardLabel(card), card.see].filter(Boolean).join(" · ");
  return (
    <article className="raid-callout-support">
      <CardCues cues={card.cues} />
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug font-medium tracking-tight">{card.command}</p>
        {card.castBar ? <AbilityCastBar {...card.castBar} compact /> : null}
        {about ? <p className="mt-0.5 text-xs text-pretty text-muted-foreground">{about}</p> : null}
      </div>
    </article>
  );
}

function MoreGuidance({
  boss,
  lead,
  role,
}: Readonly<{ boss: GuideSection; lead: GuideCard; role?: PlayerRole }>) {
  const rest = boss.cards.filter(
    (card) =>
      card !== lead && (card.placement === "reference" || card.detail || noteFor(card, role)),
  );
  if (!lead.detail && !noteFor(lead, role) && rest.length === 0) return null;
  return (
    <details className="raid-callout-more">
      <summary className="raid-callout-more-summary">
        More guidance
        <span aria-hidden="true" className="raid-reference-chevron ms-auto" />
      </summary>
      <div className="raid-callout-more-body">
        {lead.detail ? <p>{lead.detail}</p> : null}
        <RoleNote card={lead} role={role} />
        {rest.map((card) => (
          <section className="raid-callout-expanded-card" key={card.id}>
            <p className="font-medium text-foreground">{card.command}</p>
            {card.detail ? <p>{card.detail}</p> : null}
            <RoleNote card={card} role={role} />
          </section>
        ))}
      </div>
    </details>
  );
}

const noteFor = (card: GuideCard, role?: PlayerRole) => (role ? card.roleNotes?.[role] : undefined);

function RoleNote({ card, role }: Readonly<{ card: GuideCard; role?: PlayerRole }>) {
  const note = noteFor(card, role);
  if (!note || !role) return null;
  return (
    <p className="flex items-start gap-2">
      <Badge variant="outline">{roleLabel(role)}</Badge>
      <span>{note}</span>
    </p>
  );
}

/** The whole run on one page, to read before it starts. */
export function PrepSurface({
  guide,
  isHidden,
  onOpenBoss,
  onReveal,
  role,
}: Readonly<{
  guide: EncounterGuide;
  isHidden: (bossId: string) => boolean;
  onOpenBoss: (bossId: string) => void;
  onReveal: () => void;
  role?: PlayerRole;
}>) {
  const [asking, setAsking] = useState<string>();
  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <div className="raid-prep-layout">
        <header className="mb-4">
          <p className="text-xs text-muted-foreground">Before you start</p>
          <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
            What matters
          </h2>
        </header>

        <ol className="raid-prep-list">
          {guide.sections.map((section) =>
            section.kind === "boss" && isHidden(section.id) ? (
              <li className="raid-prep-item" key={section.id}>
                <button
                  aria-label="Show a boss you haven’t met"
                  className="raid-prep-item-hit flex w-full items-center gap-3 text-left"
                  onClick={() => setAsking(section.id)}
                  type="button"
                >
                  <span aria-hidden="true" className="raid-panel-spoiler-mark" />
                  <span className="text-xs font-medium text-muted-foreground">???</span>
                </button>
              </li>
            ) : (
              <PrepRow key={section.id} onOpenBoss={onOpenBoss} role={role} section={section} />
            ),
          )}
        </ol>

        {asking ? (
          <RevealQuestion
            className="mt-4"
            onKeep={() => setAsking(undefined)}
            onReveal={() => {
              onReveal();
              onOpenBoss(asking);
            }}
          />
        ) : null}

        <GuideSources guide={guide} />
      </div>
    </div>
  );
}

function PrepRow({
  onOpenBoss,
  role,
  section,
}: Readonly<{
  onOpenBoss: (bossId: string) => void;
  role?: PlayerRole;
  section: GuideSection;
}>) {
  const lead = sectionLead(section);
  const isRisk = lead.type === "duty-note" && lead.severity === "wipe-risk";
  const isBoss = section.kind === "boss";
  const note = noteFor(lead, role);
  const body = (
    <>
      {isBoss || lead.cues?.length ? <CardCues cues={lead.cues} /> : null}
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
          <span className="text-foreground">{section.name}</span>
          {lead.type === "duty-note" ? (
            <Badge variant={isRisk ? "destructive" : "outline"}>{lead.when}</Badge>
          ) : null}
        </p>
        <p className="mt-1 text-lg leading-snug font-semibold tracking-tight">{lead.command}</p>
        {lead.see ? (
          <p className="mt-1.5 flex items-start gap-2 text-xs text-muted-foreground">
            <span aria-hidden="true" className="raid-hud-see-mark mt-1 shrink-0" />
            <span>{lead.see}</span>
          </p>
        ) : null}
        {note ? <p className="mt-2 text-xs text-muted-foreground">{note}</p> : null}
      </div>
    </>
  );
  return (
    <li className={cn("raid-prep-item", isRisk && "raid-guide-risk")}>
      {isBoss ? (
        <button
          className="raid-prep-item-hit flex w-full items-start gap-3 text-left"
          onClick={() => onOpenBoss(section.id)}
          type="button"
        >
          {body}
        </button>
      ) : (
        <div className="flex items-start gap-3">{body}</div>
      )}
    </li>
  );
}

function GuideSources({ guide }: Readonly<{ guide: EncounterGuide }>) {
  return (
    <footer className="mt-6 border-t border-border pt-3 text-xs text-muted-foreground">
      <p>
        {guide.reviewState === "reviewed"
          ? "A player checked this guide."
          : "An AI wrote this guide from the pages below, and no player has checked it yet."}
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
        {guide.sources.map((source) => (
          <li key={source.id}>
            <a
              className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:text-foreground hover:underline md:min-h-0"
              href={source.url}
              rel="noreferrer"
              target="_blank"
            >
              {source.title}
              <ExternalLinkIcon aria-hidden="true" className="size-3" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
