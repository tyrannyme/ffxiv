import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { type AgentSettings, api, type Chat, checkSettings, REASONING_LABELS } from "@/lib/api";
import { APP_NAME } from "@/lib/app-name";
import { navigate } from "@/lib/router";
import { useAgentXiv } from "@/lib/use-agent-xiv";
import { useShortcuts } from "@/lib/use-shortcuts";
import { cn } from "@/lib/utils";
import { AccountMenu, PlanNotice, Settings } from "./account";
import { AgentChat } from "./agent-chat";
import { ThreadPanel, threadHref } from "./thread-panel";

const SETTINGS_KEY = "agent-xiv:settings";
const PANEL_KEY = "agent-xiv:chats";

/** What a new chat starts with: the last choice. */
function loadSettings(): AgentSettings {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") as Partial<AgentSettings>;
    return {
      model: typeof saved.model === "string" ? saved.model : "",
      reasoning: saved.reasoning && saved.reasoning in REASONING_LABELS ? saved.reasoning : "low",
    };
  } catch {
    return { model: "", reasoning: "low" };
  }
}

const showError = (error: unknown) =>
  void toast.error(error instanceof Error ? error.message : "That didn’t work. Try again.");

export function Workspace({ search }: Readonly<{ search: URLSearchParams }>) {
  // A chat has its ID before its first message, so that nothing moves when the plugin saves it.
  const [draftId, setDraftId] = useState(() => crypto.randomUUID());
  const requestedId = search.get("thread");
  const chatId = requestedId ?? draftId;
  const { account, chats, connected, loaded, messages, models, modelsProblem, queue, ...live } =
    useAgentXiv(chatId);

  const [newSettings, setNewSettings] = useState(loadSettings);
  const [mobileThreadsOpen, setMobileThreadsOpen] = useState(false);
  const [threadToDelete, setThreadToDelete] = useState<Chat>();
  const [panelShown, setPanelShown] = useState(() => localStorage.getItem(PANEL_KEY) !== "hidden");
  const searchRef = useRef<HTMLInputElement>(null);

  const sortedChats = useMemo(
    () => (chats ?? []).toSorted((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)),
    [chats],
  );
  const chat = chats?.find((candidate) => candidate.id === chatId);
  const choice = chat ?? newSettings;
  const { model, reasoning } = checkSettings(models, choice);
  const settings = useMemo(() => ({ model, reasoning }), [model, reasoning]);

  useEffect(() => {
    document.title = chat ? `${chat.title} · ${APP_NAME}` : APP_NAME;
  }, [chat]);

  const createConversation = useCallback(() => {
    setMobileThreadsOpen(false);
    setDraftId(crypto.randomUUID());
    navigate("/");
  }, []);

  const handleSent = useCallback(() => {
    if (requestedId) return;
    navigate(threadHref(chatId), { replace: true });
    setDraftId(crypto.randomUUID());
  }, [chatId, requestedId]);

  const changeSettings = useCallback(
    (next: AgentSettings) => {
      setNewSettings(next);
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      if (chat) api("PATCH", `/api/chats/${chat.id}`, next).catch(showError);
    },
    [chat],
  );

  const deleteConversation = (deleted: Chat) => {
    setThreadToDelete(undefined);
    api("DELETE", `/api/chats/${deleted.id}`)
      .then(() => {
        if (deleted.id === chatId) createConversation();
        return undefined;
      })
      .catch(showError);
  };

  const showPanel = (shown: boolean) => {
    setPanelShown(shown);
    localStorage.setItem(PANEL_KEY, shown ? "shown" : "hidden");
  };
  const openNeighbour = (step: 1 | -1) => {
    // The order on the screen: pinned chats come first.
    const listed = [
      ...sortedChats.filter((one) => one.pinned),
      ...sortedChats.filter((one) => !one.pinned),
    ];
    const index = listed.findIndex((one) => one.id === chatId);
    const next = listed[index < 0 ? 0 : index + step];
    if (next) navigate(threadHref(next.id));
  };

  useShortcuts({
    b: () => showPanel(!panelShown),
    k: () => {
      showPanel(true);
      requestAnimationFrame(() => searchRef.current?.focus());
    },
    "shift+[": () => openNeighbour(-1),
    "shift+]": () => openNeighbour(1),
    "shift+o": createConversation,
  });

  const threadPanel = (
    <ThreadPanel
      account={<AccountMenu account={account} />}
      activeThreadId={chatId}
      onCreateThread={createConversation}
      onDeleteThread={setThreadToDelete}
      onNavigate={() => setMobileThreadsOpen(false)}
      onRenameThread={(thread, title) =>
        void api("PATCH", `/api/chats/${thread.id}`, { title }).catch(showError)
      }
      onToggleThreadPin={(thread) =>
        void api("PATCH", `/api/chats/${thread.id}`, { pinned: !thread.pinned }).catch(showError)
      }
      searchRef={searchRef}
      threads={sortedChats}
    />
  );

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-background text-foreground">
      <aside
        aria-label="Your character and chats"
        className={cn(
          "hidden w-72 shrink-0 flex-col bg-sidebar text-sidebar-foreground",
          panelShown && "md:flex",
        )}
      >
        {threadPanel}
      </aside>

      <Sheet onOpenChange={setMobileThreadsOpen} open={mobileThreadsOpen}>
        <SheetContent className="w-[min(20rem,88vw)] gap-0 bg-sidebar p-0" side="left">
          <SheetHeader className="sr-only">
            <SheetTitle>Chats</SheetTitle>
            <SheetDescription>Start a chat or open another one.</SheetDescription>
          </SheetHeader>
          {threadPanel}
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        {connected ? null : (
          <p
            className="border-b border-border bg-muted px-4 py-2 text-center text-sm"
            role="status"
          >
            {APP_NAME} isn’t running. This page comes back when the game does.
          </p>
        )}
        <div className="min-h-0 flex-1">
          <AgentChat
            account={account}
            chatId={chatId}
            choice={choice}
            key={chatId}
            loaded={loaded && live.chatId === chatId}
            messages={messages}
            models={models}
            modelsProblem={modelsProblem}
            onCreateThread={createConversation}
            onOpenThreads={() => {
              if (window.matchMedia("(width >= 48rem)").matches) showPanel(true);
              else setMobileThreadsOpen(true);
            }}
            onSent={handleSent}
            onSettingsChange={changeSettings}
            queue={queue}
            settings={settings}
            panelShown={panelShown}
            title={chat?.title}
          />
        </div>
      </div>

      <PlanNotice />
      <Settings account={account} />

      <AlertDialog
        onOpenChange={(open) => {
          if (!open) setThreadToDelete(undefined);
        }}
        open={threadToDelete !== undefined}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this chat?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes “{threadToDelete?.title}” with its messages and files. It
              can’t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (threadToDelete) deleteConversation(threadToDelete);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
