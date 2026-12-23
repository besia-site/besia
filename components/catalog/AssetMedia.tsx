"use client";

import { useRef, useState } from "react";
import type { Asset } from "@/lib/catalog";
import { cheminApercu } from "@/lib/catalog";

/** Vignette d'un vrai modèle : image fixe, qui marche quand on la survole. */
export function VignetteAnimee({ asset, className = "" }: { asset: Asset; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const jouer = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void video.current?.play().catch(() => {});
  };
  const arreter = () => {
    if (!video.current) return;
    video.current.pause();
    video.current.load();
  };
  return (
    <video
      ref={video}
      className={`bg-surface-raised object-cover ${className}`}
      src={cheminApercu(asset, "marche.mp4")}
      poster={cheminApercu(asset, "image.jpg")}
      aria-label={`Aperçu 3D : ${asset.name}`}
      preload="none"
      muted
      loop
      playsInline
      onPointerEnter={jouer}
      onPointerLeave={arreter}
    />
  );
}

/** Fiche : le modèle en grand, et un bouton par action. */
export function LecteurActions({ asset }: { asset: Asset }) {
  const actions = asset.apercu?.actions ?? [];
  const [choix, setChoix] = useState<string | null>(null);
  return (
    <div>
      <video
        key={choix ?? "image"}
        className="aspect-square w-full rounded-card border border-border bg-surface-raised"
        src={choix ? cheminApercu(asset, `${choix}.mp4`) : undefined}
        poster={cheminApercu(asset, "image.jpg")}
        aria-label={`${asset.name}${choix ? `, action : ${actions.find((a) => a.cle === choix)?.nom}` : ""}`}
        autoPlay={choix !== null}
        muted
        loop
        playsInline
      />
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Choisir une action">
        {actions.map((action) => (
          <button
            key={action.cle}
            type="button"
            aria-pressed={choix === action.cle}
            onClick={() => setChoix(choix === action.cle ? null : action.cle)}
            className={`bs-bouton ${choix === action.cle ? "bs-bouton-principal" : "bs-bouton-second"}`}
          >
            {action.nom}
          </button>
        ))}
      </div>
      <p className="bs-note">Choisissez une action pour la voir bouger.</p>
    </div>
  );
}
