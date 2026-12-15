import { CircleHelpIcon, FoldVerticalIcon, MessageSquarePlusIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Command, CommandGroup, CommandItem, CommandList } from "@/components/ui/command";

const COMMANDS = [
  { description: "Start a new conversation", icon: MessageSquarePlusIcon, id: "new" },
  {
    description: "Sum up a long conversation so that it can go on",
    icon: FoldVerticalIcon,
    id: "compact",
  },
  { description: "Show the available composer commands", icon: CircleHelpIcon, id: "help" },
] as const;

export type ComposerCommandId = (typeof COMMANDS)[number]["id"];

/** What a message that starts with a slash can do instead of being sent. */
export function ComposerCommandMenu({
  isFocused,
  onCommand,
  text,
}: Readonly<{
  isFocused: boolean;
  onCommand: (command: ComposerCommandId) => void;
  text: string;
}>) {
  const [dismissed, setDismissed] = useState<string>();
  const [selected, setSelected] = useState<string>();
  const commands = useMemo(() => {
    const typed = /^\/(\S*)$/.exec(text)?.[1]?.toLowerCase();
    return typed === undefined ? [] : COMMANDS.filter(({ id }) => id.startsWith(typed));
  }, [text]);
  const isOpen = isFocused && commands.length > 0 && dismissed !== text;
  const index = Math.max(
    0,
    commands.findIndex(({ id }) => id === selected),
  );

  const run = useCallback(
    (command: ComposerCommandId | undefined) => {
      if (command) onCommand(command);
    },
    [onCommand],
  );

  useEffect(() => {
    if (!isOpen) return undefined;
    // Before the composer sees the key.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing) return;
      const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (step) setSelected(commands.at((index + step) % commands.length)?.id);
      else if (event.key === "Enter" || event.key === "Tab") run(commands[index]?.id);
      else if (event.key === "Escape") setDismissed(text);
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", handleKeyDown, { capture: true });
    return () => window.removeEventListener("keydown", handleKeyDown, { capture: true });
  }, [commands, index, isOpen, run, text]);

  if (!isOpen) return null;

  return (
    <div
      className="absolute inset-x-0 bottom-[calc(100%+0.5rem)] z-20"
      onPointerDown={(event) => event.preventDefault()}
    >
      <Command
        aria-label="Commands"
        className="h-auto max-h-72 rounded-xl ring-1 ring-foreground/10 shadow-xl"
        shouldFilter={false}
        value={commands[index]?.id}
      >
        <CommandList>
          <CommandGroup heading="Commands">
            {commands.map(({ description, icon: Icon, id }) => (
              <CommandItem
                key={id}
                onMouseMove={() => setSelected(id)}
                onSelect={() => run(id)}
                value={id}
              >
                <Icon aria-hidden="true" />
                <span className="flex min-w-0 flex-col">
                  <span>/{id}</span>
                  <span className="truncate text-xs text-muted-foreground">{description}</span>
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}
