import { Badge } from "./Badge";

/**
 * Bandeau discret indiquant que les données de la page sont simulées.
 * Affiché sur les pages concernées (agenda, chatbot, catalogue, jeu).
 */
export function DemoBanner({ message }: { message: string }) {
  return (
    <div className="border-b border-accent-2/20 bg-accent-2/5">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5 sm:px-6">
        <Badge variant="demo">Mode démo</Badge>
        <p className="text-xs text-muted sm:text-sm">{message}</p>
      </div>
    </div>
  );
}