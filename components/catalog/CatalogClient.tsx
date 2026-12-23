"use client";

import { useMemo, useState } from "react";
import type { Asset, Category, SortKey } from "@/lib/catalog";
import { CATEGORIES, PRICE_RANGES, SORT_OPTIONS, filterAndSortAssets } from "@/lib/catalog";
import { useCart } from "@/lib/useCart";
import { Badge } from "@/components/Badge";
import { CartIcon } from "@/components/icons";
import { AssetCard } from "./AssetCard";
import { CartDrawer } from "./CartDrawer";
import { CheckoutModal } from "./CheckoutModal";

type CatalogClientProps = {
  assets: Asset[];
};

/**
 * Client du catalogue (Module 4) : filtres catégorie/prix + tri combinables,
 * grille responsive (2 col mobile → 4 col desktop), panier persistant et
 * checkout simulé.
 */
export function CatalogClient({ assets }: CatalogClientProps) {
  const [category, setCategory] = useState<Category | "Toutes">("Toutes");
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [sort, setSort] = useState<SortKey>("populaire");

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const cart = useCart();
  const assetsById = useMemo(() => new Map(assets.map((asset) => [asset.id, asset])), [assets]);
  const visible = useMemo(
    () => filterAndSortAssets(assets, { category, maxPrice, sort }),
    [assets, category, maxPrice, sort],
  );

  const openCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <section aria-label="Catalogue d'assets 3D">
      {/* Barre de filtres + tri */}
      <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-4 shadow-card sm:p-5">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par catégorie">
          {(["Toutes", ...CATEGORIES] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              aria-pressed={category === value}
              className={
                "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer " +
                (category === value
                  ? "border-accent bg-accent/15 text-accent-hover"
                  : "border-border bg-surface-raised text-muted hover:text-foreground hover:border-accent/50")
              }
            >
              {value}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
            Prix maximum
            <select
              value={maxPrice === undefined ? "" : String(maxPrice)}
              onChange={(event) =>
                setMaxPrice(event.target.value === "" ? undefined : Number(event.target.value))
              }
              className="h-10 rounded-button border border-border bg-surface-raised px-3 text-sm text-foreground focus:outline-2 focus:outline-accent"
            >
              {PRICE_RANGES.map((range) => (
                <option key={range.label} value={range.max === undefined ? "" : range.max}>
                  {range.label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
            Trier par
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="h-10 rounded-button border border-border bg-surface-raised px-3 text-sm text-foreground focus:outline-2 focus:outline-accent"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="ml-auto inline-flex h-10 items-center gap-2 rounded-button border border-accent/40 bg-accent/15 px-4 text-sm font-medium text-accent-hover transition-colors hover:bg-accent hover:text-background cursor-pointer"
          >
            <CartIcon className="h-4.5 w-4.5" />
            Panier
            {cart.count > 0 ? (
              <Badge variant="accent" className="min-w-6 justify-center">
                {cart.count}
              </Badge>
            ) : null}
          </button>
        </div>
      </div>

      {/* Grille : 2 colonnes mobile, 3 en tablette, 4 en desktop */}
      {visible.length === 0 ? (
        <p className="mt-8 rounded-card border border-border bg-surface p-8 text-center text-muted">
          Aucun asset ne correspond à ces filtres.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((asset) => (
            <AssetCard key={asset.id} asset={asset} onAddToCart={(id) => cart.add(id)} />
          ))}
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        assetsById={assetsById}
        onCheckout={openCheckout}
      />
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cart={cart}
        assetsById={assetsById}
      />
    </section>
  );
}