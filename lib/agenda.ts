/**
 * Types et utilitaires de l'agenda (Module 2).
 */

export type EventCategory = "reunion" | "deadline" | "perso" | "focus";

export type AgendaEvent = {
  id: string;
  title: string;
  /** ISO 8601 — début de l'événement. */
  start: string;
  /** ISO 8601 — fin de l'événement. */
  end: string;
  allDay: boolean;
  location?: string;
  category: EventCategory;
};

export type AgendaResponse = {
  /** "demo" = jeu de données fictif, "google" = Google Calendar réel. */
  mode: "demo" | "google";
  /** true si les variables d'environnement Google sont configurées. */
  googleConfigured: boolean;
  events: AgendaEvent[];
  /** Message d'erreur éventuel (échec API Google) — affiché élégamment. */
  error?: string;
};

/** Vrai si la configuration Google Calendar est présente dans l'environnement. */
export function isGoogleConfigured(): boolean {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

/** Formate une date en français : "lundi 22 décembre". */
export function formatFrDate(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

/** Formate une heure : "14:30". */
export function formatFrTime(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}