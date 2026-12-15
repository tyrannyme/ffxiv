"use client";

import { ChevronDownIcon, StarIcon } from "lucide-react";
import { memo, useCallback, useEffect, useMemo, useState } from "react";

import { PromptInputButton } from "@/components/ai-elements/prompt-input";
import {
  OpenAiProviderIcon,
  OpenCodeProviderIcon,
  XAiProviderIcon,
} from "@/components/provider-icons";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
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
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  AGENT_MODELS,
  AGENT_REASONING_LABELS,
  AGENT_REASONING_LEVELS,
  DEFAULT_AGENT_SETTINGS,
  type AgentModelId,
  type AgentReasoningLevel,
  type AgentSettings,
  isAgentReasoningLevel,
} from "@/lib/agent-settings";
import { cn } from "@/lib/utils";

const FAVORITES_STORAGE_KEY = "agent-xiv:model-favorites";
const DEFAULT_FAVORITES: AgentModelId[] = ["gpt-5.6-luna", "gpt-5.6-sol"];

type ModelFilter = "favorites" | "openai";

export const AgentSettingsPicker = memo(function AgentSettingsPicker({
  disabled,
  model,
  onChange,
  reasoning,
}: Readonly<{
  disabled: boolean;
  model: AgentModelId;
  onChange: (settings: AgentSettings) => void;
  reasoning: AgentReasoningLevel;
}>) {
  const [favorites, setFavorites] = useState<AgentModelId[]>(DEFAULT_FAVORITES);
  const [modelFilter, setModelFilter] = useState<ModelFilter>("openai");
  const [modelSelectorOpen, setModelSelectorOpen] = useState(false);
  const selectedModel = AGENT_MODELS.find((candidate) => candidate.id === model);

  useEffect(() => {
    const stored = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!stored) return;

    try {
      const parsed: unknown = JSON.parse(stored);
      if (!Array.isArray(parsed)) return;
      setFavorites(
        AGENT_MODELS.filter((candidate) => parsed.includes(candidate.id)).map(
          (candidate) => candidate.id,
        ),
      );
    } catch {
      window.localStorage.removeItem(FAVORITES_STORAGE_KEY);
    }
  }, []);

  const selectModel = useCallback(
    (nextModel: AgentModelId) => {
      onChange({ model: nextModel, reasoning });
      setModelSelectorOpen(false);
    },
    [onChange, reasoning],
  );

  useEffect(() => {
    if (!modelSelectorOpen) return undefined;

    const handleShortcut = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const index = Number(event.key) - 1;
      const candidate = AGENT_MODELS[index];
      if (!candidate) return;
      event.preventDefault();
      selectModel(candidate.id);
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [modelSelectorOpen, selectModel]);

  const visibleModels = useMemo(
    () =>
      modelFilter === "favorites"
        ? AGENT_MODELS.filter((candidate) => favorites.includes(candidate.id))
        : AGENT_MODELS,
    [favorites, modelFilter],
  );

  const toggleFavorite = useCallback((modelId: AgentModelId) => {
    setFavorites((current) => {
      const next = current.includes(modelId)
        ? current.filter((candidate) => candidate !== modelId)
        : [...current, modelId];
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <>
      <Popover onOpenChange={setModelSelectorOpen} open={modelSelectorOpen}>
        <PopoverTrigger
          render={
            <PromptInputButton aria-label="Choose model" disabled={disabled} size="sm">
              <OpenAiProviderIcon data-icon="inline-start" />
              <span className="hidden max-w-32 truncate sm:inline">
                {selectedModel?.label ?? model}
              </span>
              <span className="sm:hidden">
                {(selectedModel?.label ?? model).replace("GPT-5.6-", "")}
              </span>
              <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
            </PromptInputButton>
          }
        />
        <PopoverContent
          align="start"
          className="h-86 w-90 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl p-0"
          side="top"
          sideOffset={10}
        >
          <div className="grid min-h-0 flex-1 grid-cols-[44px_minmax(0,1fr)]">
            <div className="flex flex-col items-center gap-1 border-r border-border py-1.5">
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      aria-label="Favorite models"
                      aria-pressed={modelFilter === "favorites"}
                      onClick={() => setModelFilter("favorites")}
                      size="icon-sm"
                      type="button"
                      variant="ghost"
                    >
                      <StarIcon
                        aria-hidden="true"
                        className={cn(modelFilter === "favorites" && "fill-current")}
                      />
                    </Button>
                  }
                />
                <TooltipContent side="right">Favorites</TooltipContent>
              </Tooltip>
              <Separator className="my-0.5 w-6" />
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      aria-label="OpenAI models"
                      aria-pressed={modelFilter === "openai"}
                      className="relative"
                      onClick={() => setModelFilter("openai")}
                      size="icon-sm"
                      type="button"
                      variant="ghost"
                    >
                      {modelFilter === "openai" ? (
                        <span className="absolute inset-y-1 -left-1.5 w-0.5 rounded-full bg-brand" />
                      ) : null}
                      <OpenAiProviderIcon aria-hidden="true" />
                    </Button>
                  }
                />
                <TooltipContent side="right">OpenAI</TooltipContent>
              </Tooltip>
              <ComingSoonProvider label="Grok">
                <XAiProviderIcon aria-hidden="true" />
              </ComingSoonProvider>
              <ComingSoonProvider label="OpenCode">
                <OpenCodeProviderIcon aria-hidden="true" />
              </ComingSoonProvider>
            </div>

            <Command className="min-h-0 rounded-none p-1">
              <CommandInput placeholder="Search models…" />
              <CommandList className="max-h-none flex-1">
                <CommandEmpty>No models found.</CommandEmpty>
                <CommandGroup>
                  {visibleModels.map((candidate) => {
                    const favorite = favorites.includes(candidate.id);
                    const shortcut = AGENT_MODELS.findIndex(
                      (modelCandidate) => modelCandidate.id === candidate.id,
                    );
                    return (
                      <CommandItem
                        className={cn(
                          "min-h-13 items-center px-2.5",
                          candidate.id === model && "bg-muted",
                        )}
                        key={candidate.id}
                        onSelect={() => selectModel(candidate.id)}
                        value={`${candidate.label} ${candidate.providerLabel} ${candidate.id}`}
                      >
                        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                          <span className="truncate font-medium">{candidate.label}</span>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <OpenAiProviderIcon className="size-3" />
                            {candidate.providerLabel}
                          </span>
                        </span>
                        <Kbd>Ctrl+{shortcut + 1}</Kbd>
                        <Button
                          aria-label={`${favorite ? "Remove" : "Add"} ${candidate.label} ${favorite ? "from" : "to"} favorites`}
                          className="text-muted-foreground"
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            toggleFavorite(candidate.id);
                          }}
                          onPointerDown={(event) => event.stopPropagation()}
                          size="icon-xs"
                          type="button"
                          variant="ghost"
                        >
                          <StarIcon
                            aria-hidden="true"
                            className={cn(favorite && "fill-brand text-brand")}
                          />
                        </Button>
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              </CommandList>
            </Command>
          </div>
        </PopoverContent>
      </Popover>

      <Separator className="mx-1 h-4 self-center!" orientation="vertical" />

      <Select
        disabled={disabled}
        onValueChange={(value) => {
          if (isAgentReasoningLevel(value)) onChange({ model, reasoning: value });
        }}
        value={reasoning}
      >
        <SelectTrigger
          aria-label="Reasoning effort"
          className="border-none! bg-transparent px-2 shadow-none! ring-0! hover:bg-muted dark:bg-transparent dark:hover:bg-muted/50"
          size="sm"
        >
          <SelectValue>
            <span className="hidden sm:inline">{AGENT_REASONING_LABELS[reasoning]}</span>
            <span className="sm:hidden">
              {reasoning === "xhigh" ? "XHigh" : AGENT_REASONING_LABELS[reasoning]}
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
            {AGENT_REASONING_LEVELS.map((level) => (
              <SelectItem className="min-h-8" key={level} value={level}>
                <span className="flex flex-1 items-center justify-between gap-3">
                  {AGENT_REASONING_LABELS[level]}
                  {level === DEFAULT_AGENT_SETTINGS.reasoning ? (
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

function ComingSoonProvider({
  children,
  label,
}: Readonly<{ children: React.ReactNode; label: string }>) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-disabled="true"
            aria-label={`${label} models coming later`}
            className="text-muted-foreground/40"
            onClick={(event) => event.preventDefault()}
            size="icon-sm"
            type="button"
            variant="ghost"
          >
            {children}
          </Button>
        }
      />
      <TooltipContent side="right">{label} · coming later</TooltipContent>
    </Tooltip>
  );
}
