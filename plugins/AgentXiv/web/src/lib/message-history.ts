/** Where the player is in what they sent before. `text` tells whether they changed it since. */
export type HistoryPosition = { index: number; text: string };

/** The message before or after the recalled one. Nothing when the key should move the caret instead. */
export function stepHistory(
  sent: readonly string[],
  position: HistoryPosition | undefined,
  current: string,
  step: -1 | 1,
): { position?: HistoryPosition; text: string } | undefined {
  const isRecalled = position !== undefined && position.text === current;
  if (!isRecalled && (step === 1 || current !== "")) return undefined;
  const index = isRecalled ? position.index + step : sent.length - 1;
  const text = sent[index];
  if (text !== undefined) return { position: { index, text }, text };
  return step === 1 ? { text: "" } : undefined;
}
