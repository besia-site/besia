/**
 * Design tokens — source unique de vérité pour les valeurs utilisées en JS/TS
 * (canvas du jeu, couleurs dynamiques, etc.).
 *
 * ⚠️ Les mêmes valeurs sont déclarées en variables CSS dans `app/globals.css`
 * (bloc `@theme`). Toute modification ici doit être répercutée dans globals.css
 * et inversement — aucune couleur ne doit être codée en dur ailleurs.
 */

export const colors = {
  // Fonds
  background: "#0b0f19",
  surface: "#111a2e",
  surfaceRaised: "#172136",
  border: "#243049",

  // Texte
  foreground: "#e6eaf4",
  muted: "#8e9ab3",

  // Accents
  accent: "#7c6cff", // violet électrique (primaire)
  accentHover: "#9184ff",
  accent2: "#38bdf8", // bleu électrique (secondaire)

  // États
  success: "#34d399",
  warning: "#fbbf24",
  danger: "#fb7185",
} as const;

export const radii = {
  card: "0.875rem",
  button: "0.625rem",
  badge: "9999px",
} as const;

export const shadows = {
  card: "0 8px 30px rgba(3, 7, 18, 0.45)",
  raised: "0 12px 40px rgba(3, 7, 18, 0.6)",
  glow: "0 0 24px rgba(124, 108, 255, 0.35)",
} as const;

export const typography = {
  fontDisplay: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif",
  fontBody: "var(--font-inter), Inter, system-ui, sans-serif",
} as const;

/** Catégories d'événements de l'agenda (couleurs par catégorie). */
export const eventCategoryColors: Record<string, string> = {
  reunion: colors.accent,
  deadline: colors.danger,
  perso: colors.success,
  focus: colors.accent2,
};

export const eventCategoryLabels: Record<string, string> = {
  reunion: "Réunion",
  deadline: "Deadline",
  perso: "Perso",
  focus: "Focus",
};