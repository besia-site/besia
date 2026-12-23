"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Badge } from "@/components/Badge";
import { LogoPiece } from "@/components/Logo";
import { CloseIcon, SendIcon, TrashIcon } from "@/components/icons";
import { useChatHistory } from "@/lib/useChatHistory";
import type { ChatMessage } from "@/lib/chat";

/**
 * Panneaux de conversation partagés entre le widget flottant et la page /chatbot.
 * Même historique (localStorage), même rendu — seule la taille change.
 */

type Props = {
  variant?: "widget" | "page";
  onClose?: () => void;
};

type UiMessage = ChatMessage & { pending?: boolean };

export function ChatPanel({ variant = "widget", onClose }: Props) {
  const { messages, appendMessages, clearHistory, hydrated } = useChatHistory();
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [uiMessages, setUiMessages] = useState<UiMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Synchronise l'historique persisté avec l'affichage (widget ↔ page),
  // sauf pendant un streaming en cours (la bulle assistant vit en mémoire).
  useEffect(() => {
    if (streaming) return;
    setUiMessages(messages.map((m) => ({ ...m })));
  }, [messages, streaming]);

  // Auto-scroll vers le bas à chaque nouveau contenu.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [uiMessages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || streaming) return;
      setInput("");
      setStreaming(true);

      // Ajout optimiste : message utilisateur + bulle assistant en attente.
      const userMessage: ChatMessage = { role: "user", content: trimmed };
      appendMessages([userMessage]);
      setUiMessages((prev) => [
        ...prev.map((m) => ({ ...m })),
        userMessage,
        { role: "assistant", content: "", pending: true },
      ]);

      const historyForApi = [...messages, userMessage].slice(-20);
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: historyForApi }),
          signal: controller.signal,
        });
        if (!response.ok || !response.body) throw new Error("API indisponible");

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let answer = "";

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";
          for (const event of events) {
            const dataLine = event
              .split("\n")
              .find((l) => l.startsWith("data:"));
            if (!dataLine) continue;
            const data = dataLine.slice(5).trim();
            if (data === "[DONE]") continue;
            try {
              const parsed = JSON.parse(data);
              if (parsed.token) {
                answer += parsed.token;
                setUiMessages((prev) => {
                  const next = [...prev];
                  next[next.length - 1] = { role: "assistant", content: answer };
                  return next;
                });
              } else if (parsed.error) {
                answer += parsed.error;
                setUiMessages((prev) => {
                  const next = [...prev];
                  next[next.length - 1] = { role: "assistant", content: answer };
                  return next;
                });
              }
            } catch {
              // événement partiel — on ignore
            }
          }
        }

        // Persistance de la réponse finale.
        if (answer.trim()) {
          appendMessages([{ role: "assistant", content: answer }]);
        } else {
          // Réponse vide : retire la bulle pending et persiste un message d'erreur discret.
          setUiMessages((prev) => prev.slice(0, -1));
        }
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setUiMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = {
              role: "assistant",
              content: "⚠️ Impossible de joindre le service de chat. Réessayez dans un instant.",
            };
            return next;
          });
        }
      } finally {
        setStreaming(false);
        abortRef.current = null;
      }
    },
    [messages, streaming, appendMessages],
  );

  const isPage = variant === "page";

  return (
    <div
      className={
        isPage
          ? "flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface"
          : "flex h-full flex-col overflow-hidden"
      }
    >
      {/* En-tête */}
      <div className="flex items-center gap-3 border-b border-border bg-surface-raised px-4 py-3">
        <span className={streaming ? "bes-parle" : "logo-vivant"}>
          <LogoPiece name="bots" className="h-9 w-auto" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">Bes — assistant de démo</p>
          <p className="text-xs text-muted">
            {streaming ? "Réflexion en cours…" : "En ligne — posez votre question"}
          </p>
        </div>
        <button
          type="button"
          onClick={clearHistory}
          disabled={streaming || !hydrated}
          className="rounded-button p-1.5 text-muted transition-colors hover:bg-surface hover:text-foreground disabled:opacity-40"
          aria-label="Effacer la conversation"
          title="Effacer la conversation"
        >
          <TrashIcon className="h-4 w-4" />
        </button>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="rounded-button p-1.5 text-muted transition-colors hover:bg-surface hover:text-foreground"
            aria-label="Fermer le chat"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className={`flex-1 space-y-3 overflow-y-auto px-4 py-4 ${isPage ? "min-h-0" : "max-h-[50vh] min-h-[220px]"}`}
        aria-live="polite"
      >
        {hydrated && uiMessages.length === 0 && (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
            <Badge variant="accent">Mode démo ou réel selon votre clé API</Badge>
            <p className="max-w-[26ch] text-sm text-muted">
              Bonjour ! Je suis Bes. Questions sur le site, les services, ou simple discussion.
            </p>
          </div>
        )}
        {!hydrated && (
          <p className="text-sm text-muted">Chargement de l&apos;historique…</p>
        )}
        {uiMessages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={
                message.role === "user"
                  ? "max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-3.5 py-2 text-sm text-background"
                  : "max-w-[85%] rounded-2xl rounded-bl-sm border border-border bg-surface-raised px-3.5 py-2 text-sm text-foreground"
              }
            >
              {message.pending ? (
                <span className="inline-flex gap-1 py-0.5" aria-label="Bes rédige sa réponse">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-muted [animation-delay:300ms]" />
                </span>
              ) : (
                <span className="whitespace-pre-wrap break-words">{message.content}</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Saisie */}
      <form
        className="flex items-end gap-2 border-t border-border bg-surface-raised px-3 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          void send(input);
        }}
      >
        <label htmlFor={`chat-input-${variant}`} className="sr-only">
          Votre message
        </label>
        <textarea
          id={`chat-input-${variant}`}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void send(input);
            }
          }}
          placeholder="Écrivez votre message…"
          rows={isPage ? 2 : 1}
          className="min-h-[40px] flex-1 resize-none rounded-xl border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
        />
        <Button
          type="submit"
          variant="primary"
          size="sm"
          disabled={streaming || !input.trim()}
          aria-label="Envoyer"
        >
          <SendIcon className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}