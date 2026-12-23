import assetsData from "@/data/assets.json";

/**
 * Couche données du catalogue (Module 4).
 * Les assets vivent dans /data/assets.json — remplaçable par une API/BDD
 * externe (même schéma) sans toucher aux composants.
 */

export const CATEGORIES = ["Personnages", "Props", "Environnements", "Véhicules"] as const;
export type Category = (typeof CATEGORIES)[number];

export type Asset = {
  id: string;
  name: string;
  category: Category;
  /** null : vrai modèle dont le prix n'est pas fixé, donc pas d'ajout au panier. */
  price: number | null;
  promoPrice?: number;
  formats: string[];
  meshes: number;
  polygons: number;
  isNew: boolean;
  isPromo: boolean;
  popularity: number;
  releaseDate: string;
  description: string;
  tags: string[];
  /** Vrai modèle de la bibliothèque : image et animations filmées dans public/catalogue/<id>/. */
  apercu?: { actions: { cle: string; nom: string }[]; animations: number; os: number };
};

export function cheminApercu(asset: Asset, fichier: string): string {
  return `/catalogue-3d/${asset.id}/${fichier}`;
}

export type SortKey = "populaire" | "prix-asc" | "prix-desc" | "nouveaute";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "populaire", label: "Sélection" },
  { value: "nouveaute", label: "Nouveautés" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
];

export function getAssets(): Asset[] {
  return assetsData.assets as Asset[];
}

export function getAssetById(id: string): Asset | undefined {
  return getAssets().find((a) => a.id === id);
}

/** Prix affiché : promo si active, sinon prix normal. */
export function effectivePrice(asset: Asset): number {
  return (asset.isPromo && asset.promoPrice != null ? asset.promoPrice : asset.price) ?? 0;
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(value);
}

export function formatPolygons(polygons: number): string {
  return polygons >= 1000 ? `${Math.round(polygons / 1000)}k` : String(polygons);
}

/** Filtres + tri combinables. */
export function filterAndSortAssets(
  assets: Asset[],
  options: { category?: Category | "Toutes"; maxPrice?: number; sort?: SortKey },
): Asset[] {
  let result = [...assets];
  if (options.category && options.category !== "Toutes") {
    result = result.filter((a) => a.category === options.category);
  }
  if (options.maxPrice != null) {
    result = result.filter((a) => a.price != null && effectivePrice(a) <= options.maxPrice!);
  }
  switch (options.sort) {
    case "prix-asc":
      result.sort((a, b) => Number(a.price == null) - Number(b.price == null) || effectivePrice(a) - effectivePrice(b));
      break;
    case "prix-desc":
      result.sort((a, b) => Number(a.price == null) - Number(b.price == null) || effectivePrice(b) - effectivePrice(a));
      break;
    case "nouveaute":
      result.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
      break;
    default:
      result.sort((a, b) => b.popularity - a.popularity);
  }
  return result;
}

/** Tranches de prix pour le filtre. */
export const PRICE_RANGES = [
  { label: "Jusqu'à 10 €", max: 10 },
  { label: "Jusqu'à 20 €", max: 20 },
  { label: "Jusqu'à 30 €", max: 30 },
  { label: "Tous les prix", max: undefined },
];