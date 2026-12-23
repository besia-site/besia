import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Jouer à Alien Dévoreur",
  description: "La page de jeu d'Alien Dévoreur, jeu 3D dans le navigateur.",
  robots: { index: false },
};

/** Seule page qui charge le jeu : on n'y arrive qu'en cliquant sur « Jouer ». */
export default function JouerPage() {
  return (
    <div className="bs-cadre py-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h1 className="bs-h3">Alien Dévoreur</h1>
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="bs-lien" href="/jeu/alien-devoreur">Présentation et commandes</Link>
          <a className="bs-lien" href="/jeu-alien/index.html">Ouvrir en plein écran</a>
        </p>
      </div>
      <iframe
        className="bs-jeu"
        src="/jeu-alien/index.html"
        title="Alien Dévoreur, le jeu"
        allow="autoplay; fullscreen; gamepad; clipboard-write"
        allowFullScreen
      />
      <p className="bs-note">
        Environ 80 Mo à charger la première fois. Les achats proposés dans le jeu sont simulés.
      </p>
    </div>
  );
}
