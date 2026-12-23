import type { Metadata } from "next";
import { getAssets } from "@/lib/catalog";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Des personnages 3D animés à voir en mouvement : aliens, robots, monstres et artistes de cirque. Boutique de démonstration.",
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
      <DemoBanner message="Les personnages sont de vrais modèles, pas encore en vente. Les autres packs sont des exemples, et tout paiement est simulé." />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Catalogue d&apos;assets 3D</h1>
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