import type { Metadata } from "next";
import { AgendaClient } from "@/components/agenda/AgendaClient";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Agenda web synchronisé avec Google Agenda",
  description:
    "Démonstration d'un agenda web en vue mois ou liste, synchronisé avec Google Agenda. Des événements fictifs s'affichent sans configuration.",
  alternates: { canonical: "/agenda" },
};

/** Route dynamique : searchParams (message post-OAuth) lu à la requête. */
export const instant = false;

const googleStatusMessages: Record<string, string> = {
  connecté: "Google Agenda connecté — vos événements réels s'affichent.",
  "non-configuré":
    "Google Agenda n'est pas configuré : ajoutez GOOGLE_CLIENT_ID et GOOGLE_CLIENT_SECRET dans .env.local (voir README).",
  refus: "Autorisation refusée ou annulée — le mode démo reste disponible.",
  erreur: "La connexion Google a échoué — réessayez, ou restez en mode démo.",
};

type AgendaPageProps = {
  searchParams: Promise<{ google?: string }>;
};

export default async function AgendaPage({ searchParams }: AgendaPageProps) {
  const { google } = await searchParams;
  const statusMessage = google ? googleStatusMessages[google] : undefined;

  return (
    <>
      <DemoBanner message="Site de démonstration — connectez Google Agenda pour la synchro réelle, ou explorez le jeu de données fictif." />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h1 className="font-display text-3xl font-bold sm:text-4xl">Agenda</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Vue mois et vue liste, synchronisées avec Google Calendar via OAuth 2.0. Sans
          configuration, un jeu d&apos;événements réalistes prend le relais — le site reste
          présentable en toutes circonstances.
        </p>
        {statusMessage ? (
          <p
            role="status"
            className="mt-4 rounded-button border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm text-accent-hover"
          >
            {statusMessage}
          </p>
        ) : null}
        <div className="mt-8">
          <AgendaClient />
        </div>
      </div>
    </>
  );
}