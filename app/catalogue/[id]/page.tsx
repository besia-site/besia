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
import { LecteurActions } from "@/components/catalog/AssetMedia";
import { JsonLd } from "@/components/JsonLd";
import { filAriane } from "@/lib/seo";

type PageProps = { params: Promise<{ id: string }> };

/** Génère toutes les fiches produit au build (pas de rendering à la demande). */
export function generateStaticParams() {
  return getAssets().map((asset) => ({ id: asset.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const asset = getAssetById(id);
  if (!asset) return { title: "Asset introuvable" };
  const canonical = `/catalogue/${asset.id}`;
  // Pack fictif : visible sur le site, mais hors des moteurs de recherche.
  if (!asset.apercu) {
    return { title: asset.name, description: asset.description, alternates: { canonical }, robots: { index: false } };
  }
  return {
    title: `${asset.name}, personnage 3D animé`,
    description: `${asset.description} Personnage 3D avec ${asset.apercu.animations} animations.`,
    alternates: { canonical },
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
      {asset.apercu ? (
        <JsonLd donnees={filAriane([["Catalogue", "/catalogue"], [asset.name, `/catalogue/${asset.id}`]])} />
      ) : null}
      <Link
        href="/catalogue"
        className="text-sm text-muted transition-colors hover:text-accent-hover"
      >
        ← Retour au catalogue
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          {asset.apercu ? (
            <LecteurActions asset={asset} />
          ) : (
            <AssetPreview asset={asset} className="aspect-square w-full rounded-card border border-border" />
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="accent">{asset.category}</Badge>
            {asset.apercu ? asset.tags.map((tag) => <Badge key={tag}>{tag}</Badge>) : <Badge>Exemple fictif</Badge>}
          </div>

          <h1 className="font-display text-3xl font-bold">{asset.name}</h1>
          <p className="text-muted">{asset.description}</p>

          <dl className="grid grid-cols-2 gap-3 rounded-card border border-border bg-surface p-4 text-sm">
            <div>
              <dt className="text-muted">{asset.apercu ? "Animations" : "Meshes"}</dt>
              <dd className="font-medium">{asset.apercu ? asset.apercu.animations : asset.meshes}</dd>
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
              <dt className="text-muted">{asset.apercu ? "Os du squelette" : "Statut"}</dt>
              <dd className="font-medium">{asset.apercu ? asset.apercu.os : "Pack d'exemple"}</dd>
            </div>
          </dl>

          {asset.price != null ? (
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-bold">{formatPrice(price)}</span>
              {asset.isPromo ? (
                <span className="text-lg text-muted line-through">{formatPrice(asset.price)}</span>
              ) : null}
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {asset.price != null ? <AddToCartButton assetId={asset.id} /> : null}
            <Button variant="secondary" href="/catalogue" className="sm:w-auto">
              Voir tout le catalogue
            </Button>
          </div>

          <p className="text-xs text-muted">
            {asset.apercu
              ? "Personnage créé avec l'aide de l'IA, puis animé dans Blender. Présenté en démonstration : il n'est pas encore en vente."
              : "Pack fictif, pour montrer le fonctionnement de la boutique. Achat simulé, aucun paiement réel."}
          </p>
        </div>
      </div>
    </div>
  );
}