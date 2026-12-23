import type { Metadata } from "next";
import { DodgeGame } from "@/components/game/DodgeGame";

export const metadata: Metadata = {
  title: "Alien Dévoreur — jeu web 3D",
  description:
    "Alien Dévoreur : jeu d'aventure 3D jouable directement dans le navigateur, créé avec Godot. Démonstration de développement de jeux web par BesIA.",
};

/**
 * Page jeu : Alien Dévoreur (jeu Godot exporté en web) est mis en avant dans un
 * cadre « borne d'arcade », avec Bes Dodge en démo secondaire.
 */
export default function JeuPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* En-tête */}
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Alien Dévoreur</h1>
        <p className="mx-auto mt-2 max-w-2xl text-muted">
          Jeu d&apos;aventure 3D développé avec Godot, jouable directement dans votre navigateur —
          aucun téléchargement requis.
        </p>
      </div>

      {/* Cadre « borne d'arcade » — Alien Dévoreur */}
      <div className="relative mx-auto mt-8 max-w-4xl">
        {/* Liseré néon */}
        <div
          className="absolute -inset-1 rounded-3xl bg-gradient-to-b from-accent/60 via-accent/20 to-transparent blur-sm"
          aria-hidden="true"
        />
        <div className="relative rounded-3xl border border-border bg-surface p-3 shadow-raised sm:p-4">
          {/* Bandeau haut de borne */}
          <div className="mb-3 flex items-center justify-between rounded-t-xl border border-b-0 border-border bg-surface-raised px-4 py-2">
            <span className="font-display text-xs font-bold uppercase tracking-[0.25em] text-accent">
              ★ Alien Dévoreur ★
            </span>
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-danger/80" />
              <span className="h-2 w-2 rounded-full bg-warning/80" />
              <span className="h-2 w-2 rounded-full bg-success/80" />
            </span>
          </div>

          {/* Jeu */}
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
            <iframe
              src="/jeu-alien/index.html"
              title="Alien Dévoreur — jeu jouable"
              allow="autoplay; fullscreen; gamepad; clipboard-write"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          {/* Panneau bas de borne */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-xl border border-border bg-surface-raised px-4 py-3 text-xs text-muted">
            <span>
              Le jeu pèse ~90 Mo : le premier chargement peut prendre quelques secondes.
            </span>
            <a
              href="/jeu-alien/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent hover:underline"
            >
              Ouvrir en plein écran ↗
            </a>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        Créé comme démonstration de développement de jeux web — aucune donnée n&apos;est collectée.
      </p>

      {/* Démo secondaire : Bes Dodge */}
      <div className="mx-auto mt-16 max-w-3xl">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold">Et aussi : Bes Dodge</h2>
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
                ★ Bes Dodge ★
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
          Seuls votre meilleur score et votre top 5 restent sur cet appareil.
        </p>
      </div>
    </div>
  );
}