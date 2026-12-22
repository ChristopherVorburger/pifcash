---
paths:
  - "**/src/features/*/repository.test.ts"
  - "**/src/shared/db/**/*.test.ts"
---
# repository-tests — sur le vrai PostgreSQL, seulement ce que le SQL prouve

Règles à protéger : `.claude/rules/00-general/strategie-tests.md`.

## Ce qu'on y teste
- Le filtre par domaine : un autre domaine ne renvoie rien, en lecture comme en écriture.
- La numérotation des factures sous concurrence.
- Le stock jamais négatif sous deux commandes simultanées.
- L'immuabilité d'une facture émise.
- Ce qui survit à la suppression d'un compte ou d'un domaine.
- Un test d'intégration se justifie par le SQL, jamais par commodité.

## Comment
- Intégration sur une base `<base>_test` dédiée, dans le conteneur PostgreSQL local (`pnpm db:up`, port 5433), jamais la base de dev : `DATABASE_URL` vient de `.env.test.local` (chargé quand `NODE_ENV=test`). Le `globalSetup` du projet Vitest `integration` refuse un hôte non local ou une base qui ne finit pas par `_test`. Accès via `db` de `@/shared/db/client`, `pool.end()` dans `afterAll`.
- Un fichier `repository.test.ts` (ou sous `src/shared/db/`) tombe dans le projet `integration` ; tout autre `*.test.ts` dans `unit` (`vitest.config.mts`).
- Le test appelle le repository directement.
- Chaque test crée ses propres données (un domaine aux ids uniques, ex. `crypto.randomUUID()`). Il ne compte sur aucune donnée existante ni aucun seed.

## Ce qu'on n'y teste pas
- Une règle métier ou un contrôle de droits : `02-services/service-tests.md`.

Anchor: src/features/catalog/repository.test.ts
