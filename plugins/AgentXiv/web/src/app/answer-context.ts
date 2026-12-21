import { createContext } from "react";

/** Sends words as the player's next message, for a button on a card. Only the last answer has it. */
export const AnswerContext = createContext<((words: string) => void) | undefined>(undefined);
