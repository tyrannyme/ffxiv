import { AlertCircleIcon, PanelLeftIcon } from "lucide-react";
import { memo } from "react";

import { OpenAiProviderIcon } from "@/components/provider-icons";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GamePicture } from "@/raid/game-picture";
import { useCharacter } from "./character-card";
import { describeProblem, type Problem, USAGE_URL } from "@/lib/api";
import { ContinueWithChatGpt } from "./account";

/** Only where the list of chats isn't beside the chat: that has the title and everything else. */
export const AgentChatHeader = memo(function AgentChatHeader({
  onOpenThreads,
  panelShown,
  title = "New chat",
}: Readonly<{
  onOpenThreads: () => void;
  panelShown: boolean;
  title?: string;
}>) {
  return (
    <header className={cn("flex h-12 shrink-0 items-center gap-1 px-2", panelShown && "md:hidden")}>
      <Button
        aria-label="Open your chats"
        className="size-10"
        onClick={onOpenThreads}
        size="icon"
        type="button"
        variant="ghost"
      >
        <PanelLeftIcon aria-hidden="true" />
      </Button>
      <h1 className="truncate font-semibold">{title}</h1>
    </header>
  );
});

/** What went wrong with the last answer, with the one thing that helps. */
export function AgentChatProblem({
  onRetry,
  problem,
}: Readonly<{ onRetry?: () => void; problem: Problem }>) {
  const { description, title } = describeProblem(problem);
  // Signed out, the button is already where the composer was.
  const signIn = problem.problem === "PlanNotAllowed";
  const limit = problem.problem === "LimitReached";

  return (
    <Alert>
      {limit ? <OpenAiProviderIcon /> : <AlertCircleIcon aria-hidden="true" />}
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        <p>{description}</p>
        {problem.requestId ? (
          <p className="mt-1 text-xs opacity-80">Request {problem.requestId}</p>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-2">
          {signIn ? <ContinueWithChatGpt size="sm" /> : null}
          {limit ? (
            <Button
              className="no-underline!"
              nativeButton={false}
              render={<a href={USAGE_URL} rel="noreferrer" target="_blank" />}
              size="sm"
            >
              Manage usage
            </Button>
          ) : null}
          {onRetry ? (
            <Button onClick={onRetry} size="sm" type="button" variant="outline">
              Try again
            </Button>
          ) : null}
        </div>
      </AlertDescription>
    </Alert>
  );
}

export const AgentChatGreeting = memo(function AgentChatGreeting() {
  const { character } = useCharacter();
  const firstName = character?.name.split(" ")[0];
  return (
    <div className="mx-auto flex w-full max-w-[46rem] flex-1 flex-col justify-end px-4 pb-3 sm:px-6">
      <h2 className="text-4xl font-bold tracking-tight text-balance">
        {firstName ? `What do you need, ${firstName}?` : "What do you need?"}
      </h2>
    </div>
  );
});

/** Things worth asking that the AI can look up in the game, for whoever doesn't know where to start. */
export const AgentChatIdeas = memo(function AgentChatIdeas({
  onIdea,
}: Readonly<{ onIdea?: (idea: string) => void }>) {
  const { character } = useCharacter();
  const weapon = character?.jobIcon ?? "/game/icon/16.png";
  return (
    <div className="mx-auto w-full max-w-[46rem] flex-[1.35] px-4 sm:px-6">
      {onIdea ? (
        <ul className="flex flex-col">
          {[
            { icon: weapon, text: "Find a better weapon for me" },
            { icon: "/game/icon/65137.png", text: "How do I spend my tomestones?" },
            { icon: "/game/icon/61848.png", text: "What can I still do today?" },
          ].map(({ icon, text }) => (
            <li key={text}>
              <button
                className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-lg text-muted-foreground outline-none hover:bg-card hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring active:translate-y-px"
                onClick={() => onIdea(text)}
                type="button"
              >
                <GamePicture
                  className="size-7 object-contain"
                  fallback={<span className="size-7" />}
                  src={icon}
                />
                {text}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
});
