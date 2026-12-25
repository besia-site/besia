/** Adresse officielle du site : canoniques, sitemap et données structurées en dépendent. */
export const SITE = "https://www.besia.fr";

/** Fil d'Ariane pour les moteurs de recherche. Chaque étape : [nom, chemin]. */
export function filAriane(etapes: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Accueil", "/"] as [string, string], ...etapes].map(([name, chemin], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: SITE + chemin,
    })),
  };
}
