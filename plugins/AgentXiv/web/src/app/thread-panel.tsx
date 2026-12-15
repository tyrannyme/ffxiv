import {
  BrainIcon,
  CopyIcon,
  ExternalLinkIcon,
  PencilIcon,
  PinIcon,
  PinOffIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { OpenAiProviderIcon } from "@/components/provider-icons";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { api, type Chat, REASONING_LABELS } from "@/lib/api";
import { navigate, useSearch } from "@/lib/router";
import { APP_NAME } from "@/lib/app-name";
import { cn } from "@/lib/utils";
import { getThreadIcon } from "@/lib/thread-icons";
import { CharacterCard } from "./character-card";

const NOBODY: readonly string[] = [];

export const threadHref = (threadId: string) => `/?thread=${threadId}`;

export function ThreadPanel({
  activeThreadId,
  onCreateThread,
  onDeleteThread,
  onNavigate,
  onRenameThread,
  onToggleThreadPin,
  threads,
}: Readonly<{
  activeThreadId: string;
  onCreateThread: () => void;
  onDeleteThread: (thread: Chat) => void;
  onNavigate: () => void;
  onRenameThread: (thread: Chat) => void;
  onToggleThreadPin: (thread: Chat) => void;
  threads: readonly Chat[];
}>) {
  const [now, setNow] = useState(() => Date.now());
  const search = useSearch();
  const query = search.get("search") ?? "";
  const mentions = useMentions(query);
  const filteredThreads = useMemo(() => {
    const normalized = normalizeSearch(query);
    return normalized
      ? threads.filter(
          (thread) =>
            normalizeSearch(thread.title).includes(normalized) || mentions.includes(thread.id),
        )
      : threads;
  }, [mentions, query, threads]);
  const { pinnedThreads, recentThreads } = useMemo(
    () => ({
      pinnedThreads: filteredThreads.filter((thread) => thread.pinned),
      recentThreads: filteredThreads.filter((thread) => !thread.pinned),
    }),
    [filteredThreads],
  );

  const updateQuery = (nextQuery: string) => {
    const params = new URLSearchParams(search);
    if (nextQuery) params.set("search", nextQuery);
    else params.delete("search");
    navigate(`/?${params}`, { replace: true });
  };

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col">
      <Button
        aria-label="Start a new conversation"
        className="relative isolate h-12 w-full overflow-hidden rounded-none border-x-0 border-t-0 border-b-border px-4 hover:bg-sidebar-accent hover:text-brand-highlight"
        onClick={onCreateThread}
        type="button"
        variant="ghost"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-linear-to-r from-transparent via-brand/20 to-transparent opacity-0 transition-[translate,opacity] duration-500 ease-out group-hover/button:translate-x-[400%] group-hover/button:opacity-100 motion-reduce:hidden"
        />
        <span className="relative flex min-w-0 items-center gap-2">
          <img alt="" height={20} src="/favicon.png" width={20} />
          <span className="truncate text-sm font-medium tracking-tight" translate="no">
            {APP_NAME}
          </span>
        </span>
        <PlusIcon aria-hidden="true" className="relative" data-icon="inline-end" />
      </Button>

      <div className="flex h-9 shrink-0 items-center px-3">
        <h2 className="text-sm font-medium">Chats</h2>
      </div>

      <div className="shrink-0 px-2 pb-2">
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search conversations"
            autoComplete="off"
            name="conversation-search"
            onChange={(event) => updateQuery(event.currentTarget.value)}
            placeholder="Search conversations…"
            type="search"
            value={query}
          />
          {query ? (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                aria-label="Clear conversation search"
                onClick={() => updateQuery("")}
                size="icon-xs"
              >
                <XIcon aria-hidden="true" />
              </InputGroupButton>
            </InputGroupAddon>
          ) : null}
        </InputGroup>
      </div>

      <ScrollArea className="min-h-0 flex-1 px-2 pb-2">
        <nav aria-label="Conversations" className="flex flex-col gap-2">
          {filteredThreads.length === 0 && query ? (
            <Empty className="min-h-40 p-4">
              <EmptyHeader>
                <EmptyTitle>No conversations found</EmptyTitle>
                <EmptyDescription>Try other words.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : pinnedThreads.length > 0 ? (
            <>
              <ThreadGroup
                activeThreadId={activeThreadId}
                label="Pinned"
                now={now}
                onDeleteThread={onDeleteThread}
                onNavigate={onNavigate}
                onRenameThread={onRenameThread}
                onToggleThreadPin={onToggleThreadPin}
                threads={pinnedThreads}
              />
              {recentThreads.length > 0 ? (
                <>
                  <Separator className="mx-2 w-auto" />
                  <ThreadGroup
                    activeThreadId={activeThreadId}
                    label="Recent"
                    now={now}
                    onDeleteThread={onDeleteThread}
                    onNavigate={onNavigate}
                    onRenameThread={onRenameThread}
                    onToggleThreadPin={onToggleThreadPin}
                    threads={recentThreads}
                  />
                </>
              ) : null}
            </>
          ) : (
            <ThreadList
              activeThreadId={activeThreadId}
              now={now}
              onDeleteThread={onDeleteThread}
              onNavigate={onNavigate}
              onRenameThread={onRenameThread}
              onToggleThreadPin={onToggleThreadPin}
              threads={recentThreads}
            />
          )}
        </nav>
      </ScrollArea>
      <CharacterCard />
    </div>
  );
}

/** The chats in which somebody said it. The titles are searched here, at once. */
function useMentions(query: string) {
  const [found, setFound] = useState<{ ids: string[]; query: string }>({ ids: [], query: "" });
  useEffect(() => {
    if (!query.trim()) return undefined;
    const timer = window.setTimeout(() => {
      api<string[]>("GET", `/api/search?q=${encodeURIComponent(query)}`)
        .then((ids) => setFound({ ids, query }))
        .catch(() => undefined);
    }, 200);
    return () => window.clearTimeout(timer);
  }, [query]);
  return found.query === query ? found.ids : NOBODY;
}

type ThreadListProps = Readonly<{
  activeThreadId: string;
  now: number;
  onDeleteThread: (thread: Chat) => void;
  onNavigate: () => void;
  onRenameThread: (thread: Chat) => void;
  onToggleThreadPin: (thread: Chat) => void;
  threads: readonly Chat[];
}>;

function ThreadGroup({ label, ...props }: ThreadListProps & Readonly<{ label: string }>) {
  return (
    <section aria-label={`${label} conversations`} className="flex flex-col gap-1">
      <h3 className="flex h-7 items-center px-2 text-xs font-medium text-muted-foreground">
        {label}
      </h3>
      <ThreadList {...props} />
    </section>
  );
}

function ThreadList({
  activeThreadId,
  now,
  onDeleteThread,
  onNavigate,
  onRenameThread,
  onToggleThreadPin,
  threads,
}: ThreadListProps) {
  return (
    <ul className="flex flex-col gap-0.5">
      {threads.map((thread) => (
        <ThreadListItem
          active={thread.id === activeThreadId}
          href={threadHref(thread.id)}
          key={thread.id}
          onDelete={() => onDeleteThread(thread)}
          onNavigate={() => {
            navigate(threadHref(thread.id));
            onNavigate();
          }}
          onRename={() => onRenameThread(thread)}
          onTogglePin={() => onToggleThreadPin(thread)}
          now={now}
          thread={thread}
        />
      ))}
    </ul>
  );
}

function ThreadListItem({
  active,
  href,
  onDelete,
  onNavigate,
  onRename,
  onTogglePin,
  now,
  thread,
}: Readonly<{
  active: boolean;
  href: string;
  onDelete: () => void;
  onNavigate: () => void;
  onRename: () => void;
  onTogglePin: () => void;
  now: number;
  thread: Chat;
}>) {
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(new URL(href, window.location.href).href);
      toast.success("Conversation link copied.");
    } catch {
      toast.error("Couldn’t copy the conversation link.");
    }
  };

  return (
    <li
      className="relative [contain-intrinsic-size:auto_36px] [content-visibility:auto]"
      data-slot="thread-item"
    >
      <ContextMenu>
        <ContextMenuTrigger className="group/thread relative block">
          <HoverCard>
            <HoverCardTrigger
              delay={450}
              render={
                <a
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-9 min-w-0 items-center gap-2 rounded-lg pr-9 pl-2 text-sm transition-colors hover:bg-sidebar-accent hover:transition-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
                    active &&
                      "bg-sidebar-accent text-sidebar-accent-foreground hover:transition-colors",
                  )}
                  href={href}
                  onClick={(event) => {
                    // Let the browser open it in a new tab or window when asked to.
                    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                    event.preventDefault();
                    onNavigate();
                  }}
                >
                  <img
                    alt=""
                    className="size-5 shrink-0 rounded-sm"
                    height={20}
                    src={getThreadIcon(thread.icon)}
                    width={20}
                  />
                  <span className="thread-title-marquee min-w-0 flex-1">
                    <span className="thread-title-marquee-content">{thread.title}</span>
                  </span>
                  {thread.pinned ? (
                    <PinIcon aria-hidden="true" className="size-3 shrink-0 text-muted-foreground" />
                  ) : null}
                  <time
                    className="absolute top-1/2 right-2 hidden -translate-y-1/2 text-xs text-muted-foreground tabular-nums transition-opacity md:block md:group-hover/thread:opacity-0 md:group-hover/thread:transition-none md:group-focus-within/thread:opacity-0 md:group-focus-within/thread:transition-none"
                    dateTime={thread.updatedAt}
                    title={formatFullDate(thread.updatedAt)}
                  >
                    {formatRelativeTime(thread.updatedAt, now)}
                  </time>
                </a>
              }
            />
            <ThreadHoverPanel thread={thread} />
          </HoverCard>
          <Button
            aria-label={`Delete ${thread.title}`}
            className="absolute inset-y-0 right-1 my-auto opacity-70 transition-opacity md:opacity-0 md:group-hover/thread:opacity-100 md:group-hover/thread:transition-none md:focus-visible:opacity-100 md:group-focus-within/thread:opacity-100 md:group-focus-within/thread:transition-none"
            onClick={onDelete}
            size="icon-sm"
            variant="ghost"
          >
            <Trash2Icon aria-hidden="true" />
          </Button>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-52">
          <ContextMenuGroup>
            <ContextMenuItem onClick={onRename}>
              <PencilIcon aria-hidden="true" />
              Rename…
            </ContextMenuItem>
            <ContextMenuItem onClick={onTogglePin}>
              {thread.pinned ? <PinOffIcon aria-hidden="true" /> : <PinIcon aria-hidden="true" />}
              {thread.pinned ? "Unpin conversation" : "Pin conversation"}
            </ContextMenuItem>
            <ContextMenuItem render={<a href={href} target="_blank" />}>
              <ExternalLinkIcon aria-hidden="true" />
              Open in new tab
            </ContextMenuItem>
            <ContextMenuItem onClick={() => void copyLink()}>
              <CopyIcon aria-hidden="true" />
              Copy conversation link
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem onClick={onDelete} variant="destructive">
              <Trash2Icon aria-hidden="true" />
              Delete conversation
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </li>
  );
}

function normalizeSearch(value: string) {
  return value.normalize("NFKD").toLocaleLowerCase();
}

const compactNumberFormatter = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 });
const fullDateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeStyle: "short",
});

function formatRelativeTime(updatedAt: string, now: number) {
  const timestamp = Date.parse(updatedAt);
  if (!Number.isFinite(timestamp)) return "";

  const elapsed = Math.max(0, now - timestamp);
  const minute = 60_000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;
  const year = 365 * day;

  if (elapsed < minute) return "now";
  if (elapsed < hour) return `${compactNumberFormatter.format(Math.floor(elapsed / minute))}m`;
  if (elapsed < day) return `${compactNumberFormatter.format(Math.floor(elapsed / hour))}h`;
  if (elapsed < week) return `${compactNumberFormatter.format(Math.floor(elapsed / day))}d`;
  if (elapsed < month) return `${compactNumberFormatter.format(Math.floor(elapsed / week))}w`;
  if (elapsed < year) return `${compactNumberFormatter.format(Math.floor(elapsed / month))}mo`;
  return `${compactNumberFormatter.format(Math.floor(elapsed / year))}y`;
}

function formatFullDate(updatedAt: string) {
  const timestamp = Date.parse(updatedAt);
  return Number.isFinite(timestamp) ? fullDateFormatter.format(timestamp) : undefined;
}

function ThreadHoverPanel({ thread }: Readonly<{ thread: Chat }>) {
  return (
    <HoverCardContent align="start" alignOffset={-2} className="w-60" side="right" sideOffset={6}>
      <p className="break-words font-medium">{thread.title}</p>
      <div className="mt-2 flex flex-col gap-1.5 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <img alt="" height={14} src="/favicon.png" width={14} />
          <span translate="no">{APP_NAME}</span>
        </span>
        {thread.model ? (
          <>
            {" "}
            <span className="flex items-center gap-2">
              <OpenAiProviderIcon className="size-3.5" />
              <span>{thread.model}</span>
            </span>
            <span className="flex items-center gap-2">
              <BrainIcon aria-hidden="true" className="size-3.5" />
              <span>{REASONING_LABELS[thread.reasoning]} reasoning</span>
            </span>
          </>
        ) : null}
      </div>
    </HoverCardContent>
  );
}
