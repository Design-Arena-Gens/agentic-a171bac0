# Agent Blogger – Publication Automatique Quotidienne (FR)

Application Next.js (Vercel-ready) qui récupère les actualités tendances (Google News RSS), génère un article en français au style journalistique, puis le publie automatiquement sur Blogger via l’API officielle.

## Fonctionnalités
- Récupération des tendances (France) via RSS Google News.
- Composition d’un article « Les tendances du jour » avec sommaire cliquable.
- Publication sur Blogger via OAuth2 (token d’actualisation).
- Déclenchement manuel via interface et endpoint API.
- Cron Vercel quotidien configuré (`vercel.json`).

## Prérequis
- Node.js 18+ et npm.
- Un blog Blogger et un projet Google Cloud.
- Identifiants OAuth2 et un refresh token pour le compte propriétaire du blog.

## Variables d’environnement
Créez un fichier `.env` à partir de `.env.example`:
```
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_REFRESH_TOKEN=
BLOGGER_BLOG_ID=
PUBLISH_AS_DRAFT=0
CRON_SECRET=
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

Notes:
- `GOOGLE_REFRESH_TOKEN`: obtenez-le après un consentement OAuth (offline access). Le compte doit avoir accès en écriture au blog.
- `BLOGGER_BLOG_ID`: identifiant numérique du blog (visible dans l’URL d’admin ou via l’API).
- `PUBLISH_AS_DRAFT=1` publie en brouillon.
- `CRON_SECRET` protège l’endpoint `/api/cron?token=...`.

## Démarrage local
```bash
npm install
npm run dev
# Ouvrir http://localhost:3000
```

Endpoints utiles:
- `GET /api/health` – Vérifie la configuration.
- `POST /api/publish` – Publie immédiatement un article.
- `GET /api/cron?token=CRON_SECRET` – Utilisé par le cron (protégé si `CRON_SECRET` défini).

## Déploiement Vercel
1. Assurez-vous que les variables d’environnement sont définies sur Vercel (Project Settings → Environment Variables).
2. Le fichier `vercel.json` contient:
   ```json
   {
     "crons": [
       { "path": "/api/cron", "schedule": "0 7 * * *" }
     ]
   }
   ```
   Cela déclenche la publication chaque jour à 07:00 UTC. Si vous définissez `CRON_SECRET`, Vercel l’appellera sans paramètre; dans ce cas, exposez la même variable côté Vercel et adaptez si besoin l’URL (ou retirez le contrôle).

Déploiement CLI:
```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-a171bac0
```
Puis vérifiez:
```bash
curl https://agentic-a171bac0.vercel.app/api/health
```

## Architecture
- `app/api/publish`: compose et publie un article (Blogger v3).
- `app/api/cron`: endpoint appelé par Vercel Cron pour publication quotidienne.
- `lib/news`: agrégation et déduplication des flux RSS Google News (FR).
- `lib/render`: rendu HTML structuré et sûr (sanitize-html).
- `lib/blogger`: client OAuth2 Google + insertion du post.

## Sécurité et conformité
- L’API Blogger en écriture nécessite OAuth2 (scope `https://www.googleapis.com/auth/blogger`). Les secrets ne doivent jamais être commit.
- Le contenu est construit à partir de titres/snippets publics et renvoie vers les sources.

## Dépannage
- `401 Unauthorized` sur `/api/cron`: vérifier `CRON_SECRET` côté Vercel et l’URL utilisée.
- `Missing Google OAuth env vars`: renseignez `GOOGLE_*` et `BLOGGER_BLOG_ID`.
- Aucune actu trouvée: tester `/api/health` et la connectivité, vérifier que Vercel autorise les requêtes sortantes.

## Licence
MIT