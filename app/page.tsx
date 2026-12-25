import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import {
  ArrowRightIcon,
  CartIcon,
  PenIcon,
  PlugIcon,
  TrophyIcon,
} from "@/components/icons";
import { Appel, Ouverture, Vitrine } from "@/components/ds";
import { AgendaPiece, LogoPiece } from "@/components/Logo";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/seo";

/** Titre et description : ceux par défaut, dans app/layout.tsx. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

const donnees = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${SITE}/#site`, name: "BesIA", url: `${SITE}/`, inLanguage: "fr", publisher: { "@id": `${SITE}/#organisation` } },
    { "@type": "Organization", "@id": `${SITE}/#organisation`, name: "BesIA", url: `${SITE}/`, logo: `${SITE}/apple-icon.png` },
  ],
};

type Demo = {
  href: string;
  label: string;
  description: string;
  icon: ReactNode;
  badge?: string;
};

const demos: Demo[] = [
  {
    href: "/",
    label: "Cette page",
    description: "La landing que vous lisez : design system unique, composants partagés, responsive.",
    icon: <LogoPiece name="sites" className="h-11 w-auto" />,
    badge: "Vous y êtes",
  },
  {
    href: "/agenda",
    label: "Agenda synchronisé",
    description: "Vue mois + liste, synchronisation Google Calendar en mode réel, jeu de données démo sans configuration.",
    icon: <AgendaPiece className="h-11 w-auto" />,
  },
  {
    href: "/chatbot",
    label: "Chatbot IA",
    description: "Assistant conversationnel avec streaming, historique de session et réponses de secours hors ligne.",
    icon: <LogoPiece name="bots" className="h-11 w-auto" />,
  },
  {
    href: "/catalogue",
    label: "Catalogue d'assets",
    description: "Packs 2D et 3D en vente, personnages 3D animés et boutique de démonstration : filtres, tri, fiches produit, panier persistant et checkout simulé.",
    icon: <LogoPiece name="assets" className="h-11 w-auto" />,
  },
  {
    href: "/jeu",
    label: "Jeux web",
    description: "Alien Dévoreur, un jeu 3D complet, et Bes Dodge, un petit jeu d'esquive. Au clavier ou au doigt.",
    icon: <LogoPiece name="jeux" className="h-11 w-auto" />,
  },
];

const skills = [
  {
    icon: <PlugIcon className="h-5 w-5" />,
    title: "Intégration d'APIs",
    text: "Google Calendar, LLM, paiement… des services externes branchés proprement, avec repli élégant en mode démo.",
  },
  {
    icon: <PenIcon className="h-5 w-5" />,
    title: "Génération de contenu",
    text: "Textes, visuels et données réalistes produits et intégrés directement dans l'interface.",
  },
  {
    icon: <CartIcon className="h-5 w-5" />,
    title: "E-commerce",
    text: "Catalogue, panier persistant, checkout structuré pour brancher Stripe ou tout autre prestataire.",
  },
  {
    icon: <TrophyIcon className="h-5 w-5" />,
    title: "Gamification",
    text: "Des jeux web légers et soignés pour engager vos visiteurs, du simple score à la boucle de jeu complète.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd donnees={donnees} />
      <Ouverture
        titre="Ce que l'IA + un développeur peuvent construire ensemble"
        chapo="Un site vitrine complet : agenda synchronisé, chatbot IA, boutique d'assets 3D et mini-jeu jouable. Chaque page est une démonstration live : explorez, testez, comparez."
        action={{ href: "/catalogue", label: "Voir le catalogue" }}
        action2={{ href: "/chatbot", label: "Tester le chatbot" }}
      />

      <Vitrine
        titre="Nos premiers packs sont en vente"
        texte="Six personnages de cirque animés en 3D, et deux fermes complètes en style cartoon ou en pixel art. À partir de 3 $, avec un échantillon gratuit."
        image="/images/pack-ferme-scene.jpg"
        alt="Une ferme dessinée en style cartoon, composée avec les images du pack Haybell Farm."
        action={{ href: "/catalogue#packs", label: "Voir les packs" }}
      />

      {/* ===== Les 5 démos ===== */}
      <section aria-labelledby="title-demos" className="mx-auto max-w-6xl border-t border-border px-4 py-16 sm:px-6">
        <h2 id="title-demos" className="font-display text-2xl font-bold sm:text-3xl">
          Les 5 démos
        </h2>
        <p className="mt-2 max-w-2xl text-muted">
          Cinq surfaces, un seul design system. Chaque carte mène à une fonctionnalité réelle —
          ou à une démonstration clairement signalée.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demos.map((demo, index) => (
            <Link
              key={demo.href + demo.label}
              href={demo.href}
              className={`logo-survol animate-rise delay-${Math.min(index + 1, 4)} block focus:outline-none`}
            >
              <Card interactive className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  {demo.icon}
                  <Badge variant={demo.badge ? "default" : "success"}>
                    {demo.badge ?? "Démo live"}
                  </Badge>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{demo.label}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{demo.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-hover">
                  Explorer
                  <ArrowRightIcon className="h-4 w-4" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== Compétences ===== */}
      <section aria-labelledby="title-skills" className="border-y border-border bg-surface/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="title-skills" className="font-display text-2xl font-bold sm:text-3xl">
            Ce que l&apos;assistant sait faire
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Ce site a été conçu, codé et testé par un développeur senior secondé par un agent IA
            orchestré. Voici les compétences démontrées.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {skills.map((skill) => (
              <Card key={skill.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-button bg-accent-2/15 text-accent-2">
                  {skill.icon}
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold">{skill.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{skill.text}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Appel
        offre="sites"
        titre="Envie d'un site qui ressemble à ça, pour votre projet ?"
        texte="Sites vitrines, outils internes, assistants IA, boutiques : le même niveau de soin, adapté à votre besoin."
        action={{ href: "/chatbot", label: "Discuter avec l'assistant" }}
      />
    </>
  );
}