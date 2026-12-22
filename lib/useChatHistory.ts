"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChatMessage } from "@/lib/chat";

/**
 * Historique de conversation partagé entre le widget flottant et la page
 * /chatbot : localStorage + événement custom pour synchroniser les deux
 * surfaces en temps réel (même clé = même historique).
 */

export const CHAT_HISTORY_KEY = "no…y.v1";
const SYNC_EVENT = "nova-chat-history-updated";
const MAX_MESSAGES = 100;

function readHistory(): ChatMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CHAT_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (m: unknown): m is ChatMessage =>
        typeof m === "object" &&
        m !== null &&
        ((m as ChatMessage).role === "user" || (m as ChatMessage).role === "assistant") &&
        typeof (m as ChatMessage).content === "string",
    );
  } catch {
    return [];
  }
}

function writeHistory(messages: ChatMessage[]): void {
  window.localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages.slice(-MAX_MESSAGES)));
  window.dispatchEvent(new CustomEvent(SYNC_EVENT));
}

export function useChatHistory() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Lecture initiale + synchronisation entre widget et page.
  useEffect(() => {
    setMessages(readHistory());
    setHydrated(true);
    const sync = () => setMessages(readHistory());
    window.addEventListener(SYNC_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SYNC_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const appendMessages = useCallback((incoming: ChatMessage[]) => {
    setMessages((prev) => {
      const next = [...prev, ...incoming].slice(-MAX_MESSAGES);
      writeHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setMessages([]);
    writeHistory([]);
  }, []);

  return { messages, appendMessages, clearHistory, hydrated };
}