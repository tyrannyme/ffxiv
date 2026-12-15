import { ChevronDownIcon } from "lucide-react";
import { memo, useCallback, useEffect, useState } from "react";

import { PromptInputButton } from "@/components/ai-elements/prompt-input";
import { OpenAiProviderIcon } from "@/components/provider-icons";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Badge } from "@/components/ui/badge";
import { Kbd } from "@/components/ui/kbd";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  DEFAULT_REASONING,
  REASONING_LABELS,
  USAGE_URL,
  type Model,
  type Reasoning,
} from "@/lib/api";
import { cn } from "@/lib/utils";

export type AgentSettings = { model: string; reasoning: Reasoning };

const REASONING_LEVELS = Object.keys(REASONING_LABELS) as Reasoning[];

export const AgentSettingsPicker = memo(function AgentSettingsPicker({
  model,
  models,
  onChange,
  reasoning,
}: Readonly<{
  model: string;
  models: readonly Model[];
  onChange: (settings: AgentSettings) => void;
  reasoning: Reasoning;
}>) {
  const [modelSelectorOpen, setModelSelectorOpen] = useState(false);
  const disabled = models.length === 0;
  const modelName = models.find((candidate) => candidate.id === model)?.name ?? model;

  const selectModel = useCallback(
    (nextModel: string) => {
      onChange({ model: nextModel, reasoning });
      setModelSelectorOpen(false);
    },
    [onChange, reasoning],
  );

  useEffect(() => {
    if (!modelSelectorOpen) return undefined;

    const handleShortcut = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const candidate = models[Number(event.key) - 1];
      if (!candidate) return;
      event.preventDefault();
      selectModel(candidate.id);
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [modelSelectorOpen, models, selectModel]);

  return (
    <>
      <Popover onOpenChange={setModelSelectorOpen} open={modelSelectorOpen}>
        <PopoverTrigger
          render={
            <PromptInputButton aria-label="Choose model" disabled={disabled} size="sm">
              <OpenAiProviderIcon data-icon="inline-start" />
              <span className="max-w-32 truncate">{modelName || "Model"}</span>
              <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
            </PromptInputButton>
          }
        />
        <PopoverContent
          align="start"
          className="w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl p-0"
          side="top"
          sideOffset={10}
        >
          <Command className="rounded-none p-1">
            <CommandInput placeholder="Search models…" />
            <CommandList className="max-h-72">
              <CommandEmpty>No models found.</CommandEmpty>
              <CommandGroup>
                {models.map((candidate, index) => (
                  <CommandItem
                    className={cn(
                      "min-h-10 items-center px-2.5",
                      candidate.id === model && "bg-muted",
                    )}
                    key={candidate.id}
                    onSelect={() => selectModel(candidate.id)}
                    value={`${candidate.name} ${candidate.id}`}
                  >
                    <span className="min-w-0 flex-1 truncate font-medium">{candidate.name}</span>
                    {index < 9 ? <Kbd>Ctrl+{index + 1}</Kbd> : null}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
          <PlanNote />
        </PopoverContent>
      </Popover>

      <Separator className="mx-1 h-4 self-center!" orientation="vertical" />

      <Select
        disabled={disabled}
        onValueChange={(value) => {
          if (value) onChange({ model, reasoning: value });
        }}
        value={reasoning}
      >
        <SelectTrigger
          aria-label="Reasoning effort"
          className="border-none! bg-transparent px-2 shadow-none! ring-0! hover:bg-muted dark:bg-transparent dark:hover:bg-muted/50"
          size="sm"
        >
          <SelectValue>
            <span className="hidden sm:inline">{REASONING_LABELS[reasoning]}</span>
            <span className="sm:hidden">
              {reasoning === "xhigh" ? "XHigh" : REASONING_LABELS[reasoning]}
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent
          align="start"
          alignItemWithTrigger={false}
          className="min-w-44 p-1"
          side="top"
          sideOffset={10}
        >
          <SelectGroup>
            <SelectLabel>Reasoning</SelectLabel>
            {REASONING_LEVELS.map((level) => (
              <SelectItem className="min-h-8" key={level} value={level}>
                <span className="flex flex-1 items-center justify-between gap-3">
                  {REASONING_LABELS[level]}
                  {level === DEFAULT_REASONING ? (
                    <Badge className="h-5 px-1.5 text-muted-foreground" variant="secondary">
                      Default
                    </Badge>
                  ) : null}
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </>
  );
});

/** OpenAI asks for this next to the models whenever a plan is in use. */
function PlanNote() {
  return (
    <div className="flex items-center gap-2 border-t border-border bg-muted/50 px-3 py-2 text-xs">
      <OpenAiProviderIcon className="size-3.5 shrink-0" />
      <span className="flex-1">Using ChatGPT plan</span>
      <a
        className="font-medium underline underline-offset-3"
        href={USAGE_URL}
        rel="noreferrer"
        target="_blank"
      >
        Manage usage
      </a>
    </div>
  );
}
