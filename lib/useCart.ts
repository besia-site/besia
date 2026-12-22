"use client";

import { useCallback, useEffect, useState } from "react";
import { effectivePrice, getAssetById } from "./catalog";

/**
 * Panier du catalogue (Module 4).
 * Persisté en localStorage : rechargement de page = panier conservé.
 * Structure volontairement minimale pour rester branchable sur un vrai
 * backend (Stripe / API de commandes) plus tard.
 */

export type CartItem = { id: string; quantity: number };

const STORAGE_KEY = "***";

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // On ne garde que des lignes valides et correspondant à des assets existants.
    return parsed.flatMap((item: unknown) => {
      if (
        typeof item === "object" &&
        item !== null &&
        typeof (item as CartItem).id === "string" &&
        Number.isInteger((item as CartItem).quantity) &&
        (item as CartItem).quantity > 0 &&
        getAssetById((item as CartItem).id)
      ) {
        return [item as CartItem];
      }
      return [];
    });
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Stockage indisponible (navigation privée…) : le panier reste en mémoire.
  }
}

export type CartApi = {
  items: CartItem[];
  count: number;
  total: number;
  add: (id: string, quantity?: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
};

/** Hook panier : état React synchronisé avec localStorage (+ autres onglets). */
export function useCart(): CartApi {
  const [items, setItems] = useState<CartItem[]>([]);

  // Hydratation après montage (évite toute divergence SSR/client).
  useEffect(() => {
    setItems(readCart());
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setItems(readCart());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const commit = useCallback((next: CartItem[]) => {
    setItems(next);
    writeCart(next);
  }, []);

  const add = useCallback(
    (id: string, quantity = 1) => {
      setItems((current) => {
        const existing = current.find((item) => item.id === id);
        const next = existing
          ? current.map((item) =>
              item.id === id ? { ...item, quantity: item.quantity + quantity } : item,
            )
          : [...current, { id, quantity }];
        writeCart(next);
        return next;
      });
    },
    [],
  );

  const setQuantity = useCallback((id: string, quantity: number) => {
    setItems((current) => {
      const next =
        quantity <= 0
          ? current.filter((item) => item.id !== id)
          : current.map((item) => (item.id === id ? { ...item, quantity } : item));
      writeCart(next);
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((current) => {
      const next = current.filter((item) => item.id !== id);
      writeCart(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    writeCart([]);
  }, []);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => {
    const asset = getAssetById(item.id);
    return asset ? sum + effectivePrice(asset) * item.quantity : sum;
  }, 0);

  return { items, count, total, add, setQuantity, remove, clear };
}