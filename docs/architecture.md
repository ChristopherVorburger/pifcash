# Architecture — PifCash

## Starting point
New project : stack recommandée par /ztp-architect à partir de docs/choix.md, validée le 2026-12-14 — voir les ADR de `docs/decisions/`.

## Stack
- Monolithe full-stack, organisé par feature — [ADR 001](decisions/001-monolithe-nextjs-par-feature.md)
- Next.js 16 (App Router), TypeScript strict — [ADR 002](decisions/002-nextjs-typescript.md) ; style Tailwind CSS 4 + shadcn/ui (Radix) — [ADR 024](decisions/024-style-tailwind-shadcn.md)
- PostgreSQL 18 — [ADR 003](decisions/003-postgresql.md), auto-hébergé sur un VPS OVH en UE — [ADR 004](decisions/004-hebergement-vps-ovh.md), sauvegardes chiffrées vers Backblaze — [ADR 005](decisions/005-sauvegardes-chiffrees-backblaze.md)
- Drizzle ORM 0.x + `pg` — [ADR 006](decisions/006-orm-drizzle.md) ; migrations drizzle-kit 0.x, `migrate()` en production — [ADR 007](decisions/007-migrations-drizzle-kit.md) ; tables au pluriel, colonnes snake_case — [ADR 008](decisions/008-nommage-base-pluriel-snake-case.md)
- Better Auth (organization, admin, twoFactor) — [ADR 009](decisions/009-auth-better-auth.md), installé par s01
- Autorisation dans la couche service, filtre et vérification par domaine — [ADR 023](decisions/023-autorisation-filtre-et-verification.md), remplace l'ADR 010 ; une base pour tous les domaines — [ADR 011](decisions/011-multi-tenant-base-unique.md)
- Resend + React Email, Mailpit en local — [ADR 012](decisions/012-emails-resend-react-email.md), installé par s07
- Sentry, données EU — [ADR 013](decisions/013-erreurs-sentry-eu.md)
- Relances par cron quotidien + heartbeat BetterStack — [ADR 014](decisions/014-relances-cron-heartbeat.md)
- pnpm — [ADR 015](decisions/015-gestionnaire-paquets-pnpm.md) ; Vitest + Playwright — [ADR 016](decisions/016-tests-vitest-playwright.md) ; ESLint (config Next) — [ADR 017](decisions/017-lint-eslint.md)
- Docker Compose en local et sur le VPS — [ADR 018](decisions/018-docker-compose-local-et-prod.md)

## Repo structure
- `src/app/` — routes Next.js (pages, layouts, route handlers), la couche vue.
- `src/features/<feature>/` — une feature par dossier, avec ses couches (service, accès aux données, schéma, composants). Créé par les stories.
- `src/shared/db/` — connexion Drizzle (`client.ts`), script de migration de production (`migrate.ts`).
- `drizzle/` — migrations SQL générées et leur journal (`drizzle/meta/`).
- `e2e/` — tests Playwright.
- `docker-compose.yml` — PostgreSQL et Mailpit locaux.
- `docs/` — cadrage, ADR, déploiement, fondation.

## Patterns & conventions
Version applicable : AGENTS.local.md, « Project conventions ». En bref : une page appelle le service de sa feature, jamais la base ; le service vérifie domaine, rôle et rattachement ; montants en centimes ; migrations uniquement par drizzle-kit.

## Data model
Aucune table dans la fondation. Entités prévues par les stories : comptes, sessions et vérifications (Better Auth) ; domaines (organisations) et membres avec leur rôle ; invitations ; vins ; clients (domaine, agent rattaché ou client direct) ; commandes et lignes ; factures (numérotation continue par domaine, agent et taux figés) et lignes ; envois d'e-mails (historique, statut délivré / non délivré) ; commissions ; plus tard raccordement PA et statuts de facture électronique. Toute donnée métier porte l'identifiant de son domaine.

## Integration points
- Authentification : Better Auth, adaptateur Drizzle.
- E-mails : Resend (région `eu-west-1`), webhook de rebond signé ; Mailpit en local.
- Suivi d'erreurs : Sentry (EU).
- Surveillance du cron : heartbeat BetterStack.
- Sauvegardes : rclone vers Backblaze (EU Central).
- Plus tard : une plateforme agréée de facturation électronique, derrière un adaptateur.

## Target environment
Application web responsive, utilisée depuis un navigateur d'ordinateur ou de téléphone ; vérifiée dans un navigateur (Playwright, Chromium). Environnements et déploiement : docs/deployment.md.

## Design / UX
À définir par /ztp-design-system, puis /ztp-design par story.
