"use client";

import { ExternalLinkIcon, SkullIcon } from "lucide-react";
import { useState } from "react";

import { GameImage } from "@/components/game-image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { sectionCards, sectionLead } from "@/lib/raid-mode/authoring";
import type { EncounterGuide, GuideCard, GuideSection, PlayerRole } from "@/lib/raid-mode/types";
import { cn } from "@/lib/utils";
import { RaidModeDiagram } from "../raid-mode-diagram";
import type { RaidEncounterTrackingState } from "../use-raid-encounter-tracking";
import { AbilityCastBar } from "./ability-cast-bar";
import { CueCluster } from "./cue-cluster";
import { cardLabel, roleLabel } from "./helpers";

export function FightSurface({
  encounter,
  playerJob,
  playerRole,
}: Readonly<{ encounter: GuideSection; playerJob?: string; playerRole?: PlayerRole }>) {
  const lead = sectionLead(encounter);
  const support = sectionCards(encounter, "support");
  const reference = sectionCards(encounter, "reference");

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <section aria-labelledby={`fight-${encounter.id}`} className="raid-callout-stage">
        <header className="raid-callout-identity">
          <GameImage
            alt=""
            className="size-6 object-contain opacity-80"
            fallback={
              <SkullIcon aria-hidden="true" className="size-6 shrink-0 p-1 text-muted-foreground" />
            }
            height={24}
            src="/icons/raid/actors/enemy1.png"
            width={24}
          />
          <h2
            className="min-w-0 truncate text-sm font-medium tracking-tight text-muted-foreground"
            id={`fight-${encounter.id}`}
          >
            {encounter.name}
          </h2>
        </header>

        <TellResponse card={lead} />
        <div aria-hidden="true" className="raid-callout-quiet" />

        {support.length > 0 ? (
          <aside aria-label="Other recognizable mechanics" className="raid-callout-dock">
            {support.map((card) => (
              <SupportRow card={card} key={card.id} />
            ))}
          </aside>
        ) : null}

        <MoreGuidance
          lead={lead}
          playerJob={playerJob}
          playerRole={playerRole}
          reference={reference}
          support={support}
        />
      </section>
    </div>
  );
}

function TellResponse({ card }: Readonly<{ card: GuideCard }>) {
  const label = cardLabel(card);

  return (
    <article className="raid-callout-lead">
      <CueCluster cues={card.cues} emphasis="lead" />
      <div className="min-w-0 max-w-[42rem]">
        <p aria-atomic="true" aria-live="polite" className="raid-callout-command text-balance">
          {card.command}
        </p>
        {card.castBar ? (
          <AbilityCastBar
            abilityName={card.castBar.abilityName}
            alternateAbilityNames={card.castBar.alternateAbilityNames}
            followupAbilityNames={card.castBar.followupAbilityNames}
          />
        ) : null}
        {card.see ? <p className="raid-callout-see text-pretty">{card.see}</p> : null}
        {!card.castBar && label ? <p className="raid-callout-mechanic truncate">{label}</p> : null}
      </div>
    </article>
  );
}

function SupportRow({ card }: Readonly<{ card: GuideCard }>) {
  const label = cardLabel(card);
  return (
    <article className="raid-callout-support">
      <CueCluster cues={card.cues} emphasis="support" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm leading-snug font-medium tracking-tight">{card.command}</p>
        {card.castBar ? (
          <AbilityCastBar
            abilityName={card.castBar.abilityName}
            alternateAbilityNames={card.castBar.alternateAbilityNames}
            followupAbilityNames={card.castBar.followupAbilityNames}
            compact
          />
        ) : null}
        {(!card.castBar && label) || card.see ? (
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {[card.castBar ? undefined : label, card.see].filter(Boolean).join(" · ")}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function MoreGuidance({
  lead,
  playerJob,
  playerRole,
  reference,
  support,
}: Readonly<{
  lead: GuideCard;
  playerJob?: string;
  playerRole?: PlayerRole;
  reference: readonly GuideCard[];
  support: readonly GuideCard[];
}>) {
  const leadRoleNote = playerRole ? lead.roleNotes?.[playerRole] : undefined;
  const expandedCards = [...support, ...reference].filter(
    (card) => card.detail || card.visual || (playerRole && card.roleNotes?.[playerRole]),
  );
  const hasMore = Boolean(
    lead.detail || lead.visual || leadRoleNote || reference.length > 0 || expandedCards.length > 0,
  );
  if (!hasMore) return null;

  return (
    <details className="raid-callout-more">
      <summary className="raid-callout-more-summary">
        More guidance
        <span aria-hidden="true" className="raid-reference-chevron ms-auto" />
      </summary>
      <div className="raid-callout-more-body">
        {lead.detail ? <p>{lead.detail}</p> : null}
        {leadRoleNote && playerRole ? (
          <p className="flex items-start gap-2">
            <Badge variant="outline">{roleLabel(playerRole)}</Badge>
            <span>{leadRoleNote}</span>
          </p>
        ) : null}
        {lead.visual ? (
          <div className="max-w-2xl">
            <RaidModeDiagram playerJob={playerJob} visual={lead.visual} />
          </div>
        ) : null}
        {expandedCards.map((card) => (
          <ExpandedGuidance
            card={card}
            key={card.id}
            playerJob={playerJob}
            playerRole={playerRole}
          />
        ))}
        {reference
          .filter((card) => !expandedCards.some((expanded) => expanded.id === card.id))
          .map((card) => (
            <ExpandedGuidance
              card={card}
              key={card.id}
              playerJob={playerJob}
              playerRole={playerRole}
            />
          ))}
      </div>
    </details>
  );
}

function ExpandedGuidance({
  card,
  playerJob,
  playerRole,
}: Readonly<{ card: GuideCard; playerJob?: string; playerRole?: PlayerRole }>) {
  const roleNote = playerRole ? card.roleNotes?.[playerRole] : undefined;
  return (
    <section className="raid-callout-expanded-card">
      <p className="font-medium text-foreground">{card.command}</p>
      {card.detail ? <p>{card.detail}</p> : null}
      {roleNote && playerRole ? (
        <p className="flex items-start gap-2">
          <Badge variant="outline">{roleLabel(playerRole)}</Badge>
          <span>{roleNote}</span>
        </p>
      ) : null}
      {card.visual ? <RaidModeDiagram playerJob={playerJob} visual={card.visual} /> : null}
    </section>
  );
}

export function PrepSurface({
  encountersVisible,
  guide,
  onRevealGuide,
  onSelectBoss,
  playerRole,
  tracking,
}: Readonly<{
  encountersVisible: boolean;
  guide: EncounterGuide;
  onRevealGuide: () => void;
  onSelectBoss: (encounterId: string) => void;
  playerRole?: PlayerRole;
  tracking?: RaidEncounterTrackingState;
}>) {
  const [revealCandidate, setRevealCandidate] = useState<GuideSection | null>(null);
  const seen = new Set(tracking?.seenEncounterIds ?? []);

  return (
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <div className="raid-prep-layout">
        <header className="mb-4">
          <p className="text-xs text-muted-foreground">Run briefing</p>
          <h2 className="mt-0.5 text-balance text-xl font-semibold tracking-tight sm:text-2xl">
            What matters
          </h2>
        </header>

        <ol className="raid-prep-list">
          {guide.sections.map((section) => {
            const spoilerHidden =
              !encountersVisible &&
              section.kind === "boss" &&
              !seen.has(section.id) &&
              section.id !== tracking?.currentEncounterId;
            return (
              <PrepRow
                key={section.id}
                onRevealRequest={() => setRevealCandidate(section)}
                onSelectBoss={onSelectBoss}
                playerRole={playerRole}
                section={section}
                spoilerHidden={spoilerHidden}
              />
            );
          })}
        </ol>

        {revealCandidate ? (
          <section aria-label="Reveal encounter guide" className="raid-tracker-reveal mt-4">
            <p className="text-sm text-pretty">
              You have not completed this duty on this character. Reveal its encounters and guide?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button
                onClick={() => {
                  onRevealGuide();
                  onSelectBoss(revealCandidate.id);
                  setRevealCandidate(null);
                }}
                size="sm"
                type="button"
              >
                Reveal guide
              </Button>
              <Button
                onClick={() => setRevealCandidate(null)}
                size="sm"
                type="button"
                variant="ghost"
              >
                Keep hidden
              </Button>
            </div>
          </section>
        ) : null}

        <details className="mt-6 border-t border-border pt-3 text-xs text-muted-foreground">
          <summary className="min-h-11 cursor-pointer list-none font-medium text-foreground marker:hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:min-h-6 [&::-webkit-details-marker]:hidden">
            Guide info
          </summary>
          <p className="mt-3">
            {guide.reviewState === "reviewed" ? "Reviewed" : "Unreviewed"} · {guide.variant} ·
            schema v{guide.schemaVersion}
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
        </details>
      </div>
    </div>
  );
}

function PrepRow({
  onRevealRequest,
  onSelectBoss,
  playerRole,
  section,
  spoilerHidden,
}: Readonly<{
  onRevealRequest: () => void;
  onSelectBoss: (encounterId: string) => void;
  playerRole?: PlayerRole;
  section: GuideSection;
  spoilerHidden: boolean;
}>) {
  const lead = sectionLead(section);
  const roleNote = playerRole ? lead.roleNotes?.[playerRole] : undefined;
  const isRisk = lead.type === "duty-note" && lead.severity === "wipe-risk";
  const interactive = section.kind === "boss";

  if (spoilerHidden) {
    return (
      <li className="raid-prep-item">
        <button
          aria-label="Reveal undiscovered encounter guide"
          className="raid-prep-item-hit flex w-full items-start gap-3 text-left"
          onClick={onRevealRequest}
          type="button"
        >
          <span aria-hidden="true" className="raid-panel-spoiler-mark mt-2" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-muted-foreground">???</p>
          </div>
        </button>
      </li>
    );
  }

  const body = (
    <>
      <CueCluster cues={lead.cues} emphasis="support" fallback={section.kind === "boss"} />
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
        {roleNote ? <p className="mt-2 text-xs text-muted-foreground">{roleNote}</p> : null}
      </div>
    </>
  );

  return (
    <li className={cn("raid-prep-item", isRisk && "raid-guide-risk")}>
      {interactive ? (
        <button
          className="raid-prep-item-hit flex w-full items-start gap-3 text-left"
          onClick={() => onSelectBoss(section.id)}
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
