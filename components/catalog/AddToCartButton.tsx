"use client";

import { useState } from "react";
import { useCart } from "@/lib/useCart";
import { Button } from "@/components/Button";
import { CheckIcon } from "@/components/icons";

/** Bouton « Ajouter au panier » de la fiche produit, avec retour visuel. */
export function AddToCartButton({ assetId }: { assetId: string }) {
  const cart = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    cart.add(assetId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <Button onClick={handleAdd} className="w-full sm:w-auto">
      {added ? (
        <>
          <CheckIcon className="h-4.5 w-4.5" />
          Ajouté au panier
        </>
      ) : (
        "Ajouter au panier"
      )}
    </Button>
  );
}