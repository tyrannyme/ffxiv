import type { ReactNode } from "react";

/** The words in what React shows. */
export function readText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return `${node}`;
  if (Array.isArray(node)) return node.map(readText).join("");
  if (node && typeof node === "object" && "props" in node)
    return readText((node.props as { children?: ReactNode }).children);
  return "";
}
