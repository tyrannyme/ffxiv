import { ImageIcon, MonitorIcon, PaperclipIcon } from "lucide-react";
import { type ClipboardEvent, type KeyboardEvent, memo, type Ref, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { type AgentSettings, type Message, type Model, readError, type Usage } from "@/lib/api";
import { ACCEPTED_FILES, chooseFiles, type DraftFile, takeScreenshot } from "@/lib/draft-files";
import { type HistoryPosition, stepHistory } from "@/lib/message-history";
import { AgentSettingsPicker } from "./agent-settings-picker";
import { ComposerCommandMenu, type ComposerCommandId } from "./composer-command-menu";
import { ComposerFiles } from "./composer-files";
import { ContextUsage } from "./context-usage";
import { FileDrop } from "./file-drop";
import { SendButton, useStop } from "./send-button";
import { useAgentName } from "./use-agent-name";
import { EMPTY_DRAFT, useDraft } from "./use-draft";
import type { Outgoing } from "./use-sending";
import { useTypeAnywhere } from "./use-type-anywhere";

/** A pasted text of this length goes along as a file. */
const LONG_TEXT = 32 * 1024;

/** Give it another `key` to edit a waiting message: the draft stays as it was until that is done. */
export const Composer = memo(function Composer({
  draftKey,
  editing,
  isBusy,
  models,
  onCommand,
  onEdited,
  onResume,
  onSend,
  onSettingsChange,
  onStop,
  ref,
  sent,
  settings,
  usage,
}: Readonly<{
  draftKey: string;
  /** The waiting message that is being changed. */
  editing?: Message;
  isBusy: boolean;
  models: readonly Model[];
  onCommand: (command: ComposerCommandId) => void;
  onEdited: () => void;
  onResume?: () => void;
  onSend: (message: Outgoing, waits: boolean) => Promise<void>;
  onSettingsChange: (settings: AgentSettings) => void;
  onStop: () => void;
  ref: Ref<HTMLDivElement>;
  /** What the player sent in this chat, for the arrow keys. */
  sent: readonly string[];
  settings: AgentSettings;
  usage?: Usage;
}>) {
  const agentName = useAgentName();
  const { change, draft, latest } = useDraft(draftKey, editing);
  const { files, text } = draft;
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState<HistoryPosition>();
  const fileInput = useRef<HTMLInputElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const stopping = useStop(isBusy, onStop);
  useTypeAnywhere(textarea);

  const hasMessage = text.trim() !== "" || files.length > 0;
  const canSend = models.length > 0;

  const addFiles = (chosen: readonly File[]) => {
    const { added, problem } = chooseFiles(chosen, latest.current.files.length);
    if (problem) toast.error(problem);
    if (added.length > 0) change({ files: [...latest.current.files, ...added] });
    textarea.current?.focus();
  };

  const removeFile = (file: DraftFile) => {
    if (file.file) URL.revokeObjectURL(file.url);
    change({ files: files.filter((one) => one !== file) });
  };

  const send = (waits: boolean) => {
    if (!hasMessage || !canSend) return;
    const message = { files, id: editing?.id ?? crypto.randomUUID(), text: text.trim() };
    setPosition(undefined);
    const delivery = onSend(message, waits || editing !== undefined);
    if (editing) onEdited();
    else change(EMPTY_DRAFT);
    delivery.catch((error: unknown) => {
      const { current } = latest;
      const canReturn = !editing && current.text === "" && current.files.length === 0;
      if (canReturn) change(draft);
      toast.error(
        readError(error),
        // It can't go back over what the player has written since, so they can take it with them.
        canReturn || !message.text
          ? undefined
          : {
              action: {
                label: "Copy message",
                onClick: () => void navigator.clipboard.writeText(message.text),
              },
              duration: Number.POSITIVE_INFINITY,
            },
      );
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // The menu of commands had it, or the player is choosing a character.
    if (event.defaultPrevented || event.nativeEvent.isComposing) return;
    const modifier = event.ctrlKey || event.metaKey;
    if (event.key === "Enter") {
      // A keyboard on the screen has no Shift to hold, so there it makes a line.
      if (event.shiftKey || (!modifier && window.matchMedia("(pointer: coarse)").matches)) return;
      event.preventDefault();
      if (event.repeat) return;
      if (hasMessage) send(modifier);
      else if (modifier) onResume?.();
    } else if (event.key === "Escape") {
      if (editing) onEdited();
      else if (isBusy && !hasMessage && !stopping.isStopping) stopping.stop();
    } else if ((event.key === "ArrowUp" || event.key === "ArrowDown") && !editing) {
      if (modifier || event.shiftKey || event.altKey || files.length > 0) return;
      const step = stepHistory(sent, position, text, event.key === "ArrowUp" ? -1 : 1);
      if (!step) return;
      event.preventDefault();
      setPosition(step.position);
      change({ text: step.text });
    }
  };

  const handlePaste = (event: ClipboardEvent) => {
    const pasted = [...event.clipboardData.files];
    const pastedText = event.clipboardData.getData("text/plain");
    if (pasted.length === 0 && pastedText.length < LONG_TEXT) return;
    event.preventDefault();
    addFiles(
      pasted.length > 0
        ? pasted
        : [new File([pastedText], "pasted-text.txt", { type: "text/plain" })],
    );
  };

  return (
    <div
      className="relative z-10 mx-auto w-full max-w-[46rem] shrink-0 px-4 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6"
      ref={ref}
    >
      <FileDrop onFiles={addFiles} />
      <div className="relative">
        <ComposerCommandMenu
          isFocused={isFocused}
          onCommand={(command) => {
            change({ text: "" });
            onCommand(command);
          }}
          text={text}
        />
        {/* Anywhere on it is the text field. */}
        <div
          className="cursor-text rounded-2xl border border-border bg-card transition-colors focus-within:border-ring/70"
          onPointerDown={(event) => {
            if ((event.target as Element).closest("button, textarea, a")) return;
            event.preventDefault();
            textarea.current?.focus();
          }}
        >
          <ComposerFiles files={files} onRemove={removeFile} />
          <textarea
            aria-label={`Message ${agentName ?? "Agent XIV"}`}
            autoComplete="off"
            className="block field-sizing-content max-h-52 min-h-14 w-full resize-none bg-transparent px-4 pt-3.5 pb-1 text-lg leading-7 outline-none placeholder:text-muted-foreground"
            name="message"
            onBlur={() => setIsFocused(false)}
            onChange={(event) => change({ text: event.currentTarget.value })}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={
              isBusy
                ? "Change its course, or Ctrl+Enter to ask next"
                : "Ask about anything in the game"
            }
            ref={textarea}
            value={text}
          />
          <div className="flex items-center justify-between gap-1 px-2.5 pt-1.5 pb-2.5">
            <div className="flex min-w-0 items-center gap-1">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      aria-label="Add an attachment"
                      className="text-muted-foreground"
                      size="icon-sm"
                      type="button"
                      variant="ghost"
                    />
                  }
                >
                  <PaperclipIcon aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-52" side="top">
                  <DropdownMenuItem onClick={() => fileInput.current?.click()}>
                    <ImageIcon aria-hidden="true" />
                    Add pictures or files
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() =>
                      void takeScreenshot().then((picture) =>
                        picture ? addFiles([picture]) : undefined,
                      )
                    }
                  >
                    <MonitorIcon aria-hidden="true" />
                    Take a screenshot
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <input
                accept={ACCEPTED_FILES}
                aria-label="Files to send"
                className="hidden"
                multiple
                onChange={(event) => {
                  addFiles([...(event.currentTarget.files ?? [])]);
                  // The same file can be chosen again after it was removed.
                  event.currentTarget.value = "";
                }}
                ref={fileInput}
                type="file"
              />
              <Separator className="mx-1 h-4 self-center!" orientation="vertical" />
              <AgentSettingsPicker
                model={settings.model}
                models={models}
                onChange={onSettingsChange}
                reasoning={settings.reasoning}
              />
            </div>
            <div className="flex items-center gap-1">
              {usage ? (
                <ContextUsage
                  contextTokens={
                    models.find((candidate) => candidate.id === settings.model)?.contextTokens ??
                    200_000
                  }
                  usage={usage}
                />
              ) : null}
              <SendButton
                canSend={canSend}
                hasMessage={hasMessage}
                isBusy={isBusy}
                isEditing={editing !== undefined}
                onResume={onResume}
                onSend={send}
                stopping={stopping}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
