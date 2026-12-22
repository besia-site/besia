import { NextResponse } from "next/server";
import {
  CHAT_SYSTEM_PROMPT,
  chatMode,
  demoAnswerFor,
  type ChatMessage,
} from "@/lib/chat";

/**
 * POST /api/chat — réponse du chatbot en streaming (SSE).
 *
 * Modes :
 *  - réel : OPENAI_API_KEY (ou CHAT_API_KEY + CHAT_BASE_URL/CHAT_MODEL pour un
 *    endpoint compatible/local) ou ANTHROPIC_API_KEY → appel LLM en streaming.
 *  - démo : aucune clé → réponse pré-écrite, découpée mot à mot pour l'effet
 *    machine à écrire.
 *
 * Format SSE émis : `data: {"token":"…"}\n\n` puis `data: [DONE]\n\n`.
 * En cas d'erreur LLM : `data: {"error":"…"}\n\n` puis [DONE].
 */

const OPENAI_DEFAULT_BASE = "https://api.openai.com/v1";
const ANTHROPIC_DEFAULT_BASE = "https://api.anthropic.com/v1";

function sseChunk(payload: object | string): string {
  return `data: ${typeof payload === "string" ? payload : JSON.stringify(payload)}\n\n`;
}

/** Découpe une réponse en tokens simples (mots + ponctuation) pour le streaming démo. */
function tokenize(text: string): string[] {
  return text.match(/\S+\s*|\s+/g) ?? [text];
}

async function streamDemoAnswer(answer: string): Promise<ReadableStream<Uint8Array>> {
  const encoder = new TextEncoder();
  const tokens = tokenize(answer);
  return new ReadableStream({
    async start(controller) {
      for (const token of tokens) {
        controller.enqueue(encoder.encode(sseChunk({ token })));
        await new Promise((r) => setTimeout(r, 45)); // effet machine à écrire
      }
      controller.enqueue(encoder.encode(sseChunk("[DONE]")));
      controller.close();
    },
  });
}

/** Streaming OpenAI-compatible (OpenAI, endpoint local, proxy…). */
async function streamOpenAiCompatible(messages: ChatMessage[]): Promise<ReadableStream<Uint8Array>> {
  const apiKey = process.env.OPENAI_API_KEY ?? process.env.CHAT_API_KEY!;
  const baseUrl = (process.env.CHAT_BASE_URL ?? OPENAI_DEFAULT_BASE).replace(/\/$/, "");
  const model = process.env.CHAT_MODEL ?? process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  const upstream = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      stream: true,
      messages: [
        { role: "system", content: CHAT_SYSTEM_PROMPT },
        ...messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    }),
  });

  if (!upstream.ok || !upstream.body) {
    throw new Error(`LLM indisponible (${upstream.status})`);
  }
  const body = upstream.body;

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  return new ReadableStream({
    async start(controller) {
      const reader = body.getReader();
      let buffer = "";
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            const data = trimmed.slice(5).trim();
            if (data === "[DONE]") {
              controller.enqueue(encoder.encode(sseChunk("[DONE]")));
              controller.close();
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const token = parsed.choices?.[0]?.delta?.content;
              if (token) controller.enqueue(encoder.encode(sseChunk({ token })));
            } catch {
              // ligne partielle ou keep-alive — on ignore
            }
          }
        }
        controller.enqueue(encoder.encode(sseChunk("[DONE]")));
        controller.close();
      } catch {
        controller.enqueue(encoder.encode(sseChunk({ error: "Flux LLM interrompu." })));
        controller.enqueue(encoder.encode(sseChunk("[DONE]")));
        controller.close();
      }
    },
  });
}

/** Streaming Anthropic (Messages API). */
async function streamAnthropic(messages: ChatMessage[]): Promise<ReadableStream<Uint8Array>> {
  const apiKey = process.env.ANTHROPIC_API_KEY!;
  const baseUrl = (process.env.ANTHROPIC_BASE_URL ?? ANTHROPIC_DEFAULT_BASE).replace(/\/$/, "");
  const model = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-5";

  const upstream = await fetch(`${baseUrl}/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 1024,
      stream: true,
      system: CHAT_SYSTEM_PROMPT,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    }),
  });

  if (!upstream.ok || !upstream.body) {
    throw new Error(`LLM indisponible (${upstream.status})`);
  }
  const body = upstream.body;

  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  return new ReadableStream({
    async start(controller) {
      const reader = body.getReader();
      let buffer = "";
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;
            try {
              const parsed = JSON.parse(trimmed.slice(5).trim());
              if (parsed.type === "content_block_delta" && parsed.delta?.text) {
                controller.enqueue(encoder.encode(sseChunk({ token: parsed.delta.text })));
              } else if (parsed.type === "message_stop") {
                controller.enqueue(encoder.encode(sseChunk("[DONE]")));
                controller.close();
                return;
              }
            } catch {
              // ligne partielle — on ignore
            }
          }
        }
        controller.enqueue(encoder.encode(sseChunk("[DONE]")));
        controller.close();
      } catch {
        controller.enqueue(encoder.encode(sseChunk({ error: "Flux LLM interrompu." })));
        controller.enqueue(encoder.encode(sseChunk("[DONE]")));
        controller.close();
      }
    },
  });
}

export async function POST(request: Request) {
  let body: { messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const messages = (body.messages ?? []).filter(
    (m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string",
  );
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) {
    return NextResponse.json({ error: "Message utilisateur manquant." }, { status: 400 });
  }

  // Historique borné : 20 derniers messages pour limiter le contexte.
  const context = messages.slice(-20);

  let stream: ReadableStream<Uint8Array>;
  const mode = chatMode();
  if (mode === "demo") {
    stream = await streamDemoAnswer(demoAnswerFor(lastUser.content));
  } else if (process.env.ANTHROPIC_API_KEY) {
    try {
      stream = await streamAnthropic(context);
    } catch (error) {
      stream = await streamDemoAnswer(
        `⚠️ ${error instanceof Error ? error.message : "Erreur LLM"} — je bascule en mode démonstration : ${demoAnswerFor(lastUser.content)}`,
      );
    }
  } else {
    try {
      stream = await streamOpenAiCompatible(context);
    } catch (error) {
      stream = await streamDemoAnswer(
        `⚠️ ${error instanceof Error ? error.message : "Erreur LLM"} — je bascule en mode démonstration : ${demoAnswerFor(lastUser.content)}`,
      );
    }
  }

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}