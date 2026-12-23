import Link from "next/link";
import type { Asset } from "@/lib/catalog";
import { effectivePrice, formatPolygons, formatPrice } from "@/lib/catalog";
import { Badge } from "@/components/Badge";
import { CubeIcon } from "@/components/icons";
import { VignetteAnimee } from "./AssetMedia";

/** Aperçu : le vrai modèle s'il existe, sinon un simple repère pour les packs d'exemple. */
export function AssetPreview({ asset, className = "" }: { asset: Asset; className?: string }) {
  if (asset.apercu) return <VignetteAnimee asset={asset} className={className} />;
  return (
    <div
      className={`flex items-center justify-center bg-surface-raised text-muted ${className}`}
      role="img"
      aria-label={`${asset.name}, pack d'exemple sans visuel`}
    >
      <CubeIcon className="h-12 w-12" />
    </div>
  );
}

type AssetCardProps = {
  asset: Asset;
  onAddToCart: (id: string) => void;
};

/** Carte asset du catalogue : aperçu, badges, prix, ajout au panier. */
export function AssetCard({ asset, onAddToCart }: AssetCardProps) {
  const price = effectivePrice(asset);

  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-border bg-surface shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-accent/60 hover:shadow-raised">
      <Link href={`/catalogue/${asset.id}`} className="block" aria-label={`Voir ${asset.name}`}>
        <AssetPreview asset={asset} className="aspect-square w-full" />
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex flex-wrap items-start gap-1.5">
          {asset.apercu ? <Badge variant="success">{asset.apercu.animations} animations</Badge> : <Badge>Exemple fictif</Badge>}
        </div>

        <h3 className="font-display text-base font-semibold leading-snug">
          <Link
            href={`/catalogue/${asset.id}`}
            className="transition-colors group-hover:text-accent-hover"
          >
            {asset.name}
          </Link>
        </h3>

        <p className="text-xs text-muted">
          {asset.apercu ? null : `${asset.meshes} meshes · `}
          {formatPolygons(asset.polygons)} polygones ·{" "}
          {asset.formats.join(", ")}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          {asset.price == null ? (
            <Link href={`/catalogue/${asset.id}`} className="bs-lien text-sm">
              Voir les actions
            </Link>
          ) : (
            <>
              <p className="flex items-baseline gap-2">
                <span className="font-display text-lg font-bold text-foreground">{formatPrice(price)}</span>
                {asset.isPromo ? (
                  <span className="text-sm text-muted line-through">{formatPrice(asset.price)}</span>
                ) : null}
              </p>
              <button type="button" onClick={() => onAddToCart(asset.id)} className="bs-bouton bs-bouton-petit bs-bouton-second">
                Ajouter
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}