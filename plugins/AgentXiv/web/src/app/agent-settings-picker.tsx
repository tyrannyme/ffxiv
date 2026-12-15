import { ChevronDownIcon } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useState } from "react";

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
import { Button } from "@/components/ui/button";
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
  type AgentSettings,
  type Model,
  type Reasoning,
  REASONING_LABELS,
  USAGE_URL,
} from "@/lib/api";
import { cn } from "@/lib/utils";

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
  const selected = models.find((candidate) => candidate.id === model);
  const [showOlder, setShowOlder] = useState(false);
  const [search, setSearch] = useState("");
  const olderVisible = showOlder || search !== "" || selected?.isOlder === true;
  // The shortcuts follow what is on the screen.
  const listed = useMemo(() => {
    const current = models.filter((candidate) => !candidate.isOlder);
    return olderVisible
      ? [...current, ...models.filter((candidate) => candidate.isOlder)]
      : current;
  }, [models, olderVisible]);

  const selectModel = useCallback(
    (next: Model) => {
      onChange({
        model: next.id,
        // A level that the player chose stays when the next model has it too.
        reasoning:
          reasoning !== selected?.defaultReasoning && next.reasoning.includes(reasoning)
            ? reasoning
            : next.defaultReasoning,
      });
      setModelSelectorOpen(false);
    },
    [onChange, reasoning, selected],
  );

  useEffect(() => {
    if (!modelSelectorOpen) return undefined;

    const handleShortcut = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const candidate = listed[Number(event.key) - 1];
      if (!candidate) return;
      event.preventDefault();
      selectModel(candidate);
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [modelSelectorOpen, listed, selectModel]);

  return (
    <>
      <Popover
        onOpenChange={(open) => {
          setModelSelectorOpen(open);
          if (!open) {
            setShowOlder(false);
            setSearch("");
          }
        }}
        open={modelSelectorOpen}
      >
        <PopoverTrigger
          render={
            <Button
              aria-label="Choose model"
              className="px-2 text-muted-foreground"
              disabled={disabled}
              size="sm"
              type="button"
              variant="ghost"
            >
              <OpenAiProviderIcon data-icon="inline-start" />
              <span className="max-w-32 truncate">{selected?.name ?? "Model"}</span>
              <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
            </Button>
          }
        />
        <PopoverContent
          align="start"
          className="w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl p-0"
          side="top"
          sideOffset={10}
        >
          <Command className="rounded-none p-1">
            <CommandInput onValueChange={setSearch} placeholder="Search models…" value={search} />
            <CommandList className="max-h-80">
              <CommandEmpty>No model has that name.</CommandEmpty>
              <CommandGroup>
                {listed
                  .filter((candidate) => !candidate.isOlder)
                  .map((candidate, index) => (
                    <ModelItem
                      isSelected={candidate === selected}
                      key={candidate.id}
                      model={candidate}
                      onSelect={selectModel}
                      shortcut={index + 1}
                    />
                  ))}
                {!olderVisible && listed.length < models.length ? (
                  <CommandItem
                    className="min-h-9 px-2.5 text-muted-foreground"
                    onSelect={() => setShowOlder(true)}
                    value="More models"
                  >
                    <span className="flex-1">More models</span>
                    <ChevronDownIcon aria-hidden="true" />
                  </CommandItem>
                ) : null}
              </CommandGroup>
              {olderVisible && listed.some((candidate) => candidate.isOlder) ? (
                <CommandGroup heading="More models">
                  {listed.map((candidate, index) =>
                    candidate.isOlder ? (
                      <ModelItem
                        isSelected={candidate === selected}
                        key={candidate.id}
                        model={candidate}
                        onSelect={selectModel}
                        shortcut={index + 1}
                      />
                    ) : null,
                  )}
                </CommandGroup>
              ) : null}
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
          className="border-none! bg-transparent px-2 text-muted-foreground shadow-none! ring-0! hover:bg-muted hover:text-foreground dark:bg-transparent dark:hover:bg-muted/50"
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
            {(selected?.reasoning ?? []).map((level) => (
              <SelectItem className="min-h-8" key={level} value={level}>
                <span className="flex flex-1 items-center justify-between gap-3">
                  {REASONING_LABELS[level]}
                  {level === selected?.defaultReasoning ? (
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

function ModelItem({
  isSelected,
  model,
  onSelect,
  shortcut,
}: Readonly<{
  isSelected: boolean;
  model: Model;
  onSelect: (model: Model) => void;
  shortcut: number;
}>) {
  return (
    <CommandItem
      className={cn("items-start gap-3 px-2.5 py-2", isSelected && "bg-muted")}
      onSelect={() => onSelect(model)}
      value={`${model.name} ${model.id}`}
    >
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="flex items-center gap-2 font-medium">
          <span className="truncate">{model.name}</span>
          {model.isDefault ? (
            <Badge className="h-5 px-1.5 text-muted-foreground" variant="secondary">
              Default
            </Badge>
          ) : null}
        </span>
        {model.description ? (
          <span className="text-xs text-pretty text-muted-foreground">{model.description}</span>
        ) : null}
      </span>
      {shortcut < 10 ? <Kbd>Ctrl+{shortcut}</Kbd> : null}
    </CommandItem>
  );
}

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
