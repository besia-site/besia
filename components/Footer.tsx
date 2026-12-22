import Link from "next/link";
import { SparkIcon } from "./icons";

const footerLinks = [
  { href: "/", label: "Accueil" },
  { href: "/agenda", label: "Agenda" },
  { href: "/chatbot", label: "Chatbot" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/jeu", label: "Jeu" },
];

/** Année du copyright — constante pour rester compatible avec le prerender (cacheComponents). */
const COPYRIGHT_YEAR = 2026;

/** Footer partagé : identique sur les 5 pages. */
export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 font-display text-base font-semibold">
            <SparkIcon className="h-5 w-5 text-accent-hover" />
            Nova Studio
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Site de démonstration : sites web, intégrations d&apos;API, assistants IA,
            boutiques d&apos;assets 3D et jeux web — conçus et orchestrés avec Hermes.
          </p>
        </div>

        <nav aria-label="Liens du pied de page">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">Navigation</p>
          <ul className="mt-3 flex flex-col gap-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-muted">À propos</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Ce site est une vitrine de compétences. Les données présentées (agenda,
            catalogue, paiement) sont simulées sauf mention contraire.
          </p>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {COPYRIGHT_YEAR} Nova Studio — Site de démonstration.</p>
          <p>Construit avec Next.js, TypeScript et Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}