"use client";

import { useEffect, useState } from "react";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { CloseIcon } from "@/components/icons";
import { BesFace } from "@/components/Logo";

/**
 * Widget de chat flottant, accessible depuis toutes les pages (monté dans
 * app/layout.tsx). Bouton bas-droite → panneau de conversation.
 * L'historique est partagé avec la page /chatbot (localStorage).
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);

  // Échap ferme le widget.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Bouton flottant */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fermer le chat" : "Ouvrir le chat"}
        aria-expanded={open}
        className="logo-vivant fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent-2 text-background shadow-lg shadow-accent-2/30 transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-2 md:bottom-6 md:right-6"
      >
        {open ? <CloseIcon className="h-6 w-6" /> : <BesFace className="h-10 w-10" />}
      </button>

      {/* Panneau */}
      {open && (
        <div
          role="dialog"
          aria-label="Chat de démonstration"
          className="fixed bottom-24 right-5 z-40 w-[min(24rem,calc(100vw-2.5rem))] overflow-hidden rounded-card border border-border bg-surface shadow-2xl shadow-black/40 md:bottom-28 md:right-6"
        >
          <ChatPanel variant="widget" onClose={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}