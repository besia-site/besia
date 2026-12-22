# Site de démonstration — « Hermes en action »

Site vitrine de démonstration montrant ce qu'un assistant IA orchestré peut construire :
landing, agenda synchronisé Google Calendar, chatbot, catalogue d'assets 3D et mini-jeu.

> ⚠️ Site de démonstration — certaines données sont simulées (mode démo automatique).

## Lancer en local

```bash
npm install
npm run dev
# → http://localhost:3000
```

Build de production :

```bash
npm run build
npm start
```

## Déployer sur Vercel

1. Pousser le repo sur GitHub/GitLab.
2. « Import Project » sur [vercel.com/new](https://vercel.com/new).
3. Ajouter les variables d'environnement ci-dessous (si besoin) → Deploy.

Aucune configuration n'est requise pour que le site fonctionne : chaque intégration
bascule automatiquement en **mode démo** si ses variables d'environnement sont absentes.

## Variables d'environnement

| Variable | Rôle | Sans elle |
|---|---|---|
| `GOOGLE_CLIENT_ID` | OAuth Google Calendar (Module 2) | Mode démo : événements fictifs |
| `GOOGLE_CLIENT_SECRET` | OAuth Google Calendar (Module 2) | Mode démo : événements fictifs |
| `GOOGLE_REDIRECT_URI` | Optionnel — déduit de la requête sinon | — |
| `GOOGLE_CALENDAR_ID` | Optionnel — `primary` par défaut | — |

Copier `.env.example` vers `.env.local` et remplir les clés. **Ne jamais committer `.env.local`.**

## Activer la synchro Google Calendar (OAuth 2.0)

1. Créer un projet sur [console.cloud.google.com](https://console.cloud.google.com).
2. Activer l'**Google Calendar API** (APIs & Services → Library → Google Calendar API → Enable).
3. Configurer l'écran de consentement OAuth (APIs & Services → OAuth consent screen) :
   - type **External**, nom de l'app, e-mail d'assistance ;
   - ajouter le scope `https://www.googleapis.com/auth/calendar.events.readonly`.
4. Créer des identifiants (APIs & Services → Credentials → Create credentials →
   **OAuth client ID** → type **Web application**) :
   - **Authorized JavaScript origins** : `http://localhost:3000` (dev) et votre domaine de prod ;
   - **Authorized redirect URIs** : `http://localhost:3000/api/auth/google/callback`
     et `https://votre-domaine/api/auth/google/callback`.
5. Reporter `client_id` et `client_secret` dans `.env.local` (ou dans les variables
   d'environnement Vercel).
6. Redémarrer le serveur, puis cliquer « Connecter mon Google Agenda » sur `/agenda`.

> ⚠️ Démo : le refresh token est stocké dans un cookie httpOnly (30 jours), suffisant
> pour une session unique. En production, brancher une vraie session utilisateur
> (stockage serveur par utilisateur, chiffrement des tokens).

## Activer le chatbot réel (Module 3)

Le chatbot fonctionne sans configuration en **mode démo** (réponses pré-écrites,
streaming simulé). Pour le brancher sur un vrai modèle :

1. Copier `.env.example` vers `.env.local`.
2. Décommenter et remplir **une** des options :
   - `OPENAI_API_KEY` (+ optionnellement `CHAT_BASE_URL` pour un endpoint
     compatible OpenAI : LM Studio, Ollama, proxy…) et `CHAT_MODEL` ;
   - ou `ANTHROPIC_API_KEY` (+ `ANTHROPIC_MODEL`).
3. Redémarrer le serveur — le widget bascule automatiquement en mode réel.

## Catalogue & jeu (Modules 4-5)

- **Catalogue** : les assets vivent dans `data/assets.json` (fichier commenté,
  remplaçable par une API/BDD externe au même schéma). Panier persisté en
  localStorage ; checkout **simulé** — aucun paiement réel. Pour brancher un
  vrai paiement, remplacer le corps de `confirmOrder` dans
  `components/catalog/CheckoutModal.tsx`.
- **Jeu** (`/jeu`) : `components/game/DodgeGame.tsx`, canvas autonome.
  Meilleur score et top 5 stockés en localStorage (clé `nova-dodge-top5`).

## Structure

- `lib/design-tokens.ts` — design system unique (couleurs, typo, rayons) ; aucune couleur en dur ailleurs.
- `components/` — composants partagés (Header, Footer, Button, Card, Badge, Modal, Input, DemoBanner).
- `app/agenda/` + `lib/google-calendar.ts` — Module 2 : agenda + intégration Google Calendar.
- `lib/demo-events.ts` — jeu de données de démonstration de l'agenda (généré autour du mois en cours).
- `app/chatbot/` + `components/chat/` + `app/api/chat/` — Module 3 : chatbot (widget flottant + page).
- `app/catalogue/` + `components/catalog/` + `lib/catalog.ts` + `lib/useCart.ts` — Module 4 : boutique d'assets 3D.
- `app/jeu/` + `components/game/DodgeGame.tsx` — Module 5 : mini-jeu Nova Dodge.

## Checklist de livraison

- [x] Les 5 pages fonctionnent sans erreur console.
- [x] Les 3 modes démo (agenda, chatbot, checkout) fonctionnent sans configuration.
- [x] Le design system est respecté partout (tokens uniques).
- [x] Build de production sans erreur (`npm run build`).
- [x] README à jour.