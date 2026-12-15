import { useCallback, useEffect, useMemo, useState } from "react";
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
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { api, type Chat, DEFAULT_REASONING, REASONING_LABELS } from "@/lib/api";
import { navigate, useSearch } from "@/lib/router";
import { useAgentXiv } from "@/lib/use-agent-xiv";
import { AccountMenu, PlanNotice } from "./account";
import { AgentChat } from "./agent-chat";
import type { AgentSettings } from "./agent-settings-picker";
import { ThreadPanel, threadHref } from "./thread-panel";

const SETTINGS_KEY = "agent-xiv:settings";
const NEW_CHAT_TITLE = "New conversation";

/** What a new chat starts with: the last choice. */
function loadSettings(): AgentSettings {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") as Partial<AgentSettings>;
    return {
      model: typeof saved.model === "string" ? saved.model : "",
      reasoning:
        saved.reasoning && saved.reasoning in REASONING_LABELS
          ? saved.reasoning
          : DEFAULT_REASONING,
    };
  } catch {
    return { model: "", reasoning: DEFAULT_REASONING };
  }
}

const showError = (error: unknown) =>
  void toast.error(error instanceof Error ? error.message : "That didn’t work. Try again.");

export function Workspace() {
  const search = useSearch();
  // A chat has its ID before its first message, so that nothing moves when the plugin saves it.
  const [draftId, setDraftId] = useState(() => crypto.randomUUID());
  const requestedId = search.get("thread");
  const chatId = requestedId ?? draftId;
  const { account, chats, connected, loaded, messages, models, modelsProblem, queue, ...live } =
    useAgentXiv(chatId);

  const [newSettings, setNewSettings] = useState(loadSettings);
  const [mobileThreadsOpen, setMobileThreadsOpen] = useState(false);
  const [threadToDelete, setThreadToDelete] = useState<Chat>();
  const [threadToRename, setThreadToRename] = useState<Chat>();
  const [renameValue, setRenameValue] = useState("");

  const sortedChats = useMemo(
    () => (chats ?? []).toSorted((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)),
    [chats],
  );
  const chat = chats?.find((candidate) => candidate.id === chatId);
  const wanted = chat ?? newSettings;
  const model = models.some((candidate) => candidate.id === wanted.model)
    ? wanted.model
    : (models[0]?.id ?? wanted.model);
  const { reasoning } = wanted;
  const settings = useMemo(() => ({ model, reasoning }), [model, reasoning]);
  const title = chat?.title ?? NEW_CHAT_TITLE;

  useEffect(() => {
    document.title = chat ? `${chat.title} · Agent XIV` : "Agent XIV";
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

  const threadPanel = (
    <ThreadPanel
      activeThreadId={chatId}
      onCreateThread={createConversation}
      onDeleteThread={setThreadToDelete}
      onNavigate={() => setMobileThreadsOpen(false)}
      onRenameThread={(thread) => {
        setRenameValue(thread.title);
        setThreadToRename(thread);
      }}
      onToggleThreadPin={(thread) =>
        void api("PATCH", `/api/chats/${thread.id}`, { pinned: !thread.pinned }).catch(showError)
      }
      threads={sortedChats}
    />
  );

  return (
    <div className="flex h-dvh min-h-0 overflow-hidden bg-background text-foreground">
      <aside
        aria-label="Chat history"
        className="hidden w-64 shrink-0 flex-col border-r border-border bg-sidebar text-sidebar-foreground md:flex"
      >
        {threadPanel}
      </aside>

      <Sheet onOpenChange={setMobileThreadsOpen} open={mobileThreadsOpen}>
        <SheetContent className="w-[min(20rem,88vw)] gap-0 p-0" side="left">
          <SheetHeader className="sr-only">
            <SheetTitle>Conversations</SheetTitle>
            <SheetDescription>Create or switch conversations.</SheetDescription>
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
            Agent XIV isn’t running. This page comes back when the game does.
          </p>
        )}
        <div className="min-h-0 flex-1">
          <AgentChat
            account={account}
            accountMenu={account?.signedIn ? <AccountMenu account={account} /> : null}
            chatId={chatId}
            key={chatId}
            loaded={loaded && live.chatId === chatId}
            messages={messages}
            models={models}
            modelsProblem={modelsProblem}
            onCreateThread={createConversation}
            onOpenThreads={() => setMobileThreadsOpen(true)}
            onSent={handleSent}
            onSettingsChange={changeSettings}
            queue={queue}
            settings={settings}
            title={title}
          />
        </div>
      </div>

      <PlanNotice />

      <AlertDialog
        onOpenChange={(open) => {
          if (!open) setThreadToDelete(undefined);
        }}
        open={threadToDelete !== undefined}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this conversation?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes “{threadToDelete?.title}” with its messages and files. It
              can’t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep conversation</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (threadToDelete) deleteConversation(threadToDelete);
              }}
            >
              Delete conversation
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog
        onOpenChange={(open) => {
          if (!open) setThreadToRename(undefined);
        }}
        open={threadToRename !== undefined}
      >
        <DialogContent>
          <form
            className="contents"
            onSubmit={(event) => {
              event.preventDefault();
              if (!threadToRename) return;
              setThreadToRename(undefined);
              api("PATCH", `/api/chats/${threadToRename.id}`, { title: renameValue.trim() }).catch(
                showError,
              );
            }}
          >
            <DialogHeader>
              <DialogTitle>Rename conversation</DialogTitle>
              <DialogDescription>
                Choose a short name that will be easy to find later.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="conversation-name">Name</FieldLabel>
                <Input
                  autoComplete="off"
                  id="conversation-name"
                  maxLength={120}
                  name="conversation-name"
                  onChange={(event) => setRenameValue(event.currentTarget.value)}
                  value={renameValue}
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>Cancel</DialogClose>
              <Button disabled={renameValue.trim().length === 0} type="submit">
                Save name
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
