import { useId, useState } from "react";

import { Input } from "@/components/ui/input";
import { readError } from "@/lib/api";
import { saveName, useName } from "./use-agent-name";

/** What the player calls the AI. It saves when they leave it or press Enter. */
export function NameField() {
  const { custom, longest, normal } = useName();
  const [draft, setDraft] = useState<string>();
  const [problem, setProblem] = useState<string>();
  const id = useId();

  const save = async () => {
    if (draft === undefined) return;
    try {
      if (draft.trim() !== (custom ?? "")) await saveName(draft.trim());
      setDraft(undefined);
      setProblem(undefined);
    } catch (error) {
      setProblem(readError(error));
    }
  };
  return (
    <form
      className="space-y-1.5"
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <label className="block text-sm font-medium" htmlFor={id}>
        What you call it
      </label>
      <Input
        aria-describedby={`${id}-about`}
        aria-invalid={problem ? true : undefined}
        autoComplete="off"
        className="max-w-64"
        id={id}
        maxLength={longest}
        onBlur={() => void save()}
        onChange={(event) => setDraft(event.currentTarget.value)}
        placeholder={normal}
        value={draft ?? custom ?? ""}
      />
      <p className="text-sm text-muted-foreground" id={`${id}-about`} role="status">
        {problem ??
          (custom && draft === undefined
            ? `${custom} it is. Empty it to go back to ${normal}.`
            : "It listens to this name in the chat, and has it above its answers.")}
      </p>
    </form>
  );
}
