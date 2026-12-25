import type { MetadataRoute } from "next";
import { getAssets } from "@/lib/catalog";
import { SITE } from "@/lib/seo";

/** Pages à montrer dans les moteurs. Ajouter ici toute nouvelle page publique. */
const PAGES = ["/", "/agenda", "/chatbot", "/catalogue", "/jeu", "/jeu/alien-devoreur"];

export default function sitemap(): MetadataRoute.Sitemap {
  // Sans « apercu », la fiche est un exemple fictif : elle est en noindex.
  const fiches = getAssets().filter((a) => a.apercu).map((a) => `/catalogue/${a.id}`);
  return [...PAGES, ...fiches].map((chemin) => ({ url: SITE + chemin }));
}
