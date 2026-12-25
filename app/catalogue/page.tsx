import type { Metadata } from "next";
import { getAssets } from "@/lib/catalog";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { PacksEnVente } from "@/components/catalog/PacksEnVente";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Assets 2D et personnages 3D pour jeux vidéo",
  description:
    "Packs en vente pour vos jeux : personnages de cirque en 3D et dessins de ferme. Et 30 personnages animés à voir en mouvement.",
  alternates: { canonical: "/catalogue" },
};

/**
 * Page catalogue (Module 4). Les données vivent dans /data/assets.json —
 * ce fichier est volontairement isolé pour pouvoir être remplacé par une
 * API/BDD externe (même schéma) sans toucher aux composants.
 */
export default function CataloguePage() {
  const assets = getAssets();

  return (
    <>
      <DemoBanner message="Les trois packs du haut sont vraiment en vente, sur itch.io. Les personnages 3D présentés dessous ne le sont pas encore. Les autres packs sont des exemples, et le panier de cette page est simulé." />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Catalogue d&apos;assets</h1>
        <div className="mt-8">
          <PacksEnVente />
        </div>
        <h2 className="mt-16 font-display text-2xl font-bold">Assets 3D</h2>
        <p className="mt-2 max-w-2xl text-muted">
          {assets.filter((a) => a.apercu).length} personnages animés, à voir en mouvement. Ouvrez une
          fiche pour les faire marcher, courir, attaquer ou danser.
        </p>
        <div className="mt-8">
          <CatalogClient assets={assets} />
        </div>
      </div>
    </>
  );
}