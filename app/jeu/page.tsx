import type { Metadata } from "next";
import { DodgeGame } from "@/components/game/DodgeGame";

export const metadata: Metadata = {
  title: "Mini-jeu",
  description:
    "Nova Dodge : mini-jeu d'esquive jouable au clavier et au tactile, créé comme démonstration de développement de jeux web.",
};

/**
 * Page jeu (Module 5) : le mini-jeu est présenté dans un cadre inspiré des
 * bornes d'arcade, habillé avec les tokens du design system.
 */
export default function JeuPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Nova Dodge</h1>
        <p className="mx-auto mt-2 max-w-xl text-muted">
          Un endless dodge game écrit sur mesure : canvas, boucle rAF à delta-time, particules,
          sons de néon… jouable au clavier comme au doigt.
        </p>
      </div>

      {/* Cadre « borne d'arcade » */}
      <div className="relative mx-auto mt-8 max-w-md">
        {/* Liseré néon */}
        <div
          className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-accent/60 via-accent/20 to-transparent blur-sm"
          aria-hidden="true"
        />
        <div className="relative rounded-3xl border border-border bg-surface p-4 shadow-raised sm:p-5">
          {/* Bandeau haut de borne */}
          <div className="mb-4 flex items-center justify-between rounded-t-xl border border-b-0 border-border bg-surface-raised px-4 py-2">
            <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-accent">
              ★ Nova Dodge ★
            </span>
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-danger/80" />
              <span className="h-2 w-2 rounded-full bg-warning/80" />
              <span className="h-2 w-2 rounded-full bg-success/80" />
            </span>
          </div>

          <DodgeGame />

          {/* Panneau bas de borne */}
          <div className="mt-4 flex items-center justify-center gap-6 rounded-xl border border-border bg-surface-raised px-4 py-3">
            <span className="text-xs text-muted">
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono">←</kbd>{" "}
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono">→</kbd>{" "}
              déplacer
            </span>
            <span className="text-xs text-muted">
              <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono">Espace</kbd>{" "}
              rejouer (jeu focalisé)
            </span>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        Créé comme démonstration de développement de jeux web — aucune donnée n&apos;est collectée,
        seuls votre meilleur score et votre top 5 restent sur cet appareil.
      </p>
    </div>
  );
}