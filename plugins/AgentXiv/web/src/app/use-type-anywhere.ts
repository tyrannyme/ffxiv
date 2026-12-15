import { type RefObject, useEffect } from "react";

/** The composer has the keyboard when a chat opens, and gets it back when the player types or pastes with nothing selected. */
export function useTypeAnywhere(textareaRef: RefObject<HTMLTextAreaElement | null>) {
  useEffect(() => {
    const textarea = textareaRef.current;
    // On a touch screen this would open the keyboard over the chat.
    if (textarea && !window.matchMedia("(pointer: coarse)").matches) {
      textarea.focus();
      textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.isComposing || document.activeElement !== document.body) return;
      const isPaste = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "v";
      if (!isPaste && (event.ctrlKey || event.metaKey)) return;
      if (event.key.length !== 1 || event.key === " ") return;
      // The browser writes into the field that now has the keyboard.
      textareaRef.current?.focus();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [textareaRef]);
}
