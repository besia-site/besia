import type { AgendaEvent } from "./agenda";

/**
 * Jeu de données de démonstration pour l'agenda.
 *
 * Les événements sont générés AUTOUR DU MOIS EN COURS pour que la vue mois
 * soit toujours peuplée, même sans configuration Google. Remplaçable par une
 * vraie source de données (API, BDD) plus tard.
 */

type DemoTemplate = {
  /** Jour du mois (1-28 pour rester valide tous les mois). */
  day: number;
  hour: number;
  minute: number;
  durationMinutes: number;
  title: string;
  location?: string;
  category: AgendaEvent["category"];
  allDay?: boolean;
};

const templates: DemoTemplate[] = [
  { day: 2, hour: 9, minute: 30, durationMinutes: 45, title: "Point d'équipe hebdomadaire", location: "Google Meet", category: "reunion" },
  { day: 3, hour: 14, minute: 0, durationMinutes: 120, title: "Sprint planning — refonte site client", location: "Bureau", category: "reunion" },
  { day: 5, hour: 10, minute: 0, durationMinutes: 60, title: "Livraison maquette v2", category: "deadline" },
  { day: 6, hour: 8, minute: 0, durationMinutes: 180, title: "Bloc focus — intégration API", category: "focus" },
  { day: 9, hour: 18, minute: 30, durationMinutes: 90, title: "Escalade — cours de guitare", location: "Mairie", category: "perso" },
  { day: 10, hour: 11, minute: 0, durationMinutes: 30, title: "Appel prospect — site vitrine", location: "Téléphone", category: "reunion" },
  { day: 12, hour: 17, minute: 0, durationMinutes: 60, title: "Deadline devis — projet e-commerce", category: "deadline" },
  { day: 13, hour: 9, minute: 0, durationMinutes: 240, title: "Journée focus — développement module", category: "focus" },
  { day: 15, hour: 12, minute: 30, durationMinutes: 60, title: "Déjeuner réseau — meetup dev", location: "Lyon Part-Dieu", category: "perso" },
  { day: 16, hour: 15, minute: 0, durationMinutes: 45, title: "Revue de code avec le client", location: "Google Meet", category: "reunion" },
  { day: 18, hour: 10, minute: 0, durationMinutes: 90, title: "Atelier design system", location: "Studio", category: "reunion" },
  { day: 19, hour: 23, minute: 59, durationMinutes: 1, title: "Livraison pack assets 3D", category: "deadline" },
  { day: 20, hour: 9, minute: 0, durationMinutes: 120, title: "Bloc focus — chatbot & streaming", category: "focus" },
  { day: 22, hour: 19, minute: 0, durationMinutes: 120, title: "Anniversaire de sœur", location: "Chez elle", category: "perso" },
  { day: 24, hour: 14, minute: 30, durationMinutes: 60, title: "Sprint review — démo interne", location: "Google Meet", category: "reunion" },
  { day: 26, hour: 10, minute: 0, durationMinutes: 60, title: "Deadline facturation mensuelle", category: "deadline" },
  { day: 27, hour: 16, minute: 0, durationMinutes: 90, title: "RDV coach professionnel", location: "Cabinet", category: "perso" },
];

/** Génère les événements de démo pour le mois demandé. */
export function buildDemoEvents(reference: Date = new Date()): AgendaEvent[] {
  const year = reference.getFullYear();
  const month = reference.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return templates
    .filter((template) => template.day <= daysInMonth)
    .map((template, index) => {
      const start = new Date(year, month, template.day, template.hour, template.minute, 0, 0);
      const end = new Date(start.getTime() + template.durationMinutes * 60_000);
      return {
        id: `demo-${index}`,
        title: template.title,
        start: start.toISOString(),
        end: end.toISOString(),
        allDay: template.allDay ?? false,
        location: template.location,
        category: template.category,
      };
    });
}