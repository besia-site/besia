import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAssetById,
  getAssets,
  effectivePrice,
  formatPolygons,
  formatPrice,
} from "@/lib/catalog";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { AssetPreview } from "@/components/catalog/AssetCard";
import { AddToCartButton } from "@/components/catalog/AddToCartButton";

type PageProps = { params: Promise<{ id: string }> };

/** Génère les 14 fiches produit au build (pas de rendering à la demande). */
export function generateStaticParams() {
  return getAssets().map((asset) => ({ id: asset.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const asset = getAssetById(id);
  if (!asset) return { title: "Asset introuvable" };
  return {
    title: asset.name,
    description: asset.description,
  };
}

/** Fiche produit (Module 4) : aperçu, description, specs, prix, panier. */
export default async function AssetPage({ params }: PageProps) {
  const { id } = await params;
  const asset = getAssetById(id);
  if (!asset) notFound();

  const price = effectivePrice(asset);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        href="/catalogue"
        className="text-sm text-muted transition-colors hover:text-accent-hover"
      >
        ← Retour au catalogue
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          <AssetPreview asset={asset} className="aspect-[4/3] w-full rounded-card border border-border shadow-card" />
          <p className="mt-2 text-center text-xs text-muted">
            Aperçu placeholder — les rendus finaux seront injectés via la BDD.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{asset.category}</Badge>
            {asset.isNew ? <Badge variant="success">Nouveau</Badge> : null}
            {asset.isPromo ? <Badge variant="warning">Promo</Badge> : null}
          </div>

          <h1 className="font-display text-3xl font-bold">{asset.name}</h1>
          <p className="text-muted">{asset.description}</p>

          <dl className="grid grid-cols-2 gap-3 rounded-card border border-border bg-surface p-4 text-sm">
            <div>
              <dt className="text-muted">Meshes</dt>
              <dd className="font-medium">{asset.meshes}</dd>
            </div>
            <div>
              <dt className="text-muted">Polygones</dt>
              <dd className="font-medium">{formatPolygons(asset.polygons)}</dd>
            </div>
            <div>
              <dt className="text-muted">Formats</dt>
              <dd className="font-medium">{asset.formats.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-muted">Popularité</dt>
              <dd className="font-medium">{asset.popularity} ventes</dd>
            </div>
          </dl>

          <div className="flex items-center gap-3">
            <span className="font-display text-3xl font-bold">{formatPrice(price)}</span>
            {asset.isPromo ? (
              <span className="text-lg text-muted line-through">{formatPrice(asset.price)}</span>
            ) : null}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <AddToCartButton assetId={asset.id} />
            <Button variant="secondary" href="/catalogue" className="sm:w-auto">
              Voir les autres packs
            </Button>
          </div>

          <p className="text-xs text-muted">
            Licence d&apos;usage jeu vidéo et applications interactives. Achat simulé — aucun
            paiement réel n&apos;est effectué.
          </p>
        </div>
      </div>
    </div>
  );
}