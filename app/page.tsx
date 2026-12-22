import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import {
  ArrowRightIcon,
  CalendarIcon,
  CartIcon,
  ChatIcon,
  CubeIcon,
  GamepadIcon,
  HomeIcon,
  PenIcon,
  PlugIcon,
  SparkIcon,
  TrophyIcon,
} from "@/components/icons";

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
    icon: <HomeIcon className="h-6 w-6" />,
    badge: "Vous y êtes",
  },
  {
    href: "/agenda",
    label: "Agenda synchronisé",
    description: "Vue mois + liste, synchronisation Google Calendar en mode réel, jeu de données démo sans configuration.",
    icon: <CalendarIcon className="h-6 w-6" />,
  },
  {
    href: "/chatbot",
    label: "Chatbot IA",
    description: "Assistant conversationnel avec streaming, historique de session et réponses de secours hors ligne.",
    icon: <ChatIcon className="h-6 w-6" />,
  },
  {
    href: "/catalogue",
    label: "Catalogue d'assets 3D",
    description: "Boutique complète : filtres, tri, fiches produit, panier persistant et checkout simulé.",
    icon: <CubeIcon className="h-6 w-6" />,
  },
  {
    href: "/jeu",
    label: "Mini-jeu web",
    description: "Endless runner jouable au clavier et au tactile, score persistant, ambiance arcade.",
    icon: <GamepadIcon className="h-6 w-6" />,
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
      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        {/* Halo décoratif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28">
          <div className="max-w-3xl">
            <div className="animate-rise">
              <Badge variant="accent">
                <SparkIcon className="h-3.5 w-3.5" />
                Site de démonstration
              </Badge>
            </div>
            <h1 className="animate-rise delay-1 mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Ce que l&apos;IA + un développeur peuvent construire{" "}
              <span className="text-accent-hover">ensemble</span>
            </h1>
            <p className="animate-rise delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              Un site vitrine complet : agenda synchronisé, chatbot IA, boutique d&apos;assets 3D
              et mini-jeu jouable. Chaque page est une démonstration live — explorez, testez,
              comparez.
            </p>
            <div className="animate-rise delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/catalogue" size="lg">
                Voir le catalogue
                <ArrowRightIcon className="h-4 w-4" />
              </Button>
              <Button href="/chatbot" variant="secondary" size="lg">
                <ChatIcon className="h-4 w-4" />
                Tester le chatbot
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Les 5 démos ===== */}
      <section aria-labelledby="title-demos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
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
              className={`animate-rise delay-${Math.min(index + 1, 4)} block focus:outline-none`}
            >
              <Card interactive className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-button bg-accent/15 text-accent-hover">
                    {demo.icon}
                  </span>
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

      {/* ===== CTA final ===== */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Card className="relative overflow-hidden px-6 py-12 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Envie d&apos;un site qui ressemble à ça — pour votre projet ?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Sites vitrines, outils internes, assistants IA, boutiques : le même niveau de soin,
              adapté à votre besoin.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href="/chatbot" size="lg">
                Discuter avec l&apos;assistant
              </Button>
              <Button href="/jeu" variant="secondary" size="lg">
                <GamepadIcon className="h-4 w-4" />
                Jouer à la démo
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </>
  );
}