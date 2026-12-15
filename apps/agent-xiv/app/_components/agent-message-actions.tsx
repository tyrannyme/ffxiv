"use client";

import type { EveAuthorizationPart, EveDynamicToolPart } from "eve/react";
import { CheckCircleIcon, ExternalLinkIcon, KeyRoundIcon, XCircleIcon } from "lucide-react";
import type { FormEvent } from "react";

import {
  Confirmation,
  ConfirmationAccepted,
  ConfirmationRejected,
  ConfirmationRequest,
  ConfirmationTitle,
} from "@/components/ai-elements/confirmation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@/components/ui/questionnaire";

export type AgentInputResponse = {
  readonly optionId?: string;
  readonly requestId: string;
  readonly text?: string;
};

export function AuthorizationPrompt({ part }: Readonly<{ part: EveAuthorizationPart }>) {
  const isAuthorized = part.state === "completed" && part.outcome === "authorized";
  const isCompleted = part.state === "completed";
  const Icon = isAuthorized ? CheckCircleIcon : isCompleted ? XCircleIcon : KeyRoundIcon;

  return (
    <Alert aria-live="polite">
      <Icon aria-hidden="true" />
      <AlertTitle>{authorizationTitle(part)}</AlertTitle>
      <AlertDescription>
        <p>{authorizationDescription(part)}</p>
        {part.state === "required" && part.authorization?.userCode ? (
          <p>
            <span>Code: </span>
            <code className="rounded bg-background px-1.5 py-1 font-mono">
              {part.authorization.userCode}
            </code>
          </p>
        ) : null}
        {part.state === "required" && part.authorization?.url ? (
          <a
            className={buttonVariants({ size: "sm" })}
            href={part.authorization.url}
            rel="noreferrer"
            target="_blank"
          >
            Connect {part.displayName}
            <ExternalLinkIcon aria-hidden="true" data-icon="inline-end" />
          </a>
        ) : null}
      </AlertDescription>
    </Alert>
  );
}

export function InputRequestActions({
  canRespond,
  onInputResponses,
  part,
}: Readonly<{
  canRespond: boolean;
  onInputResponses: (responses: readonly AgentInputResponse[]) => void | Promise<void>;
  part: EveDynamicToolPart;
}>) {
  const request = part.toolMetadata?.eve?.inputRequest;
  if (!request) return null;

  const response = part.toolMetadata?.eve?.inputResponse;
  const questionnaire = response ? null : (
    <InputQuestionnaire
      canRespond={canRespond}
      onInputResponses={onInputResponses}
      request={request}
    />
  );

  if (!part.approval) return questionnaire;

  const approval =
    part.approval.approved === undefined
      ? { id: part.approval.id }
      : {
          approved: part.approval.approved,
          id: part.approval.id,
          reason: part.approval.reason,
        };

  return (
    <Confirmation approval={approval} state={part.state}>
      <ConfirmationRequest>
        {questionnaire ?? <ConfirmationTitle>{request.prompt}</ConfirmationTitle>}
      </ConfirmationRequest>
      <ConfirmationAccepted>Approved.</ConfirmationAccepted>
      <ConfirmationRejected>Declined.</ConfirmationRejected>
    </Confirmation>
  );
}

export function AgentInputRequestCard({
  canRespond,
  onInputResponses,
  part,
}: Readonly<{
  canRespond: boolean;
  onInputResponses: (responses: readonly AgentInputResponse[]) => void | Promise<void>;
  part: EveDynamicToolPart;
}>) {
  return (
    <div className="sticky bottom-2 isolate mx-auto w-full max-w-3xl px-4 pt-2 sm:px-6">
      <section
        aria-label="Response requested"
        className="scroll-fade-b max-h-[min(70svh,36rem)] w-full overflow-y-auto overscroll-contain rounded-lg border border-border bg-popover p-3 text-sm text-popover-foreground shadow-lg sm:p-4"
      >
        <InputRequestActions
          canRespond={canRespond}
          onInputResponses={onInputResponses}
          part={part}
        />
      </section>
    </div>
  );
}

function InputQuestionnaire({
  canRespond,
  onInputResponses,
  request,
}: Readonly<{
  canRespond: boolean;
  onInputResponses: (responses: readonly AgentInputResponse[]) => void | Promise<void>;
  request: NonNullable<NonNullable<EveDynamicToolPart["toolMetadata"]>["eve"]>["inputRequest"];
}>) {
  if (!request) return null;
  const choices = request.options ?? [];
  const items = [
    {
      choices: choices.map((option) => ({ value: option.id })),
      name: "response",
      required: true,
    },
  ];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canRespond) return;
    const rawValue = new FormData(event.currentTarget).get("response");
    if (typeof rawValue !== "string") return;
    const value = rawValue.trim();
    if (!value) return;
    const isKnownOption = choices.some((option) => option.id === value);
    void onInputResponses([
      isKnownOption
        ? { optionId: value, requestId: request.requestId }
        : { requestId: request.requestId, text: value },
    ]);
  };

  return (
    <Questionnaire items={items} onSubmit={submit} shortcuts="numbers">
      <QuestionnaireItem name="response" required>
        <QuestionnaireTitle>{request.prompt}</QuestionnaireTitle>
        {request.display === "confirmation" ? (
          <QuestionnaireDescription>
            Choose an option to continue this agent run.
          </QuestionnaireDescription>
        ) : null}
        {choices.length > 0 ? (
          <QuestionnaireChoices>
            {choices.map((option) => (
              <QuestionnaireChoice key={option.id} value={option.id}>
                {option.label}
                {option.description ? (
                  <QuestionnaireChoiceDescription>
                    {option.description}
                  </QuestionnaireChoiceDescription>
                ) : null}
              </QuestionnaireChoice>
            ))}
          </QuestionnaireChoices>
        ) : null}
        {request.allowFreeform || choices.length === 0 ? (
          <QuestionnaireInput
            aria-label="Another response"
            autoComplete="off"
            placeholder="Type your response…"
          />
        ) : null}
        <QuestionnaireError>Choose or enter a response.</QuestionnaireError>
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit disabled={!canRespond}>Send Response</QuestionnaireSubmit>
      </QuestionnaireActions>
    </Questionnaire>
  );
}

function authorizationTitle(part: EveAuthorizationPart): string {
  if (part.state === "required") return `Connect ${part.displayName}`;
  if (part.outcome === "authorized") return `${part.displayName} connected`;
  return `${part.displayName} authorization ${formatAuthorizationOutcome(part.outcome)}`;
}

function authorizationDescription(part: EveAuthorizationPart): string {
  if (part.state === "required") return part.description;
  if (part.outcome === "authorized") return `${part.displayName} connected.`;
  const reason = part.reason ? ` ${part.reason}` : "";
  return `${part.displayName} authorization ${formatAuthorizationOutcome(part.outcome)}.${reason}`;
}

function formatAuthorizationOutcome(outcome: NonNullable<EveAuthorizationPart["outcome"]>): string {
  return outcome === "timed-out" ? "timed out" : outcome;
}
