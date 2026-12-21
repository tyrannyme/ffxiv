import {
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
import { type ReactNode, type Ref, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { api, type Chat, REASONING_LABELS } from "@/lib/api";
import { navigate, useSearch } from "@/lib/router";
import { getThreadIcon } from "@/lib/thread-icons";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { RAID_ICON } from "@/raid/raid-mode";
import { CharacterPortrait } from "./character-card";
import { GoalList } from "./goals";
import { ReminderList } from "./reminders";

const NOBODY: readonly string[] = [];

export const threadHref = (threadId: string) => `/?thread=${threadId}`;

type ThreadActions = Readonly<{
  onDeleteThread: (thread: Chat) => void;
  onNavigate: () => void;
  onRenameThread: (thread: Chat, title: string) => void;
  onToggleThreadPin: (thread: Chat) => void;
}>;

/** The player's character on top of their chats, like a friend at their side. */
export function ThreadPanel({
  account,
  activeThreadId,
  onCreateThread,
  runningThreads,
  searchRef,
  threads,
  ...actions
}: ThreadActions &
  Readonly<{
    account: ReactNode;
    activeThreadId: string;
    onCreateThread: () => void;
    runningThreads: readonly string[];
    searchRef?: Ref<HTMLInputElement>;
    threads: readonly Chat[];
  }>) {
  const [now, setNow] = useState(() => Date.now());
  const search = useSearch();
  const query = search.get("search") ?? "";
  const mentions = useMentions(query);
  const found = useMemo(() => {
    const normalized = normalizeSearch(query);
    return normalized
      ? threads.filter(
          (thread) =>
            normalizeSearch(thread.title).includes(normalized) || mentions.includes(thread.id),
        )
      : threads;
  }, [mentions, query, threads]);
  const pinned = found.filter((thread) => thread.pinned);
  const recent = found.filter((thread) => !thread.pinned);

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

  const list = (shown: readonly Chat[]) => (
    <ul className="flex flex-col gap-px">
      {shown.map((thread) => (
        <ThreadListItem
          active={thread.id === activeThreadId}
          isRunning={runningThreads.includes(thread.id)}
          key={thread.id}
          now={now}
          thread={thread}
          {...actions}
        />
      ))}
    </ul>
  );

  return (
    <div className="flex min-h-0 w-full flex-1 flex-col gap-2.5 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <CharacterPortrait />
      <GoalList />
      <ReminderList />

      <Button
        className="h-10 w-full shrink-0 justify-start px-3 text-base font-semibold"
        onClick={onCreateThread}
        title="New chat (Ctrl+Shift+O)"
        type="button"
      >
        <PlusIcon aria-hidden="true" data-icon="inline-start" />
        New chat
      </Button>

      <label className="group/search flex h-9 shrink-0 cursor-text items-center gap-2 rounded-lg px-2.5 text-muted-foreground focus-within:bg-sidebar-accent focus-within:text-foreground hover:bg-sidebar-accent">
        <SearchIcon aria-hidden="true" className="size-4 shrink-0" />
        <input
          aria-label="Search your chats"
          autoComplete="off"
          className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          name="conversation-search"
          onChange={(event) => updateQuery(event.currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key !== "Escape") return;
            updateQuery("");
            event.currentTarget.blur();
          }}
          placeholder="Search your chats"
          ref={searchRef}
          type="search"
          value={query}
        />
        {query ? (
          <Button
            aria-label="Clear the search"
            className="-me-1.5"
            onClick={() => updateQuery("")}
            size="icon-xs"
            type="button"
            variant="ghost"
          >
            <XIcon aria-hidden="true" />
          </Button>
        ) : null}
      </label>

      <ScrollArea className="-mx-1 min-h-0 flex-1 px-1">
        <nav aria-label="Your chats" className="flex flex-col gap-2">
          {found.length === 0 && query ? (
            <p className="px-2.5 py-2 text-sm text-muted-foreground">No chat mentions that.</p>
          ) : null}
          {pinned.length > 0 ? (
            <section aria-label="Pinned chats">
              <h3 className="px-2.5 pb-1 text-sm text-muted-foreground">Pinned</h3>
              {list(pinned)}
            </section>
          ) : null}
          {recent.length > 0 ? list(recent) : null}
        </nav>
      </ScrollArea>

      <div className="flex shrink-0 items-center gap-1.5">
        <a
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "h-10 flex-1 justify-start gap-2.5 px-2.5 text-base font-semibold",
          )}
          href="/?mode=raid"
        >
          <GamePicture className="size-6" src={RAID_ICON} />
          Raid Mode
        </a>
        {account}
      </div>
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

function ThreadListItem({
  active,
  isRunning,
  now,
  onDeleteThread,
  onNavigate,
  onRenameThread,
  onToggleThreadPin,
  thread,
}: ThreadActions & Readonly<{ active: boolean; isRunning: boolean; now: number; thread: Chat }>) {
  const [renaming, setRenaming] = useState(false);
  const href = threadHref(thread.id);
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(new URL(href, window.location.href).href);
      toast.success("Link copied.");
    } catch {
      toast.error("Your browser wouldn’t copy it. Open the chat and take its address.");
    }
  };

  if (renaming) {
    return (
      <li>
        <RenameField
          onDone={(title) => {
            setRenaming(false);
            if (title && title !== thread.title) onRenameThread(thread, title);
          }}
          title={thread.title}
        />
      </li>
    );
  }

  return (
    <li
      className="relative [contain-intrinsic-size:auto_38px] [content-visibility:auto]"
      data-slot="thread-item"
    >
      <ContextMenu>
        <ContextMenuTrigger className="group/thread relative block">
          <HoverCard>
            <HoverCardTrigger
              delay={600}
              render={
                <a
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-9 min-w-0 items-center gap-2.5 rounded-lg pr-10 pl-2.5 text-[0.95rem] outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset",
                    active && "bg-sidebar-accent font-semibold",
                  )}
                  href={href}
                  onClick={(event) => {
                    // Let the browser open it in a new tab or window when asked to.
                    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                    event.preventDefault();
                    navigate(href);
                    onNavigate();
                  }}
                  onDoubleClick={() => setRenaming(true)}
                  onKeyDown={(event) => {
                    if (event.key === "F2") setRenaming(true);
                  }}
                >
                  <GamePicture
                    className="size-6 shrink-0 rounded-sm object-contain"
                    fallback={<span className="size-6 shrink-0 rounded-sm bg-muted" />}
                    src={getThreadIcon(thread.icon)}
                  />
                  <span className="min-w-0 flex-1 truncate">{thread.title}</span>
                  {isRunning ? (
                    <span className="shrink-0 md:absolute md:top-1/2 md:right-3.5 md:-translate-y-1/2 md:group-focus-within/thread:opacity-0 md:group-hover/thread:opacity-0">
                      <span className="block size-2 animate-pulse rounded-full bg-brand motion-reduce:animate-none" />
                      <span className="sr-only">Answering</span>
                    </span>
                  ) : (
                    <time
                      className="absolute top-1/2 right-2.5 hidden -translate-y-1/2 text-xs font-normal text-muted-foreground tabular-nums md:block md:group-focus-within/thread:opacity-0 md:group-hover/thread:opacity-0"
                      dateTime={thread.updatedAt}
                    >
                      {formatRelativeTime(thread.updatedAt, now)}
                    </time>
                  )}
                </a>
              }
            />
            <ThreadHoverPanel thread={thread} />
          </HoverCard>
          <Button
            aria-label={`Delete ${thread.title}`}
            className="absolute inset-y-0 right-1 my-auto opacity-70 hover:bg-background md:opacity-0 md:group-focus-within/thread:opacity-100 md:group-hover/thread:opacity-100 md:focus-visible:opacity-100"
            onClick={() => onDeleteThread(thread)}
            size="icon-sm"
            variant="ghost"
          >
            <Trash2Icon aria-hidden="true" />
          </Button>
        </ContextMenuTrigger>
        <ContextMenuContent className="w-52">
          <ContextMenuGroup>
            <ContextMenuItem onClick={() => setRenaming(true)}>
              <PencilIcon aria-hidden="true" />
              Rename
            </ContextMenuItem>
            <ContextMenuItem onClick={() => onToggleThreadPin(thread)}>
              {thread.pinned ? <PinOffIcon aria-hidden="true" /> : <PinIcon aria-hidden="true" />}
              {thread.pinned ? "Unpin" : "Pin to the top"}
            </ContextMenuItem>
            <ContextMenuItem render={<a href={href} target="_blank" />}>
              <ExternalLinkIcon aria-hidden="true" />
              Open in a new tab
            </ContextMenuItem>
            <ContextMenuItem onClick={() => void copyLink()}>
              <CopyIcon aria-hidden="true" />
              Copy link
            </ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuGroup>
            <ContextMenuItem onClick={() => onDeleteThread(thread)} variant="destructive">
              <Trash2Icon aria-hidden="true" />
              Delete…
            </ContextMenuItem>
          </ContextMenuGroup>
        </ContextMenuContent>
      </ContextMenu>
    </li>
  );
}

const selectText = (input: HTMLInputElement | null) => input?.select();

/** Takes the title's place. Enter and clicking elsewhere save it, Escape doesn't. */
function RenameField({
  onDone,
  title,
}: Readonly<{ onDone: (title?: string) => void; title: string }>) {
  const [value, setValue] = useState(title);
  return (
    <input
      aria-label="Name of the chat"
      autoComplete="off"
      ref={selectText}
      className="h-9 w-full rounded-lg bg-background px-2.5 text-[0.95rem] ring-2 ring-sidebar-ring outline-none ring-inset"
      maxLength={120}
      onBlur={() => onDone(value.trim())}
      onChange={(event) => setValue(event.currentTarget.value)}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === "Enter") onDone(value.trim());
        if (event.key === "Escape") onDone();
      }}
      value={value}
    />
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

function ThreadHoverPanel({ thread }: Readonly<{ thread: Chat }>) {
  return (
    <HoverCardContent align="start" alignOffset={-2} className="w-64" side="right" sideOffset={8}>
      <p className="font-semibold break-words">{thread.title}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {fullDateFormatter.format(Date.parse(thread.updatedAt))}
      </p>
      {thread.model ? (
        <p className="mt-1 text-sm text-muted-foreground">
          {thread.model}, {REASONING_LABELS[thread.reasoning].toLowerCase()} reasoning
        </p>
      ) : null}
    </HoverCardContent>
  );
}
