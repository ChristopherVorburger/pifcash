# Deployment — PifCash

> Defined once by /ztp-architect. Read by /ztp-ship after every merge. The commands quoted
> here are the ones in the "Project commands" block of AGENTS.local.md.

## Environments

| Environment | URL / access point / registry | Deployed from | Configuration and secrets |
|---|---|---|---|
| production | VPS OVH, datacenter UE (ADR 004) ; URL : point ouvert (domaine non acheté) | `main` | `.env` de production sur le VPS, hors du dépôt, droits `chmod 600` (docs/choix.md, « E-mails / Secrets ») ; jamais de valeur dans le dépôt |
| local | `http://localhost:3000` (`pnpm dev`) | branche de travail | `.env` local copié depuis `.env.example`, gitignoré |

Pas d'environnement de staging ni de preview : aucun n'est décidé.

Ce qui tourne en production (ADR 018) : Docker Compose sur le VPS, avec PostgreSQL sans port publié, un conteneur de migration qui appelle `migrate()` de drizzle-orm avant le démarrage (ADR 007), puis l'application Next.js. Le cron quotidien des relances et son heartbeat BetterStack (ADR 014), et le cron de sauvegarde (ADR 005), tournent sur le même VPS.

## Deployment trigger
Point ouvert : ni la commande ni la procédure ne sont décidées (script manuel par SSH ou GitHub Actions sur merge, à trancher avant le premier ship). `Deploy` reste `—` dans AGENTS.local.md.

## Smoke test
Point ouvert tant que la production n'a pas d'URL. Une fois l'URL connue, au minimum :
- `GET /` répond 200 ;
- les conteneurs de l'application et de PostgreSQL sont en état sain (`docker compose ps`) ;
- le conteneur de migration s'est terminé avec le code 0.
Le parcours cœur (connexion, facture, relance) s'ajoute quand les stories qui le portent sont livrées.

## Rollback
Point ouvert : dépend du déclenchement. Principe retenu par ADR 018 : relancer l'image de la version précédente avec Docker Compose. `Rollback` reste `—` dans AGENTS.local.md.

What a rollback does NOT undo:
- **Migrations de schéma** : appliquées par le conteneur de migration, elles restent. Toute correction est une nouvelle migration (ADR 007) ; une migration doit rester compatible avec la version précédente du code le temps d'un retour arrière.
- **Données écrites** : restent en base ; en dernier recours, restauration depuis la sauvegarde chiffrée (ADR 005), avec perte des écritures depuis la sauvegarde.
- **E-mails envoyés** (factures, relances, rappels, invitations) : partis, irréversibles. Prévenir les destinataires si un envoi était erroné.
- **Appels externes** (Resend, plus tard la plateforme agréée) : non annulables par le rollback.

## Open points
- Choix du VPS : celui déjà en service ou un nouveau (docs/choix.md, « Hébergement »).
- Domaine de PifCash : pas encore acheté ; il fixe l'URL de production et le sous-domaine d'envoi `mail.<domaine-pifcash>`.
- Déclenchement du déploiement : script manuel ou CI, à décider. **Bloque le premier ship.**
- Retour arrière : procédure exacte, à décider avec le déclenchement. **Bloque le premier ship.**
- Smoke test : à finaliser quand l'URL de production existe.
- Reverse proxy et TLS devant l'application : non décidés.
- Production fermée aux utilisateurs tant que le lot initial n'est pas livré (docs/lots.md) : moyen non décidé (accès protégé au proxy, liste d'IP…). **Bloque l'ouverture aux utilisateurs.**
- Image Docker de production et `docker-compose` de production : à écrire avec le déclenchement.
- Comptes des sous-traitants à créer avant la mise en production : Backblaze (EU Central), Sentry (données EU), Resend (avec les étapes DNS de docs/choix.md, « E-mails »).
- Scripts et crons de sauvegarde et de relance sur le VPS, heartbeat BetterStack.
