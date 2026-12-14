# ADR 007 — Migrations drizzle-kit 0.x en local, migrate() au déploiement

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Le schéma évolue à chaque story, et la base de production ne doit changer que par des migrations relues et tracées. docs/choix.md (« Migrations ») laissait la version de drizzle-kit à trancher ici.

## Decision
- drizzle-kit 0.x stable (journal dans `drizzle/meta/_journal.json`), décidé le 2026-12-14.
- En local : `drizzle-kit generate` crée la migration SQL depuis le schéma, `drizzle-kit migrate` l'applique. Une migration écrite à la main part de `drizzle-kit generate --custom --name=<slug>`.
- En production : au déploiement, un conteneur de migration lance un script qui appelle `migrate()` de drizzle-orm, avant le démarrage de l'application. drizzle-kit n'est pas installé en production.
- Règles : une migration appliquée ne se modifie jamais ; jamais `drizzle-kit push` ; jamais `auth migrate` (Better Auth) ; jamais d'écriture à la main dans le suivi de drizzle-kit.

## Considered options
- drizzle-kit v1 (1.0.0-beta) — rejeté : encore en bêta le 2026-12-14 ; une migration vers v1 restera possible plus tard (`drizzle-kit up`).
- `drizzle-kit push` — rejeté : modifie la base sans migration, donc sans historique ni relecture.
- drizzle-kit en production — rejeté : outil de développement ; `migrate()` de drizzle-orm suffit.

## Consequences
Historique complet et relu. Un rollback applicatif ne défait pas une migration : toute correction est une nouvelle migration (docs/deployment.md).
