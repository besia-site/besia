"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { Asset } from "@/lib/catalog";
import { effectivePrice, formatPrice } from "@/lib/catalog";
import type { CartApi } from "@/lib/useCart";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { CloseIcon, TrashIcon } from "@/components/icons";
import { AssetPreview } from "./AssetCard";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  cart: CartApi;
  assetsById: Map<string, Asset>;
  onCheckout: () => void;
};

/**
 * Drawer latéral du panier (Module 4) : ajout/retrait/quantité, total,
 * bouton « Commander » qui ouvre le modal de checkout simulé.
 */
export function CartDrawer({ open, onClose, cart, assetsById, onCheckout }: CartDrawerProps) {
  // Fermeture au clavier + blocage du scroll tant que le drawer est ouvert.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const lines = cart.items
    .map((item) => ({ item, asset: assetsById.get(item.id) }))
    .filter((line): line is { item: typeof line.item; asset: Asset } => Boolean(line.asset));

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Panier">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-raised animate-rise">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-semibold">
            Panier{" "}
            {cart.count > 0 ? (
              <span className="text-sm font-medium text-muted">({cart.count} article{cart.count > 1 ? "s" : ""})</span>
            ) : null}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le panier"
            className="rounded-button p-1.5 text-muted hover:bg-surface-raised hover:text-foreground transition-colors cursor-pointer"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-muted">Votre panier est vide.</p>
            <Button variant="secondary" size="sm" onClick={onClose}>
              Continuer mes achats
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {lines.map(({ item, asset }) => (
                <li key={item.id} className="flex gap-3 py-4">
                  <Link href={`/catalogue/${asset.id}`} onClick={onClose} className="shrink-0">
                    <AssetPreview asset={asset} className="h-16 w-20 rounded-button" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/catalogue/${asset.id}`}
                        onClick={onClose}
                        className="truncate text-sm font-medium hover:text-accent-hover transition-colors"
                      >
                        {asset.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => cart.remove(item.id)}
                        aria-label={`Retirer ${asset.name} du panier`}
                        className="rounded-button p-1 text-muted hover:bg-danger/15 hover:text-danger transition-colors cursor-pointer"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-muted">{formatPrice(effectivePrice(asset))} / unité</p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-button border border-border">
                        <button
                          type="button"
                          onClick={() => cart.setQuantity(item.id, item.quantity - 1)}
                          aria-label="Diminuer la quantité"
                          className="px-2.5 py-1 text-muted hover:text-foreground cursor-pointer"
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center text-sm" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => cart.setQuantity(item.id, item.quantity + 1)}
                          aria-label="Augmenter la quantité"
                          className="px-2.5 py-1 text-muted hover:text-foreground cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm font-semibold">{formatPrice(effectivePrice(asset) * item.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-5 py-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-muted">Total</span>
                <span className="font-display text-xl font-bold">{formatPrice(cart.total)}</span>
              </div>
              <Button className="w-full" onClick={onCheckout} disabled={lines.length === 0}>
                Commander
              </Button>
              <p className="mt-2 text-center">
                <Badge variant="demo">Démo — aucun paiement réel</Badge>
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}