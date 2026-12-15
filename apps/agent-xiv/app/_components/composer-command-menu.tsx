"use client";

import {
  CircleHelpIcon,
  MessageSquarePlusIcon,
  Minimize2Icon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react";
import type { RefObject } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";

import {
  PromptInputCommand,
  PromptInputCommandEmpty,
  PromptInputCommandGroup,
  PromptInputCommandItem,
  PromptInputCommandList,
} from "@/components/ai-elements/prompt-input";

export type AgentSkillOption = {
  description: string;
  name: string;
};

export type ComposerCommandId = "clear" | "compact" | "help" | "new";

type ComposerCommand = {
  description: string;
  icon: typeof CircleHelpIcon;
  id: ComposerCommandId;
  label: string;
};

const COMMANDS: readonly ComposerCommand[] = [
  {
    description: "Start a fresh local conversation",
    icon: MessageSquarePlusIcon,
    id: "new",
    label: "New conversation",
  },
  {
    description: "Summarize older context to make more room",
    icon: Minimize2Icon,
    id: "compact",
    label: "Compact context",
  },
  {
    description: "Make the agent forget this conversation’s context",
    icon: Trash2Icon,
    id: "clear",
    label: "Clear context",
  },
  {
    description: "Show the available composer commands",
    icon: CircleHelpIcon,
    id: "help",
    label: "Command help",
  },
] as const;

type ActiveSuggestion =
  | { kind: "command"; query: string; signature: string; start: number }
  | { kind: "skill"; query: string; signature: string; start: number };

type SuggestionItem =
  | { command: ComposerCommand; id: string; kind: "command" }
  | { id: string; kind: "skill"; skill: AgentSkillOption };

export function getComposerSuggestion(value: string, caret: number): ActiveSuggestion | undefined {
  const beforeCaret = value.slice(0, caret);
  const commandMatch = /^\/([^\s]*)$/u.exec(beforeCaret);
  if (commandMatch) {
    return {
      kind: "command",
      query: commandMatch[1]?.toLocaleLowerCase() ?? "",
      signature: beforeCaret,
      start: 0,
    };
  }

  const skillMatch = /(?:^|\s)\$([\p{L}\p{N}_-]*)$/u.exec(beforeCaret);
  if (!skillMatch) return undefined;
  const token = skillMatch[0].trimStart();
  return {
    kind: "skill",
    query: skillMatch[1]?.toLocaleLowerCase() ?? "",
    signature: `${caret}:${token}`,
    start: caret - token.length,
  };
}

export function ComposerCommandMenu({
  active,
  dismissedSignature,
  onCommand,
  onDismiss,
  onValueChange,
  skills,
  textareaRef,
  value,
}: Readonly<{
  active: ActiveSuggestion | undefined;
  dismissedSignature?: string;
  onCommand: (command: ComposerCommandId) => void | Promise<void>;
  onDismiss: (signature: string) => void;
  onValueChange: (value: string, caret?: number) => void;
  skills: readonly AgentSkillOption[];
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  value: string;
}>) {
  const items = useMemo<SuggestionItem[]>(() => {
    if (!active) return [];
    if (active.kind === "command") {
      return COMMANDS.filter((command) => command.id.startsWith(active.query)).map((command) => ({
        command,
        id: `command:${command.id}`,
        kind: "command",
      }));
    }

    return skills
      .filter(
        (skill) =>
          skill.name.toLocaleLowerCase().includes(active.query) ||
          skill.description.toLocaleLowerCase().includes(active.query),
      )
      .map((skill) => ({ id: `skill:${skill.name}`, kind: "skill", skill }));
  }, [active, skills]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => setSelectedIndex(0), [active?.signature]);

  const isOpen =
    active !== undefined &&
    active.signature !== dismissedSignature &&
    (items.length > 0 || active.kind === "skill");
  const selectedItem = items[Math.min(selectedIndex, Math.max(0, items.length - 1))];

  const selectItem = useCallback(
    (item: SuggestionItem | undefined) => {
      if (!active || !item) return;
      if (item.kind === "command") {
        onValueChange("", 0);
        void onCommand(item.command.id);
        return;
      }

      const nextCaret = active.start + item.skill.name.length + 2;
      onValueChange(
        `${value.slice(0, active.start)}$${item.skill.name} ${value.slice(active.start + active.query.length + 1)}`,
        nextCaret,
      );
      requestAnimationFrame(() => {
        textareaRef.current?.focus();
        textareaRef.current?.setSelectionRange(nextCaret, nextCaret);
      });
    },
    [active, onCommand, onValueChange, textareaRef, value],
  );

  useEffect(() => {
    if (!isOpen || items.length === 0) return undefined;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target !== textareaRef.current || event.isComposing) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const delta = event.key === "ArrowDown" ? 1 : -1;
        setSelectedIndex((index) => (index + delta + items.length) % items.length);
        return;
      }
      if (event.key === "Enter" || event.key === "Tab") {
        event.preventDefault();
        selectItem(selectedItem);
        return;
      }
      if (event.key === "Escape" && active) {
        event.preventDefault();
        onDismiss(active.signature);
      }
    };

    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [active, isOpen, items.length, onDismiss, selectItem, selectedItem, textareaRef]);

  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-x-0 bottom-[calc(100%+0.5rem)] z-20"
      onPointerDown={(event) => event.preventDefault()}
    >
      <PromptInputCommand
        aria-label={active.kind === "command" ? "Composer commands" : "Available skills"}
        className="h-auto max-h-72 rounded-xl ring-1 ring-foreground/10 shadow-xl"
        shouldFilter={false}
        value={selectedItem?.id}
      >
        <PromptInputCommandList>
          <PromptInputCommandEmpty>
            {active.kind === "skill" ? "No matching skills." : "No matching commands."}
          </PromptInputCommandEmpty>
          <PromptInputCommandGroup heading={active.kind === "command" ? "Commands" : "Skills"}>
            {items.map((item, index) => {
              if (item.kind === "command") {
                const Icon = item.command.icon;
                return (
                  <PromptInputCommandItem
                    key={item.id}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onSelect={() => selectItem(item)}
                    value={item.id}
                  >
                    <Icon aria-hidden="true" />
                    <span className="flex min-w-0 flex-col">
                      <span>/{item.command.id}</span>
                      <span className="truncate text-xs text-muted-foreground">
                        {item.command.description}
                      </span>
                    </span>
                  </PromptInputCommandItem>
                );
              }

              return (
                <PromptInputCommandItem
                  key={item.id}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onSelect={() => selectItem(item)}
                  value={item.id}
                >
                  <SparklesIcon aria-hidden="true" />
                  <span className="flex min-w-0 flex-col">
                    <span translate="no">${item.skill.name}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {item.skill.description}
                    </span>
                  </span>
                </PromptInputCommandItem>
              );
            })}
          </PromptInputCommandGroup>
        </PromptInputCommandList>
      </PromptInputCommand>
    </div>
  );
}
