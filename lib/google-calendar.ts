import type { AgendaEvent, EventCategory } from "./agenda";

/**
 * Intégration Google Calendar (Module 2) — lecture seule.
 *
 * Flux OAuth 2.0 (Authorization Code) :
 *  1. /api/auth/google          → redirige vers le consentement Google.
 *  2. /api/auth/google/callback → échange le code, stocke le refresh token
 *     dans un cookie httpOnly (suffisant pour une démo ; en production,
 *     brancher une vraie session utilisateur — voir README).
 *  3. /api/agenda               → récupère les événements avec cache serveur.
 *
 * Variables d'environnement requises :
 *  - GOOGLE_CLIENT_ID
 *  - GOOGLE_CLIENT_SECRET
 *  - GOOGLE_REDIRECT_URI (optionnel, déduit de la requête sinon)
 *  - GOOGLE_CALENDAR_ID (optionnel, "primary" par défaut)
 */

const TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
const CONSENT_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
const CALENDAR_SCOPES = ["https://www.googleapis.com/auth/calendar.events.readonly"];
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export const GCAL_COOKIE = "gcal_r…oken";

type CachedEvents = { fetchedAt: number; events: AgendaEvent[] };

/** Cache mémoire simple, côté serveur (une entrée par instance serverless). */
let eventsCache: CachedEvents | null = null;

export function getRedirectUri(origin: string): string {
  return process.env.GOOGLE_REDIRECT_URI || `${origin}/api/auth/google/callback`;
}

/** URL de consentement Google (flux Authorization Code). */
export function getConsentUrl(origin: string, state: string): string {
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID ?? "",
    redirect_uri: getRedirectUri(origin),
    response_type: "code",
    scope: CALENDAR_SCOPES.join(" "),
    access_type: "offline",
    prompt: "consent",
    state,
  });
  return `${CONSENT_ENDPOINT}?${params.toString()}`;
}

/** Échange le code d'autorisation contre des tokens. */
export async function exchangeCodeForTokens(
  code: string,
  origin: string,
): Promise<{ accessToken: string; refreshToken?: string }> {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID ?? "",
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      redirect_uri: getRedirectUri(origin),
      grant_type: "authorization_code",
    }),
  });
  if (!response.ok) {
    throw new Error(`Échange de code impossible (${response.status})`);
  }
  const data = (await response.json()) as {
    access_token: string;
    refresh_token?: string;
  };
  return { accessToken: data.access_token, refreshToken: data.refresh_token };
}

/** Rafraîchit l'access token à partir du refresh token stocké. */
async function refreshAccessToken(refreshToken: string): Promise<string> {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      refresh_token: refreshToken,
      client_id: process.env.GOOGLE_CLIENT_ID ?? "",
      client_secret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      grant_type: "refresh_token",
    }),
  });
  if (!response.ok) {
    throw new Error("Rafraîchissement du token impossible — reconnectez Google Agenda.");
  }
  const data = (await response.json()) as { access_token: string };
  return data.access_token;
}

type GoogleEvent = {
  id: string;
  summary?: string;
  location?: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
};

/** Mappe un événement Google vers notre type interne. */
function mapGoogleEvent(event: GoogleEvent): AgendaEvent {
  const allDay = Boolean(event.start.date);
  const start = event.start.dateTime ?? event.start.date ?? new Date().toISOString();
  const end = event.end.dateTime ?? event.end.date ?? start;

  // Heuristique simple de catégorie (remplaçable par des libellés Google).
  const title = (event.summary ?? "").toLowerCase();
  let category: EventCategory = "reunion";
  if (title.includes("deadline") || title.includes("livraison") || title.includes("factur")) {
    category = "deadline";
  } else if (title.includes("focus") || title.includes("développement")) {
    category = "focus";
  } else if (title.includes("perso") || title.includes("famille") || title.includes("sport")) {
    category = "perso";
  }

  return {
    id: event.id,
    title: event.summary ?? "(Sans titre)",
    start,
    end,
    allDay,
    location: event.location,
    category,
  };
}

/**
 * Récupère les événements à venir du calendrier (avec cache mémoire de 5 min).
 * Lève une erreur en cas d'échec API — l'appelant gère l'état d'erreur.
 */
export async function fetchUpcomingEvents(
  refreshToken: string,
  forceRefresh = false,
): Promise<AgendaEvent[]> {
  if (!forceRefresh && eventsCache && Date.now() - eventsCache.fetchedAt < CACHE_TTL_MS) {
    return eventsCache.events;
  }

  const accessToken = await refreshAccessToken(refreshToken);
  const calendarId = process.env.GOOGLE_CALENDAR_ID || "primary";
  const timeMin = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(); // hier, pour inclure le jour même
  const params = new URLSearchParams({
    timeMin,
    maxResults: "50",
    singleEvents: "true",
    orderBy: "startTime",
  });

  const response = await fetch(
    `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?${params.toString()}`,
    { headers: { Authorization: `Bearer ${accessToken}` } },
  );

  if (!response.ok) {
    throw new Error(`Google Calendar a répondu ${response.status} — réessayez ou reconnectez le compte.`);
  }

  const data = (await response.json()) as { items?: GoogleEvent[] };
  const events = (data.items ?? []).map(mapGoogleEvent);
  eventsCache = { fetchedAt: Date.now(), events };
  return events;
}

/** Invalide le cache (bouton « Rafraîchir »). */
export function invalidateEventsCache(): void {
  eventsCache = null;
}