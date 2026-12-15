import { useCallback, useEffect, useRef, useState } from "react";

import type { Message } from "@/lib/api";
import type { DraftFile } from "@/lib/draft-files";

export type Draft = { files: readonly DraftFile[]; text: string };

export const EMPTY_DRAFT: Draft = { files: [], text: "" };
const SAVE_MS = 300;

/** Files are too large to save, so they only wait as long as the page is open. */
const files = new Map<string, readonly DraftFile[]>();
const storageKey = (chat: string) => `agent-xiv:draft:${chat}`;

function loadDraft(chat: string): Draft {
  return { files: files.get(chat) ?? [], text: localStorage.getItem(storageKey(chat)) ?? "" };
}

function saveDraft(chat: string, draft: Draft) {
  files.set(chat, draft.files);
  if (draft.text) localStorage.setItem(storageKey(chat), draft.text);
  else localStorage.removeItem(storageKey(chat));
}

export const forgetDraft = (chat: string) => saveDraft(chat, EMPTY_DRAFT);

export function readMessage({ parts }: Message): Draft {
  return {
    files: parts.filter((part) => part.type === "file"),
    text: parts.flatMap((part) => (part.type === "text" ? [part.text] : [])).join("\n"),
  };
}

/** The waiting messages that are being changed, by their ID. They stay open when the player looks at another chat. */
const edits = new Map<string, { chatId: string; draft: Draft; message: Message }>();

export function startEdit(chatId: string, message: Message) {
  edits.set(message.id, { chatId, draft: readMessage(message), message });
}

export const findEdit = (chatId: string) =>
  [...edits.values()].find((edit) => edit.chatId === chatId)?.message;

export const endEdit = (message: Message) => edits.delete(message.id);

/** The message was sent while the player was changing it. What they wrote becomes the draft, if there is none. */
export function rescueEdit(message: Message, draftKey: string) {
  const draft = edits.get(message.id)?.draft;
  edits.delete(message.id);
  // The files it had before went along with it.
  const added = draft?.files.filter((file) => file.file) ?? [];
  if (!draft || (draft.text === readMessage(message).text && added.length === 0)) return undefined;
  const { files: waiting, text } = loadDraft(draftKey);
  const isKept = text === "" && waiting.length === 0;
  if (isKept) saveDraft(draftKey, { files: added, text: draft.text });
  return { isKept, text: draft.text };
}

/** What the player has written in a chat and not sent. It is still there after a reload. */
export function useDraft(chat: string, editing?: Message) {
  const [draft, setDraft] = useState(() =>
    editing ? (edits.get(editing.id)?.draft ?? readMessage(editing)) : loadDraft(chat),
  );
  const latest = useRef(draft);
  const savedAs = useRef(chat);

  const editingId = editing?.id;
  const change = useCallback(
    (next: Partial<Draft>) => {
      latest.current = { ...latest.current, ...next };
      setDraft(latest.current);
      const edit = editingId ? edits.get(editingId) : undefined;
      if (edit) edit.draft = latest.current;
    },
    [editingId],
  );

  useEffect(() => {
    if (editing) return undefined;
    // A new chat got its name.
    if (savedAs.current !== chat) forgetDraft(savedAs.current);
    savedAs.current = chat;
    const timeout = window.setTimeout(() => saveDraft(chat, draft), SAVE_MS);
    return () => window.clearTimeout(timeout);
  }, [chat, draft, editing]);

  useEffect(() => {
    if (editing) return undefined;
    const save = () => saveDraft(savedAs.current, latest.current);
    window.addEventListener("pagehide", save);
    return () => {
      window.removeEventListener("pagehide", save);
      save();
    };
  }, [editing]);

  return { change, draft, latest };
}
