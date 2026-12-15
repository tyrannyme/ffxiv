import { Output, streamText } from "ai";
import { experimental_chatgpt } from "eve/models/openai";
import { z } from "zod";

import { THREAD_CLIENT_HEADER } from "@/app/_components/chat-thread-store";
import { publishThreadChange } from "@/lib/thread-change-events";
import { threadExists, updateGeneratedThreadMetadata } from "@/lib/thread-db";
import { THREAD_ICONS, type ThreadIconId, threadIconCatalogForPrompt } from "@/lib/thread-icons";

const titleModel = experimental_chatgpt("gpt-5.6-luna");

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!isTitleRequest(body)) {
    return Response.json(
      { error: "A thread and non-empty message are required." },
      { status: 400 },
    );
  }

  if (!threadExists(body.threadId)) {
    return Response.json({ error: "Thread not found." }, { status: 404 });
  }

  try {
    const result = streamText({
      maxOutputTokens: 80,
      model: titleModel,
      output: Output.object({
        schema: z.object({
          icon: z.enum(THREAD_ICONS.map((icon) => icon.id) as [ThreadIconId, ...ThreadIconId[]]),
          title: z.string().min(1).max(80),
        }),
      }),
      prompt: body.message.slice(0, 2_000),
      system:
        "Create metadata for a conversation that begins with the supplied user message. " +
        "The title must use 2 to 6 descriptive words in title case and capture the topic or intent, " +
        "not the literal wording. Pick exactly one required icon from this catalog:\n\n" +
        threadIconCatalogForPrompt(),
    });

    const generated = await result.output;
    const title = cleanTitle(generated.title);
    if (title.length === 0) throw new Error("The title model returned an empty response.");

    const update = updateGeneratedThreadMetadata(body.threadId, { icon: generated.icon, title });
    if (!update.thread) return Response.json({ error: "Thread not found." }, { status: 404 });
    publishThreadChange(request.headers.get(THREAD_CLIENT_HEADER) ?? undefined);
    return Response.json({ icon: update.thread.icon, title: update.thread.title });
  } catch (error) {
    console.error("Failed to generate a conversation title", error);
    return Response.json({ error: "Title generation failed." }, { status: 502 });
  }
}

function isTitleRequest(value: unknown): value is { message: string; threadId: string } {
  if (typeof value !== "object" || value === null) return false;
  return (
    "message" in value &&
    typeof value.message === "string" &&
    value.message.trim().length > 0 &&
    "threadId" in value &&
    typeof value.threadId === "string" &&
    value.threadId.length > 0
  );
}

function cleanTitle(value: string) {
  const firstLine = value.split("\n", 1)[0] ?? "";
  const unquoted = firstLine.trim().replace(/^["'`]+|["'`]+$/g, "");
  const compact = unquoted.replace(/\s+/g, " ").replace(/[.!?;:]+$/g, "");
  if (compact.length <= 48) return compact;

  const shortened = compact.slice(0, 48);
  const lastSpace = shortened.lastIndexOf(" ");
  return (lastSpace >= 24 ? shortened.slice(0, lastSpace) : shortened).trim();
}
