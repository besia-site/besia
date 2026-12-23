"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { CalendarIcon } from "@/components/icons";
import {
  eventCategoryColors,
  eventCategoryLabels,
} from "@/lib/design-tokens";
import {
  formatFrDate,
  formatFrTime,
  type AgendaEvent,
  type AgendaResponse,
} from "@/lib/agenda";

type ViewMode = "mois" | "liste";

const WEEKDAYS = ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"];

/** Même jour calendaire (comparaison locale). */
function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

/** Construit la grille du mois (semaines commençant le lundi). */
function buildMonthGrid(cursor: Date): Date[] {
  const firstOfMonth = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  // Décalage pour commencer le lundi (getDay: 0 = dimanche).
  const offset = (firstOfMonth.getDay() + 6) % 7;
  const gridStart = new Date(firstOfMonth);
  gridStart.setDate(firstOfMonth.getDate() - offset);

  const cells: Date[] = [];
  for (let i = 0; i < 42; i += 1) {
    const cell = new Date(gridStart);
    cell.setDate(gridStart.getDate() + i);
    cells.push(cell);
  }
  return cells;
}

function EventChip({ event }: { event: AgendaEvent }) {
  const color = eventCategoryColors[event.category] ?? eventCategoryColors.reunion;
  return (
    <span
      className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full px-2 py-0.5 text-[11px] font-medium"
      style={{ backgroundColor: `${color}22`, color }}
      title={`${event.title}${event.location ? ` — ${event.location}` : ""}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
      <span className="truncate">{event.title}</span>
    </span>
  );
}

function EventRow({ event }: { event: AgendaEvent }) {
  const start = new Date(event.start);
  const color = eventCategoryColors[event.category] ?? eventCategoryColors.reunion;
  return (
    <li className="flex items-start gap-4 border-b border-border py-3.5 last:border-b-0">
      <div
        className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-button text-center"
        style={{ backgroundColor: `${color}18`, color }}
      >
        <span className="text-sm font-bold leading-none">{start.getDate()}</span>
        <span className="mt-0.5 text-[10px] uppercase leading-none">
          {new Intl.DateTimeFormat("fr-FR", { month: "short" }).format(start).replace(".", "")}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{event.title}</p>
        <p className="mt-0.5 text-sm text-muted">
          {event.allDay
            ? "Journée entière"
            : `${formatFrTime(start)} – ${formatFrTime(new Date(event.end))}`}
          {event.location ? ` · ${event.location}` : ""}
        </p>
      </div>
      <Badge
        className="shrink-0"
        // Couleur via token de catégorie (style inline autorisé : source = design-tokens).
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
        {eventCategoryLabels[event.category]}
      </Badge>
    </li>
  );
}

/**
 * Client de l'agenda : récupère /api/agenda, bascule mois/liste,
 * gère les états chargement / erreur / démo.
 */
export function AgendaClient() {
  const [data, setData] = useState<AgendaResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>("mois");
  const [cursor, setCursor] = useState(() => new Date());

  const load = useCallback(async (refresh = false) => {
    setLoading(true);
    setFetchError(null);
    try {
      const response = await fetch(`/api/agenda${refresh ? "?refresh=1" : ""}`, {
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`Service agenda indisponible (${response.status}).`);
      const body = (await response.json()) as AgendaResponse;
      setData(body);
      if (body.error) setFetchError(body.error);
    } catch (error) {
      setFetchError(error instanceof Error ? error.message : "Erreur réseau inconnue.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const events = data?.events ?? [];

  const eventsByDay = useMemo(() => {
    const map = new Map<string, AgendaEvent[]>();
    for (const event of events) {
      const key = new Date(event.start).toDateString();
      const list = map.get(key) ?? [];
      list.push(event);
      map.set(key, list);
    }
    return map;
  }, [events]);

  const upcoming = useMemo(() => {
    const now = Date.now();
    return [...events]
      .filter((event) => new Date(event.end).getTime() >= now)
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  }, [events]);

  const monthLabel = new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(cursor);

  const grid = useMemo(() => buildMonthGrid(cursor), [cursor]);
  const today = new Date();

  const changeMonth = (delta: number) => {
    setCursor((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1));
  };

  return (
    <div>
      {/* Barre d'outils */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-button border border-border bg-surface p-1" role="tablist" aria-label="Mode d'affichage">
          {(["mois", "liste"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={view === mode}
              onClick={() => setView(mode)}
              className={
                "rounded-button px-4 py-1.5 text-sm font-medium capitalize transition-colors cursor-pointer " +
                (view === mode
                  ? "bg-accent text-background"
                  : "text-muted hover:text-foreground")
              }
            >
              Vue {mode}
            </button>
          ))}
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => void load(true)}
          disabled={loading}
        >
          {loading ? "Chargement…" : "Rafraîchir"}
        </Button>

        {data?.googleConfigured ? (
          <Button href="/api/auth/google" size="sm">
            <CalendarIcon className="h-4 w-4" />
            Connecter mon Google Agenda
          </Button>
        ) : (
          <Badge variant="warning">
            Mode démo — connectez Google Agenda pour la synchro réelle
          </Badge>
        )}
      </div>

      {/* État d'erreur réseau / API */}
      {fetchError ? (
        <Card className="mt-6 border-danger/40">
          <p className="font-medium text-danger">Impossible de charger l&apos;agenda</p>
          <p className="mt-1.5 text-sm text-muted">{fetchError}</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={() => void load(true)}>
            Réessayer
          </Button>
        </Card>
      ) : null}

      {/* Chargement */}
      {loading && !data ? (
        <Card className="mt-6">
          <p className="text-sm text-muted">Chargement des événements…</p>
        </Card>
      ) : null}

      {/* Vue mois */}
      {data && !fetchError && view === "mois" ? (
        <Card className="mt-6 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl font-semibold capitalize">{monthLabel}</h2>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => changeMonth(-1)} aria-label="Mois précédent">
                ←
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCursor(new Date())}
              >
                Aujourd&apos;hui
              </Button>
              <Button variant="ghost" size="sm" onClick={() => changeMonth(1)} aria-label="Mois suivant">
                →
              </Button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-px overflow-hidden rounded-button border border-border bg-border" role="grid">
            {WEEKDAYS.map((weekday) => (
              <div
                key={weekday}
                className="bg-surface-raised px-2 py-2 text-center text-xs font-semibold uppercase tracking-wide text-muted"
                role="columnheader"
              >
                {weekday}
              </div>
            ))}
            {grid.map((cell) => {
              const inMonth = cell.getMonth() === cursor.getMonth();
              const isToday = isSameDay(cell, today);
              const dayEvents = eventsByDay.get(cell.toDateString()) ?? [];
              return (
                <div
                  key={cell.toISOString()}
                  role="gridcell"
                  className={
                    "min-h-20 bg-surface p-1.5 sm:min-h-24 " +
                    (inMonth ? "" : "opacity-40")
                  }
                >
                  <span
                    className={
                      "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium " +
                      (isToday ? "bg-accent text-background" : "text-muted")
                    }
                  >
                    {cell.getDate()}
                  </span>
                  <div className="mt-1 flex flex-col gap-1">
                    {dayEvents.slice(0, 2).map((event) => (
                      <EventChip key={event.id} event={event} />
                    ))}
                    {dayEvents.length > 2 ? (
                      <span className="px-1 text-[11px] text-muted">
                        +{dayEvents.length - 2} autre{dayEvents.length > 3 ? "s" : ""}
                      </span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Légende */}
          <div className="mt-4 flex flex-wrap gap-3">
            {Object.entries(eventCategoryLabels).map(([key, label]) => (
              <span key={key} className="inline-flex items-center gap-1.5 text-xs text-muted">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: eventCategoryColors[key] }}
                  aria-hidden="true"
                />
                {label}
              </span>
            ))}
          </div>
        </Card>
      ) : null}

      {/* Vue liste */}
      {data && !fetchError && view === "liste" ? (
        <Card className="mt-6">
          <h2 className="font-display text-xl font-semibold">
            Événements à venir
            <span className="ml-2 text-sm font-normal text-muted">
              ({upcoming.length})
            </span>
          </h2>
          {upcoming.length === 0 ? (
            <p className="mt-4 text-sm text-muted">
              Aucun événement à venir — ajoutez-en dans votre Google Agenda, ou connectez le
              calendrier pour voir vos rendez-vous réels.
            </p>
          ) : (
            <ul className="mt-2">
              {upcoming.map((event) => (
                <EventRow key={event.id} event={event} />
              ))}
            </ul>
          )}
        </Card>
      ) : null}
    </div>
  );
}