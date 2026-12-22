import Link from "next/link";
import type { Asset } from "@/lib/catalog";
import { effectivePrice, formatPolygons, formatPrice } from "@/lib/catalog";
import { Badge } from "@/components/Badge";
import { CubeIcon } from "@/components/icons";

/**
 * Aperçu visuel placeholder : dégradé piloté par la teinte (`hue`) de l'asset.
 * 100 % CSS, aucune image externe — propre, léger et cohérent avec le design
 * system. Remplaçable par de vraies rendus via le champ `image` futur de
 * l'API/BDD qui alimentera /data/assets.json.
 */
export function AssetPreview({ asset, className = "" }: { asset: Asset; className?: string }) {
  const hue = asset.hue;
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 45% 16%) 0%, hsl(${(hue + 40) % 360} 55% 26%) 55%, hsl(${(hue + 80) % 360} 60% 34%) 100%)`,
      }}
      role="img"
      aria-label={`Aperçu du pack ${asset.name}`}
    >
      {/* Grille technique discrète, ambiance "asset 3D" */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
        aria-hidden="true"
      />
      <CubeIcon
        className="relative h-14 w-14 text-white/85 drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
        style={{ strokeWidth: 1.2 }}
      />
      <span className="absolute bottom-2 right-3 text-[10px] font-medium uppercase tracking-widest text-white/45">
        {asset.category}
      </span>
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
        <AssetPreview asset={asset} className="aspect-[4/3] w-full" />
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex flex-wrap items-start gap-1.5">
          {asset.isNew ? <Badge variant="success">Nouveau</Badge> : null}
          {asset.isPromo ? <Badge variant="warning">Promo</Badge> : null}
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
          {asset.meshes} meshes · {formatPolygons(asset.polygons)} polygones ·{" "}
          {asset.formats.join(", ")}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <p className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold text-foreground">
              {formatPrice(price)}
            </span>
            {asset.isPromo ? (
              <span className="text-sm text-muted line-through">{formatPrice(asset.price)}</span>
            ) : null}
          </p>
          <button
            type="button"
            onClick={() => onAddToCart(asset.id)}
            className="rounded-button border border-accent/40 bg-accent/15 px-3 py-1.5 text-xs font-medium text-accent-hover transition-colors hover:bg-accent hover:text-white cursor-pointer"
          >
            Ajouter
          </button>
        </div>
      </div>
    </article>
  );
}