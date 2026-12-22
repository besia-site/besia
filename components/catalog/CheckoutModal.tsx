"use client";

import { useState } from "react";
import type { Asset } from "@/lib/catalog";
import { effectivePrice, formatPrice } from "@/lib/catalog";
import type { CartApi } from "@/lib/useCart";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { CheckIcon } from "@/components/icons";

type CheckoutModalProps = {
  open: boolean;
  onClose: () => void;
  cart: CartApi;
  assetsById: Map<string, Asset>;
};

/**
 * Checkout SIMULÉ (Module 4) : récapitulatif de commande + confirmation.
 * Aucun paiement réel n'est effectué. Le composant est volontairement isolé :
 * pour brancher un vrai paiement (Stripe…), il suffit de remplacer le corps de
 * `confirmOrder` par un appel à l'API de paiement puis `cart.clear()`.
 */
export function CheckoutModal({ open, onClose, cart, assetsById }: CheckoutModalProps) {
  const [confirmed, setConfirmed] = useState(false);

  const lines = cart.items
    .map((item) => ({ item, asset: assetsById.get(item.id) }))
    .filter((line): line is { item: typeof line.item; asset: Asset } => Boolean(line.asset));

  const confirmOrder = () => {
    // Point de branchement futur : ici irait l'appel Stripe / API de paiement.
    setConfirmed(true);
    cart.clear();
  };

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={confirmed ? "Commande confirmée" : "Récapitulatif de commande"}
      footer={
        confirmed ? (
          <Button className="w-full" onClick={handleClose}>
            Fermer
          </Button>
        ) : (
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button variant="ghost" onClick={handleClose}>
              Annuler
            </Button>
            <Button onClick={confirmOrder} disabled={lines.length === 0}>
              Confirmer la commande (simulation)
            </Button>
          </div>
        )
      }
    >
      {confirmed ? (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckIcon className="h-6 w-6" />
          </span>
          <p className="font-medium">Merci ! Ceci est une simulation.</p>
          <p className="text-sm text-muted">
            Aucun paiement n&apos;a été effectué et aucune commande réelle n&apos;a été passée.
            En production, cette étape brancherait un prestataire de paiement (Stripe…).
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <p className="flex items-center gap-2 rounded-button border border-warning/40 bg-warning/10 px-3 py-2 text-xs text-warning">
            <Badge variant="demo">Démo</Badge>
            Aucun paiement réel n&apos;est effectué — la commande est simulée.
          </p>

          <ul className="divide-y divide-border">
            {lines.map(({ item, asset }) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="min-w-0 truncate">
                  {asset.name} <span className="text-muted">× {item.quantity}</span>
                </span>
                <span className="shrink-0 font-medium">
                  {formatPrice(effectivePrice(asset) * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="text-sm text-muted">Total</span>
            <span className="font-display text-lg font-bold">{formatPrice(cart.total)}</span>
          </div>
        </div>
      )}
    </Modal>
  );
}