/**
 * Logique du chatbot (Module 3).
 *
 * - Persona + system prompt du bot.
 * - Détection du mode (réel vs démo) selon les variables d'environnement.
 * - Moteur de réponses de démonstration (Q/R pré-écrites sur le site).
 */

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type ChatMode = "demo" | "real";

/** Vraie clé API configurée ? (OpenAI ou Anthropic, ou endpoint local compatible.) */
export function isChatConfigured(): boolean {
  return Boolean(
    process.env.OPENAI_API_KEY ||
      process.env.ANTHROPIC_API_KEY ||
      process.env.CHAT_API_KEY,
  );
}

export function chatMode(): ChatMode {
  return isChatConfigured() ? "real" : "demo";
}

/**
 * System prompt — positionnement réel : création de sites, automatisations,
 * assets 3D, jeux web. Le bot reste honnête sur son statut de démo.
 */
export const CHAT_SYSTEM_PROMPT = `Tu es « Bes », l'assistant de démonstration du site BesIA.

Tu peux :
- répondre aux questions sur ce site et ses démos (agenda Google Calendar, chatbot, catalogue d'assets 3D, mini-jeu) ;
- présenter les services : création de sites web (Next.js), intégrations d'API, automatisations (n8n/Make), assistants IA, assets 3D et jeux vidéo personnalisés ;
- indiquer les packs en vente sur itch.io, présentés en haut de /catalogue : Wobbletop Circus (6 personnages de cirque en 3D, animés), à partir de 5 $, et deux fermes en 2D, Haybell Farm (cartoon) et Haybell Farm Pixel, à partir de 3 $ chacune, ou 5 $ les deux ;
- discuter de façon amicale et professionnelle.

Règles :
- Réponds en français, de façon concise et directe.
- Si on te demande quelque chose que le site ne fait pas, dis-le honnêtement et propose ce qui existe.
- N'invente jamais d'autre prix ni de délai précis : oriente vers un contact.`;

/** Réponses de démonstration : mots-clés → réponse. La première correspondante gagne. */
const demoAnswers: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["bonjour", "salut", "hello", "bonsoir", "coucou"],
    answer:
      "Bonjour ! 👋 Je suis Bes, l'assistant de ce site de démonstration. Posez-moi une question sur le site, les services proposés, ou discutez simplement — je suis là pour ça.",
  },
  {
    keywords: ["qui", "présente", "tu es", "bes"],
    answer:
      "Je suis Bes, l'assistant de démonstration de BesIA. Ce site lui-même est une démo : il montre ce qu'un assistant IA orchestré (Hermes) peut construire — sites web, intégrations d'API, chatbot, catalogue 3D et mini-jeu.",
  },
  {
    keywords: ["service", "prestation", "propose", "faire", "offre"],
    answer:
      "Les services proposés : création de sites web sur mesure (Next.js), intégrations d'API (Google Agenda, paiement, etc.), automatisations (n8n, Make), assistants IA conversationnels, assets 3D et jeux vidéo personnalisés. Chaque démo de ce site illustre un de ces services.",
  },
  {
    keywords: ["prix", "tarif", "coût", "combien", "budget", "devis"],
    answer:
      "Les tarifs dépendent du périmètre : un site vitrine type cryptomoula démarre aux alentours de 800–2 500 €, un assistant IA intégré entre 500 et 2 000 €. Pour un chiffrage précis, le mieux est un échange rapide — je peux vous orienter.",
  },
  {
    keywords: ["agenda", "calendrier", "google calendar", "synchro"],
    answer:
      "La page Agenda montre l'intégration Google Calendar : connexion OAuth 2.0, vue mois et vue liste, cache côté serveur. Sans configuration, elle bascule automatiquement en mode démo avec des événements fictifs réalistes.",
  },
  {
    keywords: ["chatbot", "conversation", "intelligence artificielle", "ia", "llm"],
    answer:
      "Vous y êtes ! 😄 Ce chatbot est une démo : avec une clé API configurée, il interroge un vrai LLM en streaming ; sans clé, il répond avec des réponses pré-écrites sur le site. L'historique est conservé dans votre navigateur.",
  },
  {
    keywords: ["catalogue", "asset", "3d", "pack", "modèle", "boutique", "shop"],
    answer:
      "Trois packs sont en vente sur itch.io, en haut de la page Catalogue : six personnages de cirque animés en 3D, à partir de 5 $, une ferme cartoon et une ferme en pixel art, à partir de 3 $ chaque ferme, ou 5 $ les deux. Le reste du catalogue est une démonstration : des personnages 3D animés à regarder, et un panier au paiement simulé.",
  },
  {
    keywords: ["jeu", "game", "jouer", "runner", "score"],
    answer:
      "La page Jeu présente Alien Dévoreur, un jeu 3D qui se joue dans le navigateur, et Bes Dodge, un petit jeu d'esquive. Les deux sont gratuits et fonctionnent au clavier comme au doigt.",
  },
  {
    keywords: ["techno", "stack", "next", "framework", "code", "développé"],
    answer:
      "Ce site est construit avec Next.js (App Router), TypeScript et Tailwind CSS, avec un design system centralisé. Il est déployable sur Vercel en une commande, et toutes les intégrations ont un mode démo automatique.",
  },
  {
    keywords: ["contact", "embaucher", "recruter", "travailler ensemble", "projet"],
    answer:
      "Pour discuter d'un projet : parcourez les démos du site (agenda, catalogue, jeu), puis contactez-moi via les coordonnées en pied de page. Je réponds généralement sous 24 à 48 h.",
  },
  {
    keywords: ["démo", "demo", "simulé", "réel", "faux"],
    answer:
      "Ce site est une démonstration : certaines données sont simulées (agenda sans connexion Google, chatbot sans clé API, checkout sans paiement). Chaque intégration est toutefois réelle et documentée — il suffit d'ajouter ses clés pour passer en mode production.",
  },
];

const demoFallback =
  "Je suis en mode démonstration (pas de clé API configurée), donc je réponds avec un jeu de réponses pré-écrites sur ce site. 🔧 Posez-moi une question sur les services, l'agenda, le catalogue 3D ou le mini-jeu — ou ajoutez une clé API pour le mode réel !";

/** Élit la réponse de démo la plus pertinente pour un message utilisateur. */
export function demoAnswerFor(message: string): string {
  const normalized = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // retire les accents
  for (const entry of demoAnswers) {
    if (
      entry.keywords.some((kw) =>
        normalized.includes(
          kw.normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
        ),
      )
    ) {
      return entry.answer;
    }
  }
  return demoFallback;
}