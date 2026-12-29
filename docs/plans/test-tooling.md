---
validated: yes
track: chore
---
# Plan — Chore test-tooling

Branch: `chore/test-tooling`

## Goal
Ramener sur `main` l'outillage de tests resté dans `sandbox/st04-crud` (ST-04, ST-05), sans le
code du CRUD des vins, qui reste jetable.

## Done when
- `pnpm test:unit` sort à 0 base arrêtée ; `pnpm test:integration` sort à 0 base lancée, et en
  erreur base arrêtée. `pnpm test` lance les deux.
- Les tests, le reset et l'E2E refusent une base non locale ou dont le nom ne finit pas par `_test`.
- `pnpm db:test:reset` part d'un PostgreSQL sans base `_test` et sort à 0, deux fois de suite.
- `pnpm e2e` tourne sur la base `_test`, sur son propre serveur, jamais sur un serveur déjà ouvert.
- Rien de `src/features/catalog`, aucune table, aucune migration, aucune dépendance ajoutée :
  `git diff main -- src/features drizzle pnpm-lock.yaml` est vide.

## Files
- `package.json` (scripts `test:unit`, `test:integration`, `db:test:reset` seulement)
- `vitest.config.mts`, `playwright.config.ts`, `tsconfig.json` (`allowImportingTsExtensions`)
- `scripts/test-db-reset.mts`
- `src/shared/lib/test-db-target.ts` et `src/shared/lib/test-db-target.test.ts`
- `.env.example` (commentaires et exemple pour `.env.test.local`)
- `.claude/rules/00-general/strategie-tests.md`, `.claude/rules/03-donnees/repository-tests.md`,
  `.claude/rules/00-general/e2e-tests.md`
- `AGENTS.local.md` (`Sandbox reset` et la convention sur les tests), `AGENTS.md` (par `install.sh`)
- `docs/plans/test-tooling.md`

## Écarts avec le sandbox
- **Garde-fou de la base** : dans `src/shared/lib/`, pas `scripts/`, pour que son test vive sous
  `src/`. C'est l'exemple unitaire de `main` : une vraie règle, dont l'échec viderait la base de dev.
- **Exemple d'intégration** : `src/shared/db/client.test.ts`, déjà là, inchangé.
- **Reset** : crée la base `_test` si elle manque ; sans `drizzle/meta/_journal.json`, le dit et
  saute la migration.
- **Seed** : aucun. Il n'y a pas de table à remplir ; s01 l'écrira avec la première.
- **Port E2E** : `PORT`, 3100 par défaut (3104 en dur dans le sandbox).
- **Stratégie** : ni les lignes propres au sandbox, ni ses neutralisations (code absent de `main`).

## Escalation check
- Code produit qui change de comportement : non, rien n'est importé par l'application.
- Migration, autorisation, contrat d'API, règle métier : non.
- Dépendance ajoutée ou mise à jour : non (`zod` et `react-hook-form` restent dans le sandbox).

## Verification
- Implémenteur : `pnpm lint`, `pnpm typecheck`, `pnpm test:unit`, une fois chacun.
- Membre : créer `.env` et `.env.test.local`, lancer `pnpm db:test:reset` deux fois.
- Ensuite : `pnpm test:integration` et `pnpm e2e`, une fois, car la chore porte sur eux ; puis
  l'intégration avec un port où rien n'écoute, rouge attendu, sans arrêter la base partagée.
- Suffisant : aucun écran ni aucune route ne change. Le hook pre-push lance `pnpm build`.

## Tasks (ordered)
1. [x] Garde-fou `assertTestDatabase` et son test : base locale en `_test` acceptée ; hôte distant,
   nom sans `_test` et URL absente refusés.
2. [x] Projets Vitest `unit` et `integration`, scripts, `globalSetup` sur le garde-fou.
3. [x] `scripts/test-db-reset.mts` : garde-fou, création de la base, migration s'il y en a, vidage.
4. [x] `playwright.config.ts` : base `_test`, port, serveur dédié.
5. [x] `.env.example`, stratégie (« Données de test », « Test humain », ligne du garde-fou), rules et
   `AGENTS.local.md`.
6. [x] Vérifications ci-dessus.
