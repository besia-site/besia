import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { isGoogleConfigured, type AgendaResponse } from "@/lib/agenda";
import { buildDemoEvents } from "@/lib/demo-events";
import { fetchUpcomingEvents, GCAL_COOKIE, invalidateEventsCache } from "@/lib/google-calendar";

/**
 * GET /api/agenda
 *
 * - Google configuré + cookie de session présent → événements réels (cache 5 min).
 * - Sinon → jeu de données de démonstration (mode démo automatique).
 * - Échec API Google → réponse avec `error` (l'UI affiche un état élégant).
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const forceRefresh = url.searchParams.get("refresh") === "1";

  if (forceRefresh) invalidateEventsCache();

  const configured = isGoogleConfigured();
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get(GCAL_COOKIE)?.value;

  if (configured && refreshToken) {
    try {
      const events = await fetchUpcomingEvents(refreshToken, forceRefresh);
      const body: AgendaResponse = { mode: "google", googleConfigured: true, events };
      return NextResponse.json(body);
    } catch (error) {
      const body: AgendaResponse = {
        mode: "google",
        googleConfigured: true,
        events: [],
        error: error instanceof Error ? error.message : "Erreur inconnue Google Calendar.",
      };
      return NextResponse.json(body, { status: 200 });
    }
  }

  // Mode démo automatique — aucune configuration requise.
  const body: AgendaResponse = {
    mode: "demo",
    googleConfigured: configured,
    events: buildDemoEvents(),
  };
  return NextResponse.json(body);
}