import type { Metadata } from "next";
import { getAssets } from "@/lib/catalog";
import { CatalogClient } from "@/components/catalog/CatalogClient";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Boutique de démonstration : packs d'assets 3D (personnages, props, environnements, véhicules) avec filtres, panier persistant et checkout simulé.",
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
      <DemoBanner message="Site de démonstration — assets fictifs, panier et checkout simulés (aucun paiement réel)." />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Catalogue d&apos;assets 3D</h1>
        <p className="mt-2 max-w-2xl text-muted">
          {assets.length} packs prêts pour l&apos;intégration : personnages, props, environnements
          et véhicules. Filtres, panier persistant et commande simulée — le tout branchable sur une
          vraie boutique.
        </p>
        <div className="mt-8">
          <CatalogClient assets={assets} />
        </div>
      </div>
    </>
  );
}