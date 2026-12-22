"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon, SparkIcon } from "./icons";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/agenda", label: "Agenda" },
  { href: "/chatbot", label: "Chatbot" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/jeu", label: "Jeu" },
];

/** Header partagé : identique sur les 5 pages, responsive (menu mobile). */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-button bg-accent/15 text-accent-hover">
            <SparkIcon className="h-5 w-5" />
          </span>
          Nova Studio
        </Link>

        {/* Navigation desktop */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={
                "rounded-button px-3.5 py-2 text-sm font-medium transition-colors " +
                (isActive(link.href)
                  ? "bg-accent/15 text-accent-hover"
                  : "text-muted hover:text-foreground hover:bg-surface-raised")
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Bouton menu mobile */}
        <button
          type="button"
          className="rounded-button p-2 text-muted hover:text-foreground hover:bg-surface-raised md:hidden cursor-pointer"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {/* Navigation mobile */}
      {open ? (
        <nav
          aria-label="Navigation principale (mobile)"
          className="border-t border-border bg-background px-4 pb-4 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={
                    "block rounded-button px-3.5 py-2.5 text-sm font-medium " +
                    (isActive(link.href)
                      ? "bg-accent/15 text-accent-hover"
                      : "text-muted hover:text-foreground hover:bg-surface-raised")
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}