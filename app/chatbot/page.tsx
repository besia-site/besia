import type { Metadata } from "next";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { Badge } from "@/components/Badge";
import { DemoBanner } from "@/components/DemoBanner";

export const metadata: Metadata = {
  title: "Tester un assistant IA pour site web",
  description:
    "Discutez avec Bes, l'assistante du site, sans inscription. Une démonstration de chatbot pour site web, avec des réponses écrites à l'avance.",
  alternates: { canonical: "/chatbot" },
};

/**
 * Page /chatbot — grand affichage de l'historique de conversation.
 * Même historique que le widget flottant (localStorage), donc les échanges
 * sont continus entre les deux surfaces.
 */
export default function ChatbotPage() {
  return (
    <>
      <DemoBanner message="Chatbot de démonstration — sans clé API, les réponses sont pré-écrites." />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-10 sm:px-6">
        <header className="space-y-3">
          <Badge variant="accent">Chatbot — démo live</Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Discutez avec Bes
          </h1>
          <p className="max-w-2xl text-muted">
            L&apos;historique de cette page est le même que celui du widget flottant
            (en bas à droite) : vos échanges sont continus d&apos;une page à l&apos;autre.
            Avec une clé API configurée, Bes interroge un vrai LLM en streaming ;
            sans clé, elle répond avec des réponses pré-écrites sur le site.
          </p>
        </header>

        {/* Grand panneau de conversation — hauteur fixe pour un défilement interne. */}
        <div className="h-[65vh] min-h-[420px]">
          <ChatPanel variant="page" />
        </div>

        <p className="text-xs text-muted">
          Les conversations sont stockées localement dans votre navigateur
          (localStorage) et ne sont jamais envoyées à un serveur tiers. Le bouton
          🗑 de l&apos;en-tête efface l&apos;historique.
        </p>
      </main>
    </>
  );
}