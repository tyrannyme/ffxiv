"use client";

import { defaultMessageReducer } from "eve/client";
import {
  BrainIcon,
  CopyIcon,
  ExternalLinkIcon,
  PanelLeftIcon,
  PencilIcon,
  PinIcon,
  PinOffIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { startTransition, useDeferredValue, useEffect, useMemo, useState } from "react";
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
import { Skeleton } from "@/components/ui/skeleton";
import { AGENT_MODELS, AGENT_REASONING_LABELS } from "@/lib/agent-settings";
import { cn } from "@/lib/utils";
import { getThreadIcon } from "@/lib/thread-icons";
import { BridgeNoCharacterCard, CharacterProfileCard } from "./character-profile-card";
import type { ChatThread } from "./chat-thread-store";
import { useCharacterProfile } from "./use-character-profile";

export function ThreadPanel({
  activeThreadId,
  onCreateThread,
  onDeleteThread,
  onNavigate,
  onRenameThread,
  onSelectThread,
  onToggleThreadPin,
  threadHref,
  threads,
}: Readonly<{
  activeThreadId: string;
  onCreateThread: () => void;
  onDeleteThread: (thread: ChatThread) => void;
  onNavigate: () => void;
  onRenameThread: (thread: ChatThread) => void;
  onSelectThread: (threadId: string) => void;
  onToggleThreadPin: (thread: ChatThread) => void;
  threadHref: (threadId: string) => string;
  threads: readonly ChatThread[];
}>) {
  const [now, setNow] = useState(() => Date.now());
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("search") ?? "";
  const [query, setQueryValue] = useState(urlQuery);
  const deferredQuery = useDeferredValue(query);
  const { status, profile } = useCharacterProfile();
  const searchableThreads = useMemo(
    () => threads.map((thread) => ({ search: threadSearchText(thread), thread })),
    [threads],
  );
  const filteredThreads = useMemo(() => {
    const normalized = normalizeSearch(deferredQuery);
    return normalized
      ? searchableThreads
          .filter(({ search }) => search.includes(normalized))
          .map(({ thread }) => thread)
      : threads;
  }, [deferredQuery, searchableThreads, threads]);
  const { pinnedThreads, recentThreads } = useMemo(
    () => ({
      pinnedThreads: filteredThreads.filter((thread) => thread.pinned),
      recentThreads: filteredThreads.filter((thread) => !thread.pinned),
    }),
    [filteredThreads],
  );

  const updateQuery = (nextQuery: string) => {
    setQueryValue(nextQuery);
    const params = new URLSearchParams(searchParams.toString());
    if (nextQuery) params.set("search", nextQuery);
    else params.delete("search");
    const suffix = params.toString();
    startTransition(() =>
      router.replace(suffix ? `${pathname}?${suffix}` : pathname, { scroll: false }),
    );
  };

  useEffect(() => setQueryValue(urlQuery), [urlQuery]);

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
          <Image alt="" height={20} priority src="/favicon.png" width={20} />
          <span className="truncate text-sm font-medium tracking-tight" translate="no">
            Agent XIV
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
                <EmptyDescription>Try another title or message.</EmptyDescription>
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
                onSelectThread={onSelectThread}
                onToggleThreadPin={onToggleThreadPin}
                threadHref={threadHref}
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
                    onSelectThread={onSelectThread}
                    onToggleThreadPin={onToggleThreadPin}
                    threadHref={threadHref}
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
              onSelectThread={onSelectThread}
              onToggleThreadPin={onToggleThreadPin}
              threadHref={threadHref}
              threads={recentThreads}
            />
          )}
        </nav>
      </ScrollArea>

      {status === "in_game" && profile ? (
        <div className="shrink-0 border-t border-sidebar-border px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <CharacterProfileCard profile={profile} />
        </div>
      ) : status === "no_character" ? (
        <div className="shrink-0 border-t border-sidebar-border px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <BridgeNoCharacterCard />
        </div>
      ) : null}
    </div>
  );
}

type ThreadListProps = Readonly<{
  activeThreadId: string;
  now: number;
  onDeleteThread: (thread: ChatThread) => void;
  onNavigate: () => void;
  onRenameThread: (thread: ChatThread) => void;
  onSelectThread: (threadId: string) => void;
  onToggleThreadPin: (thread: ChatThread) => void;
  threadHref: (threadId: string) => string;
  threads: readonly ChatThread[];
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
  onSelectThread,
  onToggleThreadPin,
  threadHref,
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
            onSelectThread(thread.id);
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
  thread: ChatThread;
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
                <Link
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-9 min-w-0 items-center gap-2 rounded-lg pr-9 pl-2 text-sm transition-colors hover:bg-sidebar-accent hover:transition-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none",
                    active &&
                      "bg-sidebar-accent text-sidebar-accent-foreground hover:transition-colors",
                  )}
                  href={href}
                  onNavigate={onNavigate}
                >
                  <Image
                    alt=""
                    className="size-5 shrink-0 rounded-sm"
                    height={20}
                    src={getThreadIcon(thread.icon).path}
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
                </Link>
              }
            />
            <ThreadHoverPanel thread={thread} />
          </HoverCard>
          <Button
            aria-label={`Delete ${thread.title}`}
            className="absolute top-1/2 right-1 -translate-y-1/2 opacity-70 transition-opacity md:opacity-0 md:group-hover/thread:opacity-100 md:group-hover/thread:transition-none md:focus-visible:opacity-100 md:group-focus-within/thread:opacity-100 md:group-focus-within/thread:transition-none"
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
            <ContextMenuItem render={<Link href={href} target="_blank" />}>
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

const threadSearchCache = new WeakMap<ChatThread, string>();

function threadSearchText(thread: ChatThread) {
  const cached = threadSearchCache.get(thread);
  if (cached !== undefined) return cached;
  const reducer = defaultMessageReducer();
  const data = thread.events.reduce(
    (current, event) => reducer.reduce(current, event),
    reducer.initial(),
  );
  const values = [thread.title];
  for (const message of data.messages) {
    for (const part of message.parts) {
      if (part.type === "text" || part.type === "reasoning") values.push(part.text);
      if (part.type === "file" && part.filename) values.push(part.filename);
    }
  }
  const search = normalizeSearch(values.join("\n"));
  threadSearchCache.set(thread, search);
  return search;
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

function ThreadHoverPanel({ thread }: Readonly<{ thread: ChatThread }>) {
  const model = AGENT_MODELS.find((candidate) => candidate.id === thread.model);

  return (
    <HoverCardContent align="start" alignOffset={-2} className="w-60" side="right" sideOffset={6}>
      <p className="break-words font-medium">{thread.title}</p>
      <div className="mt-2 flex flex-col gap-1.5 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <Image alt="" height={14} src="/favicon.png" width={14} />
          <span translate="no">Agent XIV</span>
        </span>
        <span className="flex items-center gap-2">
          <OpenAiProviderIcon className="size-3.5" />
          <span>{model?.label ?? thread.model}</span>
        </span>
        <span className="flex items-center gap-2">
          <BrainIcon aria-hidden="true" className="size-3.5" />
          <span>{AGENT_REASONING_LABELS[thread.reasoning]} reasoning</span>
        </span>
      </div>
    </HoverCardContent>
  );
}

export function ThreadedAgentChatSkeleton() {
  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-background text-foreground">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar md:flex">
        <div className="flex h-12 shrink-0 items-center justify-between px-4">
          <span className="flex min-w-0 items-center gap-2">
            <Image alt="" height={20} priority src="/favicon.png" width={20} />
            <span className="text-sm font-medium tracking-tight" translate="no">
              Agent XIV
            </span>
          </span>
          <PlusIcon aria-hidden="true" className="size-4 text-muted-foreground" />
        </div>
        <div className="flex h-9 shrink-0 items-center px-3">
          <span className="text-sm font-medium">Chats</span>
        </div>
        <div className="flex flex-col gap-0.5 px-2">
          {["w-32", "w-40", "w-28", "w-36", "w-44"].map((width) => (
            <div className="flex h-9 items-center gap-2 px-2" key={width}>
              <Skeleton className="size-5 shrink-0 rounded-sm" />
              <Skeleton className={`h-3.5 ${width}`} />
              <Skeleton className="ml-auto h-3 w-5" />
            </div>
          ))}
        </div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-12 shrink-0 items-center border-b border-border px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <PanelLeftIcon
              aria-hidden="true"
              className="-ms-2 size-5 text-muted-foreground md:hidden"
            />
            <Image alt="" height={24} priority src="/favicon.png" width={24} />
            <div className="flex flex-col gap-1">
              <span className="text-xs text-muted-foreground" translate="no">
                Agent XIV
              </span>
              <Skeleton className="h-3.5 w-36" />
            </div>
          </div>
        </header>

        <div className="min-h-0 flex-1" />

        <div className="mx-auto w-full max-w-3xl shrink-0 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
          <div className="flex h-36 flex-col rounded-[1.5rem] border border-border/70 bg-card shadow-sm">
            <div className="min-h-0 flex-1 px-4 pt-4">
              <Skeleton className="h-4 w-56" />
            </div>
            <div className="flex h-12 shrink-0 items-center gap-2 px-3 pb-2">
              <Skeleton className="size-8 rounded-full" />
              <div className="h-4 w-px bg-border" />
              <Skeleton className="h-7 w-32 rounded-md" />
              <div className="h-4 w-px bg-border" />
              <Skeleton className="h-7 w-24 rounded-md" />
              <Skeleton className="ml-auto size-8 rounded-full" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
