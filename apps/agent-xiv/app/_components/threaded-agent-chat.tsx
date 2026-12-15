"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useState, ViewTransition } from "react";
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
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AgentChat } from "./agent-chat";
import { RaidModeWorkspace } from "./raid-mode-workspace";
import type { ChatThread } from "./chat-thread-store";
import { ThreadPanel, ThreadedAgentChatSkeleton } from "./thread-panel";
import { useChatThreads } from "./use-chat-threads";

const RAID_PAGE_TRANSITION_CLASSES = {
  "raid-back": "raid-page-back",
  "raid-forward": "raid-page-forward",
  default: "raid-page-swap",
} as const;

export function ThreadedAgentChat() {
  const searchParams = useSearchParams();
  const [mobileThreadsOpen, setMobileThreadsOpen] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [threadToRename, setThreadToRename] = useState<ChatThread>();
  const [threadToDelete, setThreadToDelete] = useState<ChatThread>();
  const openThreads = useCallback(() => setMobileThreadsOpen(true), []);
  const {
    activeThread,
    createThread,
    deleteThread,
    handleMessageStart,
    handleSettingsChange,
    handleSessionChange,
    handleThreadEvent,
    handleThreadFinish,
    renameThread,
    selectThread,
    sortedThreads,
    threadHref,
    threads,
    toggleThreadPin,
  } = useChatThreads();

  if (threads === undefined || activeThread === undefined) {
    return <ThreadedAgentChatSkeleton />;
  }

  const createConversation = () => {
    setMobileThreadsOpen(false);
    createThread();
  };

  const openRenameDialog = (thread: ChatThread) => {
    setRenameValue(thread.title);
    setThreadToRename(thread);
  };

  const submitRename = async () => {
    if (!threadToRename || renaming) return;
    setRenaming(true);
    try {
      await renameThread(threadToRename, renameValue);
      setThreadToRename(undefined);
      toast.success("Conversation renamed.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The conversation couldn’t be renamed.");
    } finally {
      setRenaming(false);
    }
  };

  const chatHref = threadHref(activeThread.id);
  const raidModeHref = `${chatHref}&mode=raid`;
  const raidModeActive = searchParams.get("mode") === "raid";

  if (raidModeActive) {
    return (
      <ViewTransition
        default="none"
        enter={RAID_PAGE_TRANSITION_CLASSES}
        exit={RAID_PAGE_TRANSITION_CLASSES}
        key="raid-mode"
        name="app-mode-content"
        share={RAID_PAGE_TRANSITION_CLASSES}
      >
        <RaidModeWorkspace chatHref={chatHref} />
      </ViewTransition>
    );
  }

  const threadPanel = (
    <ThreadPanel
      activeThreadId={activeThread.id}
      onCreateThread={createConversation}
      onDeleteThread={setThreadToDelete}
      onNavigate={() => setMobileThreadsOpen(false)}
      onRenameThread={openRenameDialog}
      onSelectThread={selectThread}
      onToggleThreadPin={toggleThreadPin}
      threadHref={threadHref}
      threads={sortedThreads}
    />
  );

  return (
    <ViewTransition
      default="none"
      enter={RAID_PAGE_TRANSITION_CLASSES}
      exit={RAID_PAGE_TRANSITION_CLASSES}
      key="agent-mode"
      name="app-mode-content"
      share={RAID_PAGE_TRANSITION_CLASSES}
    >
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

        <div className="min-w-0 flex-1">
          <AgentChat
            key={activeThread.id}
            onCreateThread={createConversation}
            onMessageStart={handleMessageStart}
            onSettingsChange={handleSettingsChange}
            onOpenThreads={openThreads}
            onSessionChange={handleSessionChange}
            onThreadEvent={handleThreadEvent}
            onThreadFinish={handleThreadFinish}
            raidModeHref={raidModeHref}
            thread={activeThread}
          />
        </div>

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
                This permanently removes “{threadToDelete?.title}”, including its messages, local
                attachments, screenshots, and agent session. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep conversation</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  if (threadToDelete === undefined) return;
                  deleteThread(threadToDelete);
                  setThreadToDelete(undefined);
                }}
              >
                Delete conversation
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Dialog
          onOpenChange={(open) => {
            if (!open && !renaming) setThreadToRename(undefined);
          }}
          open={threadToRename !== undefined}
        >
          <DialogContent>
            <form
              className="contents"
              onSubmit={(event) => {
                event.preventDefault();
                void submitRename();
              }}
            >
              <DialogHeader>
                <DialogTitle>Rename Conversation</DialogTitle>
                <DialogDescription>
                  Choose a short name that will be easy to find later.
                </DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="conversation-name">Name</FieldLabel>
                  <Input
                    autoComplete="off"
                    disabled={renaming}
                    id="conversation-name"
                    maxLength={120}
                    name="conversation-name"
                    onChange={(event) => setRenameValue(event.currentTarget.value)}
                    value={renameValue}
                  />
                </Field>
              </FieldGroup>
              <DialogFooter>
                <DialogClose
                  render={<Button disabled={renaming} type="button" variant="outline" />}
                >
                  Cancel
                </DialogClose>
                <Button disabled={renaming || renameValue.trim().length === 0} type="submit">
                  {renaming ? "Saving…" : "Save Name"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </ViewTransition>
  );
}
