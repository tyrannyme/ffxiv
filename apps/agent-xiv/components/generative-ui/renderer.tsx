"use client";

import { Renderer, JSONUIProvider, defineRegistry, type Spec } from "@json-render/react";
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  CheckCircle2Icon,
  CircleIcon,
  Clock3Icon,
  ExternalLinkIcon,
  InfoIcon,
} from "lucide-react";
import { type ReactNode, useId } from "react";

import { FfxivIcon } from "@/components/generative-ui/ffxiv-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress, ProgressLabel } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { generativeUiCatalog, type GenerativeUiSpec } from "@/lib/generative-ui/catalog";
import { cn } from "@/lib/utils";

const statusLabels = {
  neutral: "Neutral",
  positive: "Positive",
  warning: "Warning",
  negative: "Negative",
} as const;

const timelineStatus = {
  complete: { Icon: CheckCircle2Icon, label: "Complete" },
  current: { Icon: Clock3Icon, label: "Current" },
  upcoming: { Icon: CircleIcon, label: "Upcoming" },
  warning: { Icon: AlertTriangleIcon, label: "Warning" },
} as const;

const progressStatus = {
  complete: { Icon: CheckCircle2Icon, label: "Complete" },
  current: { Icon: Clock3Icon, label: "Current" },
  available: { Icon: CircleIcon, label: "Available" },
  locked: { Icon: CircleIcon, label: "Locked" },
} as const;

const acquisitionLabels = {
  vendor: "Vendor",
  trade: "Trade",
  duty: "Duty",
  quest: "Quest",
  craft: "Craft",
  gather: "Gather",
  drop: "Drop",
  other: "Other",
} as const;

const calloutStatus = {
  info: { Icon: InfoIcon, label: "Info" },
  success: { Icon: CheckCircle2Icon, label: "Success" },
  warning: { Icon: AlertTriangleIcon, label: "Warning" },
  danger: { Icon: AlertCircleIcon, label: "Danger" },
} as const;

const EMPTY_STATE = {};
const GIL_ICON_ASSET_ID = "game:65002";

const { registry } = defineRegistry(generativeUiCatalog, {
  components: {
    Column: ({ props, children }) => (
      <div
        className={cn(
          "flex min-w-0 flex-col",
          props.gap === "compact" && "gap-2",
          props.gap === "relaxed" && "gap-6",
          props.gap !== "compact" && props.gap !== "relaxed" && "gap-4",
        )}
      >
        {children}
      </div>
    ),
    Row: ({ props, children }) => (
      <div
        className={cn(
          "flex min-w-0 flex-col sm:flex-row sm:[&>*]:min-w-0 sm:[&>*]:flex-1",
          props.gap === "compact" && "gap-2",
          props.gap === "relaxed" && "gap-6",
          props.gap !== "compact" && props.gap !== "relaxed" && "gap-4",
          props.align === "start" && "sm:items-start",
          props.align === "center" && "sm:items-center",
          props.align === "stretch" && "sm:items-stretch",
        )}
      >
        {children}
      </div>
    ),
    Flow: ({ props, children }) => (
      <div
        className={cn(
          "flex min-w-0 flex-col",
          props.gap === "compact" && "gap-2",
          props.gap === "relaxed" && "gap-6",
          props.gap !== "compact" && props.gap !== "relaxed" && "gap-4",
        )}
      >
        {children}
      </div>
    ),
    Grid: ({ props, children }) => (
      <div
        className={cn(
          "grid min-w-0 grid-cols-1 gap-3",
          props.columns === "three" && "sm:grid-cols-2 lg:grid-cols-3",
          props.columns !== "three" && "sm:grid-cols-2",
        )}
      >
        {children}
      </div>
    ),
    Icon: ({ props }) => {
      if (props.presentation === "standalone") {
        return <FfxivIcon alt={props.label} assetId={props.assetId} size={props.size} />;
      }

      return (
        <div className="flex min-w-0 items-start gap-3">
          <FfxivIcon alt="" assetId={props.assetId} size={props.size} />
          <div className="flex min-w-0 flex-col gap-0.5 pt-0.5">
            <span className="break-words text-sm font-medium">{props.label}</span>
            {props.description ? (
              <span className="break-words text-pretty text-xs leading-5 text-muted-foreground">
                {props.description}
              </span>
            ) : null}
          </div>
        </div>
      );
    },
    Section: ({ props, children }) => (
      <section className="flex min-w-0 flex-col gap-3">
        <header className="flex flex-col gap-1">
          <h2 className="scroll-mt-16 text-balance text-base font-medium">{props.title}</h2>
          {props.description ? (
            <p className="max-w-prose text-pretty text-sm text-muted-foreground">
              {props.description}
            </p>
          ) : null}
        </header>
        {children}
      </section>
    ),
    VisualList: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-3">
        {props.title || props.subtitle ? (
          <header className="flex min-w-0 flex-col gap-1">
            {props.title ? (
              <h2 className="text-balance text-base font-medium">{props.title}</h2>
            ) : null}
            {props.subtitle ? (
              <p className="max-w-prose text-pretty text-sm leading-5 text-muted-foreground">
                {props.subtitle}
              </p>
            ) : null}
          </header>
        ) : null}
        <div
          className={cn(
            "min-w-0",
            props.layout === "list"
              ? "flex flex-col divide-y divide-border"
              : "grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-2.5",
          )}
        >
          {props.items.map((item) => (
            <article
              className={cn(
                "flex min-w-0 items-start gap-3",
                props.layout === "list"
                  ? "py-3 first:pt-0 last:pb-0"
                  : "rounded-lg bg-card p-3 ring-1 ring-foreground/10",
              )}
              key={`${item.title}-${item.icon.assetId}`}
            >
              <FfxivIcon alt="" assetId={item.icon.assetId} size="medium" />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-0.5">
                <div className="flex min-w-0 flex-wrap items-start justify-between gap-1.5">
                  <h3 className="break-words text-sm font-medium leading-5">{item.title}</h3>
                  {item.meta ? (
                    <span className="text-xs text-muted-foreground tabular-nums">{item.meta}</span>
                  ) : null}
                </div>
                {item.description ? (
                  <p className="break-words text-pretty text-xs leading-5 text-muted-foreground">
                    {item.description}
                  </p>
                ) : null}
                {item.facts.length > 0 ? (
                  <dl className="mt-0.5 flex min-w-0 flex-col gap-1 text-xs">
                    {item.facts.map((fact) => (
                      <div className="flex min-w-0 justify-between gap-3" key={fact.label}>
                        <dt className="text-muted-foreground">{fact.label}</dt>
                        <dd className="min-w-0 break-words text-right font-medium tabular-nums">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {item.badges.length > 0 ? (
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {item.badges.map((badge) => (
                      <Badge
                        key={badge.label}
                        variant={badge.status === "negative" ? "destructive" : "outline"}
                      >
                        <MetricStatusIcon status={badge.status} />
                        {badge.label}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    ),
    AbilityGuide: ({ props }) => {
      const legacyItems = (
        props as typeof props & {
          items?: Array<{
            icon: { assetId: string };
            name: string;
            note: string | null;
            purpose: string;
            timing: string | null;
          }>;
        }
      ).items;
      const entries =
        props.entries ??
        legacyItems?.map((item) => ({
          cooldown: null,
          description: item.purpose,
          duration: null,
          icon: item.icon,
          notes: null,
          purpose: null,
          role: null,
          title: item.name,
          watchFor: item.note,
          when: null,
          whenToPress: item.timing,
        })) ??
        [];

      return (
        <section className="flex min-w-0 flex-col gap-3">
          <header className="flex min-w-0 flex-col gap-1">
            <h2 className="text-balance text-base font-medium">{props.title}</h2>
            {props.subtitle ? (
              <p className="max-w-prose text-pretty text-sm leading-5 text-muted-foreground">
                {props.subtitle}
              </p>
            ) : null}
          </header>
          <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-2.5">
            {entries.map((item) => (
              <article
                className="flex min-w-0 items-start gap-3 rounded-lg bg-card p-3 ring-1 ring-foreground/10"
                key={`${item.title}-${item.icon.assetId}`}
              >
                <FfxivIcon alt="" assetId={item.icon.assetId} size="medium" />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5 pt-0.5">
                  <div className="flex min-w-0 flex-wrap items-start justify-between gap-1.5">
                    <h3 className="break-words text-sm font-medium leading-5">{item.title}</h3>
                    {item.role ? <Badge variant="outline">{item.role}</Badge> : null}
                  </div>
                  <p className="break-words text-pretty text-xs leading-5 text-muted-foreground">
                    {item.description ?? item.purpose}
                  </p>
                  {item.cooldown || item.duration ? (
                    <dl className="flex min-w-0 flex-col gap-1 text-xs">
                      {item.cooldown ? (
                        <KeyValueRow label="Cooldown" value={item.cooldown} />
                      ) : null}
                      {item.duration ? (
                        <KeyValueRow label="Duration" value={item.duration} />
                      ) : null}
                    </dl>
                  ) : null}
                  {item.whenToPress || item.when ? (
                    <p className="flex min-w-0 flex-col gap-0.5 break-words text-xs leading-5">
                      <span className="font-medium">When to press</span>
                      <span className="text-pretty text-muted-foreground">
                        {item.whenToPress ?? item.when}
                      </span>
                    </p>
                  ) : null}
                  {item.watchFor || item.notes ? (
                    <p className="border-l-2 border-border pl-2 text-xs leading-5 text-muted-foreground">
                      {item.watchFor ?? item.notes}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    },
    Comparison: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-3">
        <header className="flex min-w-0 flex-col gap-1">
          <h2 className="text-balance text-base font-medium">{props.title}</h2>
          {props.subtitle ? (
            <p className="max-w-prose text-pretty text-sm leading-5 text-muted-foreground">
              {props.subtitle}
            </p>
          ) : null}
        </header>
        <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3">
          {props.options.map((option) => (
            <article
              className="flex min-w-0 flex-col gap-3 rounded-lg bg-card p-3.5 ring-1 ring-foreground/10"
              key={option.title}
            >
              <header className="flex min-w-0 items-start gap-3">
                {option.icon ? (
                  <FfxivIcon alt="" assetId={option.icon.assetId} size="medium" />
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <h3 className="break-words text-sm font-medium">{option.title}</h3>
                  {option.subtitle ? (
                    <span className="text-xs text-muted-foreground">{option.subtitle}</span>
                  ) : null}
                </div>
                {option.recommendation ? (
                  <Badge variant="outline">{option.recommendation}</Badge>
                ) : null}
              </header>
              <p className="break-words text-pretty text-xs leading-5 text-muted-foreground">
                {option.summary}
              </p>
              <dl className="flex min-w-0 flex-col gap-1.5 border-t pt-2.5 text-xs">
                {option.facts.map((fact) => (
                  <KeyValueRow key={fact.label} label={fact.label} value={fact.value} />
                ))}
              </dl>
              {option.advantages.length > 0 || option.tradeoffs.length > 0 ? (
                <div className="grid min-w-0 gap-2 text-xs sm:grid-cols-2">
                  {option.advantages.length > 0 ? (
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-medium">Good fit when</span>
                      <ul className="list-disc space-y-0.5 pl-4 text-muted-foreground">
                        {option.advantages.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {option.tradeoffs.length > 0 ? (
                    <div className="flex min-w-0 flex-col gap-1">
                      <span className="font-medium">Tradeoffs</span>
                      <ul className="list-disc space-y-0.5 pl-4 text-muted-foreground">
                        {option.tradeoffs.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>
    ),
    Steps: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-3">
        <header className="flex min-w-0 flex-col gap-1">
          <h2 className="text-balance text-base font-medium">{props.title}</h2>
          {props.subtitle ? (
            <p className="max-w-prose text-pretty text-sm leading-5 text-muted-foreground">
              {props.subtitle}
            </p>
          ) : null}
        </header>
        <ol className="flex min-w-0 flex-col">
          {props.items.map((item, index) => (
            <li
              className="grid min-w-0 grid-cols-[2rem_minmax(0,1fr)] gap-2.5"
              key={`${item.title}-${index}`}
            >
              <div className="flex flex-col items-center">
                {item.icon ? (
                  <FfxivIcon alt="" assetId={item.icon.assetId} size="small" />
                ) : (
                  <span className="flex size-7 items-center justify-center rounded-full bg-muted text-xs font-medium tabular-nums">
                    {index + 1}
                  </span>
                )}
                {index < props.items.length - 1 ? (
                  <span aria-hidden="true" className="my-1 min-h-5 w-px grow bg-border" />
                ) : null}
              </div>
              <div className="flex min-w-0 flex-col gap-0.5 pb-4 pt-0.5">
                <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-2">
                  <h3 className="break-words text-sm font-medium">{item.title}</h3>
                  {item.meta ? (
                    <span className="text-xs text-muted-foreground tabular-nums">{item.meta}</span>
                  ) : null}
                </div>
                <p className="break-words text-pretty text-sm leading-5 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    ),
    StatGroup: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-3">
        {props.title || props.description ? (
          <header className="flex min-w-0 flex-col gap-1">
            {props.title ? (
              <h2 className="text-balance text-base font-medium">{props.title}</h2>
            ) : null}
            {props.description ? (
              <p className="max-w-prose text-pretty text-sm leading-5 text-muted-foreground">
                {props.description}
              </p>
            ) : null}
          </header>
        ) : null}
        <dl className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-3">
          {props.items.map((item) => (
            <div
              className="flex min-w-0 flex-col gap-1 border-l-2 border-border pl-3"
              key={item.label}
            >
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd className="break-words text-xl font-medium tracking-tight tabular-nums">
                {item.value}
              </dd>
              {item.detail || item.status !== "neutral" ? (
                <span className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                  <MetricStatusIcon status={item.status} />
                  {item.detail}
                </span>
              ) : null}
            </div>
          ))}
        </dl>
      </section>
    ),
    ProgressTracker: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-3">
        <header className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-balance text-base font-medium">{props.title}</h2>
            {props.valueLabel ? (
              <span className="text-sm font-medium tabular-nums">{props.valueLabel}</span>
            ) : null}
          </div>
          {props.description ? (
            <p className="max-w-prose text-pretty text-sm leading-5 text-muted-foreground">
              {props.description}
            </p>
          ) : null}
        </header>
        {props.value !== null ? (
          <Progress value={props.value} aria-label={props.valueLabel ?? props.title} />
        ) : null}
        <ol className="flex min-w-0 flex-col gap-1">
          {props.milestones.map((milestone) => {
            const { Icon, label } = progressStatus[milestone.status];
            return (
              <li
                className="flex min-w-0 items-start gap-2.5 rounded-md py-1.5"
                key={milestone.title}
              >
                <Icon
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 size-4 shrink-0",
                    milestone.status === "locked" && "opacity-40",
                  )}
                />
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex min-w-0 flex-wrap justify-between gap-2">
                    <span className="break-words text-sm font-medium">{milestone.title}</span>
                    <span className="text-xs text-muted-foreground">{label}</span>
                  </div>
                  {milestone.detail ? (
                    <span className="break-words text-xs leading-5 text-muted-foreground">
                      {milestone.detail}
                    </span>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    ),
    MarketBoard: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-3">
        <header className="flex min-w-0 flex-wrap items-start justify-between gap-2">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h2 className="break-words text-base font-medium">{props.item}</h2>
            <span className="text-xs text-muted-foreground">{props.worldOrDc} market board</span>
          </div>
          <Badge variant={props.freshness === "very_stale" ? "destructive" : "outline"}>
            {props.freshness === "fresh"
              ? "Fresh"
              : props.freshness === "stale"
                ? "Stale"
                : "Very stale"}
          </Badge>
        </header>
        <dl className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-3">
          {props.summary.map((item) => (
            <div className="flex min-w-0 flex-col gap-0.5" key={item.label}>
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd className="break-words text-base font-medium tabular-nums">
                {isMarketPrice(item.value) ? <GilValue value={item.value} /> : item.value}
              </dd>
              {item.detail ? (
                <span className="break-words text-xs text-muted-foreground">{item.detail}</span>
              ) : null}
            </div>
          ))}
        </dl>
        {props.listings.length > 0 ? (
          <Table>
            <TableCaption>
              Cheapest listings · fetched {formatFetchedAt(props.fetchedAt)}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Unit</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Quality</TableHead>
                <TableHead>World</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {props.listings.map((listing, index) => (
                <TableRow key={`${listing.pricePerUnit}-${listing.world ?? ""}-${index}`}>
                  <TableCell className="font-medium tabular-nums">
                    <GilValue value={listing.pricePerUnit} />
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{listing.quantity}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    <GilValue className="justify-end" value={listing.total} />
                  </TableCell>
                  <TableCell>{listing.hq ? "HQ" : "NQ"}</TableCell>
                  <TableCell>{listing.world ?? props.worldOrDc}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <p className="text-sm text-muted-foreground">No current listings were returned.</p>
        )}
        <a
          className="inline-flex w-fit items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          href={props.sourceUrl}
          rel="noreferrer"
          target="_blank"
        >
          Open in Universalis
          <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
        </a>
      </section>
    ),
    AcquisitionGuide: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-3">
        <header className="flex min-w-0 flex-col gap-1">
          <h2 className="break-words text-base font-medium">{props.item}</h2>
          {props.description ? (
            <p className="max-w-prose text-pretty text-sm leading-5 text-muted-foreground">
              {props.description}
            </p>
          ) : null}
        </header>
        <ol className="flex min-w-0 flex-col divide-y divide-border">
          {props.paths.map((path, index) => (
            <li
              className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-3 py-3 first:pt-0 last:pb-0"
              key={`${path.title}-${index}`}
            >
              <Badge className="mt-0.5" variant="outline">
                {acquisitionLabels[path.type]}
              </Badge>
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="break-words text-sm font-medium">{path.title}</h3>
                <p className="break-words text-pretty text-xs leading-5 text-muted-foreground">
                  {path.detail}
                </p>
                {path.cost || path.location ? (
                  <div className="flex min-w-0 flex-wrap gap-x-4 gap-y-1 text-xs">
                    {path.cost ? (
                      <span>
                        <span className="text-muted-foreground">Cost </span>
                        {path.cost}
                      </span>
                    ) : null}
                    {path.location ? (
                      <span>
                        <span className="text-muted-foreground">Location </span>
                        {path.location}
                      </span>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        {props.warning ? (
          <Alert>
            <AlertTriangleIcon aria-hidden="true" />
            <AlertTitle>Before you go</AlertTitle>
            <AlertDescription>{props.warning}</AlertDescription>
          </Alert>
        ) : null}
        {props.sourceUrl ? (
          <a
            className="inline-flex w-fit items-center gap-1.5 text-xs font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={props.sourceUrl}
            rel="noreferrer"
            target="_blank"
          >
            Open source
            <ExternalLinkIcon aria-hidden="true" className="size-3.5" />
          </a>
        ) : null}
      </section>
    ),
    Card: ({ props, children }) => (
      <Card size={props.emphasis === "quiet" ? "sm" : "default"}>
        <CardHeader>
          <div className="flex min-w-0 items-start gap-3">
            {props.iconAssetId ? (
              <FfxivIcon alt="" assetId={props.iconAssetId} size="medium" />
            ) : null}
            <div className="flex min-w-0 flex-col gap-1">
              <CardTitle>{props.title}</CardTitle>
              {props.subtitle ? <CardDescription>{props.subtitle}</CardDescription> : null}
            </div>
          </div>
        </CardHeader>
        {children ? (
          <CardContent className="flex min-w-0 flex-col gap-3">{children}</CardContent>
        ) : null}
      </Card>
    ),
    Text: ({ props }) => (
      <p
        className={cn(
          "break-words text-pretty text-sm leading-6",
          props.tone === "muted" && "text-muted-foreground",
          props.style === "lead" && "text-base leading-7",
          props.style === "mono" && "font-mono text-xs",
        )}
      >
        {props.text}
      </p>
    ),
    Metric: ({ props }) => (
      <div className="flex min-w-0 flex-col gap-1 border-l-2 border-border pl-3">
        <span className="text-xs text-muted-foreground">{props.label}</span>
        <span className="break-words text-xl font-medium tracking-tight tabular-nums">
          {props.value}
        </span>
        <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
          <MetricStatusIcon status={props.status} />
          {props.detail ? <span className="break-words">{props.detail}</span> : null}
        </div>
      </div>
    ),
    Badge: ({ props }) => (
      <Badge variant={props.status === "negative" ? "destructive" : "outline"}>
        <MetricStatusIcon status={props.status} />
        {props.label}
      </Badge>
    ),
    Callout: ({ props }) => {
      const { Icon, label } = calloutStatus[props.status];
      return (
        <Alert variant={props.status === "danger" ? "destructive" : "default"}>
          <Icon aria-hidden="true" />
          <AlertTitle>
            <span className="sr-only">{label}: </span>
            {props.title}
          </AlertTitle>
          <AlertDescription>{props.description}</AlertDescription>
        </Alert>
      );
    },
    Progress: ({ props }) => (
      <div className="flex flex-col gap-1.5">
        <Progress value={props.value}>
          <ProgressLabel>{props.label}</ProgressLabel>
          <span className="ml-auto text-sm text-muted-foreground tabular-nums">
            {formatPercent(props.value)}
          </span>
        </Progress>
        {props.detail ? <p className="text-xs text-muted-foreground">{props.detail}</p> : null}
      </div>
    ),
    DataTable: ({ props }) => (
      <Table>
        {props.caption ? <TableCaption>{props.caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {props.columns.map((column) => (
              <TableHead
                className={cn(column.align === "end" && "text-right tabular-nums")}
                key={column.key}
              >
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {props.rows.map((row) => (
            <TableRow key={props.columns.map((column) => String(row[column.key])).join("|")}>
              {props.columns.map((column) => (
                <TableCell
                  className={cn(
                    "max-w-72 whitespace-normal",
                    column.align === "end" && "text-right tabular-nums",
                  )}
                  key={column.key}
                >
                  {formatCell(row[column.key])}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    ),
    BarChart: ({ props }) => {
      const max = Math.max(...props.items.map((item) => item.value), 1);
      return (
        <figure className="flex min-w-0 flex-col gap-3">
          <figcaption className="flex flex-col gap-0.5">
            <span className="font-medium">{props.title}</span>
            {props.description ? (
              <span className="text-xs text-muted-foreground">{props.description}</span>
            ) : null}
          </figcaption>
          <div className="flex flex-col gap-3">
            {props.items.map((item) => (
              <div
                className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1"
                key={item.label}
              >
                <span className="truncate text-xs">{item.label}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {item.displayValue}
                </span>
                <div className="col-span-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    aria-hidden="true"
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${Math.max(2, (item.value / max) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </figure>
      );
    },
    Timeline: ({ props }) => (
      <section className="flex flex-col gap-3">
        <h3 className="text-sm font-medium">{props.title}</h3>
        <ol className="flex flex-col">
          {props.items.map((item, index) => {
            const { Icon, label } = timelineStatus[item.status];
            return (
              <li
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-3"
                key={`${item.title}-${item.meta ?? item.description ?? ""}`}
              >
                <div className="flex flex-col items-center">
                  <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                  {index < props.items.length - 1 ? (
                    <span aria-hidden="true" className="my-1 min-h-6 w-px grow bg-border" />
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-col gap-1 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium">{item.title}</span>
                    <Badge variant="outline">{label}</Badge>
                  </div>
                  {item.meta ? (
                    <span className="text-xs text-muted-foreground tabular-nums">{item.meta}</span>
                  ) : null}
                  {item.description ? (
                    <p className="break-words text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    ),
    Checklist: GeneratedChecklist,
    KeyValue: ({ props }) => (
      <section className="flex min-w-0 flex-col gap-2">
        {props.title ? <h3 className="text-sm font-medium">{props.title}</h3> : null}
        <dl className="grid min-w-0 grid-cols-[minmax(7rem,auto)_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
          {props.items.map((item) => (
            <KeyValueRow key={item.label} label={item.label} value={item.value} />
          ))}
        </dl>
      </section>
    ),
    Links: ({ props }) => (
      <nav aria-label={props.title ?? "Related links"} className="flex min-w-0 flex-col gap-2">
        {props.title ? <h3 className="text-sm font-medium">{props.title}</h3> : null}
        <ul className="flex flex-col gap-1.5">
          {props.links.map((item) => (
            <li key={item.url}>
              <a
                className="group/link flex min-w-0 items-start gap-2 rounded-md py-1 text-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                href={item.url}
                rel="noreferrer"
                target="_blank"
              >
                <span className="flex min-w-0 flex-col">
                  <span className="break-words font-medium">{item.label}</span>
                  {item.description ? (
                    <span className="break-words text-xs text-muted-foreground">
                      {item.description}
                    </span>
                  ) : null}
                </span>
                <ExternalLinkIcon aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    ),
    GearLoadout: ({ props }) => (
      <Card>
        <CardHeader>
          <CardTitle>{props.title}</CardTitle>
          <CardDescription>
            {[props.job, props.itemLevel ? `Item level ${props.itemLevel}` : null, props.gcd]
              .filter(Boolean)
              .join(" · ")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableCaption>{props.title}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Slot</TableHead>
                <TableHead>Piece</TableHead>
                <TableHead className="text-right">iLvl</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {props.pieces.map((piece) => (
                <TableRow key={`${piece.slot}-${piece.name}`}>
                  <TableCell className="text-muted-foreground">{piece.slot}</TableCell>
                  <TableCell className="max-w-80 whitespace-normal">
                    <span className="font-medium">{piece.name}</span>
                    {piece.details ? (
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {piece.details}
                      </span>
                    ) : null}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {piece.itemLevel ?? "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    ),
    Divider: () => <Separator />,
  },
});

export function GenerativeUi({ spec }: Readonly<{ spec: GenerativeUiSpec }>) {
  return (
    <div className="my-1 w-full min-w-0" data-generative-ui="">
      <JSONUIProvider initialState={EMPTY_STATE} registry={registry}>
        <Renderer fallback={UnknownElement} registry={registry} spec={spec as Spec} />
      </JSONUIProvider>
    </div>
  );
}

function UnknownElement({ children }: Readonly<{ children?: ReactNode }>) {
  return (
    <Alert>
      <AlertTriangleIcon aria-hidden="true" />
      <AlertTitle>Some content couldn’t be displayed</AlertTitle>
      <AlertDescription>{children ?? "Try asking Agent XIV to present it again."}</AlertDescription>
    </Alert>
  );
}

function GeneratedChecklist({
  props,
}: Readonly<{
  props: {
    title: string;
    description: string | null;
    items: Array<{ label: string; detail: string | null; checked: boolean }>;
  };
}>) {
  const baseId = useId();
  return (
    <fieldset className="flex min-w-0 flex-col gap-3">
      <legend className="font-medium">{props.title}</legend>
      {props.description ? (
        <p className="-mt-2 text-xs text-muted-foreground">{props.description}</p>
      ) : null}
      <div className="flex flex-col gap-2.5">
        {props.items.map((item, index) => {
          const id = `${baseId}-check-${index}`;
          return (
            <label
              className="flex min-h-11 min-w-0 cursor-pointer items-start gap-3 py-1 sm:min-h-8"
              htmlFor={id}
              key={id}
            >
              <Checkbox defaultChecked={item.checked} id={id} />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="break-words text-sm">{item.label}</span>
                {item.detail ? (
                  <span className="break-words text-xs text-muted-foreground">{item.detail}</span>
                ) : null}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function MetricStatusIcon({ status }: Readonly<{ status: keyof typeof statusLabels }>) {
  if (status === "neutral") return null;
  const Icon =
    status === "positive" ? ArrowUpIcon : status === "negative" ? ArrowDownIcon : AlertTriangleIcon;
  return (
    <>
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      <span className="sr-only">{statusLabels[status]}: </span>
    </>
  );
}

function KeyValueRow({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="min-w-0 break-words text-right font-medium tabular-nums">{value}</dd>
    </>
  );
}

function GilValue({
  className,
  value,
}: Readonly<{
  className?: string;
  value: string;
}>) {
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap", className)}>
      <FfxivIcon alt="" assetId={GIL_ICON_ASSET_ID} size="tiny" />
      <span>{value}</span>
    </span>
  );
}

function isMarketPrice(value: string) {
  return /\bgil\b/i.test(value);
}

function formatPercent(value: number) {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 1, style: "percent" }).format(
    value / 100,
  );
}

function formatFetchedAt(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    day: "numeric",
    hour: "2-digit",
    hour12: false,
    minute: "2-digit",
    month: "short",
    timeZone: "UTC",
    timeZoneName: "short",
    year: "numeric",
  }).format(date);
}

function formatCell(value: string | number | boolean | null | undefined) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return new Intl.NumberFormat().format(value);
  return value;
}
