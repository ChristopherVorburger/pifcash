# Foundation — PifCash

> Written by /ztp-architect. Every item is run, not read: the command, its exit code, and the
> date. An item that does not apply says `n/a` and why. On a new project, every applicable
> item is green before the phase ends.

Date des exécutions : 2026-12-29, sur le code du commit `65da59f` (Node 26.13.0, pnpm 12.18.0). Première version : 2026-12-14.

Prérequis :
- Node 26, pnpm 12, Docker ;
- `.env` et `.env.test.local` créés à partir de `.env.example`, comme l'explique le `README.md` ;
- `pnpm db:up` lancé : PostgreSQL et Mailpit observés sains le 2026-12-29 (`docker ps`), commande non relancée ;
- base `_test` créée par `pnpm db:test:reset` : lancé par le membre le 2026-12-29, non relancé ici. Deux passes de suite dans la chore test-tooling (PR #18), et exit 0 dans le clone propre du README (`docs/plans/readme.md`) ;
- Chromium installé une fois : `pnpm exec playwright install chromium`.

| # | Check | Command | Result |
|---|---|---|---|
| 1 | Dependencies install and the project configures from a clean checkout | `pnpm install`, puis les commandes du `README.md` | exit 0, repris du contrôle du 2026-12-29 noté dans `docs/plans/readme.md`, non relancé : clone propre du commit `d1b69ff`. Depuis, seuls `README.md` et ce plan ont été ajoutés (`git diff --stat d1b69ff 65da59f`) |
| 2 | The example test runs and passes | `pnpm test` | exit 0 · 7 passed, 2 fichiers (6 unitaires, 1 d'intégration) |
| 2a | Integration tests alone, on the `_test` database | `pnpm test:integration` | exit 0 · 1 passed (`src/shared/db/client.test.ts`) |
| 2b | End-to-end test, on the `_test` database | `pnpm e2e` | exit 0 · 1 passed (`e2e/home.spec.ts`, Chromium, serveur de dev lancé par Playwright sur le port 3100) |
| 3 | The type check passes — the compile step in a compiled language | `pnpm typecheck` | exit 0 |
| 4 | The linter passes | `pnpm lint` | exit 0 |
| 5 | The release build succeeds (bundle, binary, package) | `pnpm build` | exit 0 |
| 6 | The product starts in its target environment (server, browser, simulator, CLI) | `pnpm exec next start --hostname 127.0.0.1 --port 3199` puis `curl` sur chaque page | HTTP 200 sur `/` (`<h1>PifCash</h1>`), `/invoices`, `/invoices/example`, `/orders`, `/wines`, `/customers` et `/organization` ; serveur arrêté ensuite |
| 7 | Secrets are ignored by version control; an example environment file documents every variable | `git check-ignore -v .env .env.test.local`, `git ls-files '.env*'` | yes : `.env` et `.env.test.local` ignorés, seul `.env.example` versionné ; il documente chaque variable à renseigner, sans valeur secrète |
| 8 | "Project commands" in AGENTS.local.md match the repository — none invented | — | yes : `pnpm test`, `pnpm typecheck`, `pnpm e2e`, `pnpm build` et `pnpm db:test:reset` (`Sandbox reset`) existent dans `package.json` ; `pnpm vitest run {files}` appelle Vitest, installé ; `Deploy`, `Smoke test`, `Rollback` restent `—` |
| 9 | "Project conventions" in AGENTS.local.md describe the real code, as rules | — | yes pour le code présent. `src/features/` n'existe pas encore : les conventions sur les features décrivent la cible, posée par s01 |
| 10 | "Project profile" in AGENTS.local.md is filled — product type, target environment, UI check, E2E tool | — | yes : web app · browser · browser via Playwright (chromium) · playwright |
| 11 | Every structural choice has an ADR in docs/decisions/ | `ls docs/decisions/` | 001 à 025 (voir la liste ci-dessous) ; chaque paquet de `dependencies` relève d'un ADR |
| 12 | docs/deployment.md defines production, the trigger, the smoke test and the rollback | — | n/a jusqu'au premier ship : rien n'est encore à mettre en production, aucune story n'est livrée. Reste à décider : voir « Déploiement » |
| 13 | Zone rules posed in .claude/rules/ (Step 6): each derived from the code with an existing anchor, indexed under "Zone rules" with the same paths, consistent with "Project conventions" | `~/tools/zero-to-prod/install.sh --check` | exit 0, fichiers de la méthode conformes. Ce contrôle ne lit pas les sous-dossiers de `.claude/rules/` : index comparé à part, 28 rules pour 28 lignes, mêmes chemins. 11 rules visent des fichiers qui n'existent pas encore (voir « Red items ») |

ADR : 001 monolithe par feature · 002 Next.js + TypeScript · 003 PostgreSQL · 004 VPS OVH · 005 sauvegardes · 006 Drizzle · 007 migrations · 008 nommage · 009 Better Auth · 010 autorisation (remplacé par 023) · 011 multi-tenant · 012 Resend · 013 Sentry · 014 cron des relances · 015 pnpm · 016 Vitest + Playwright · 017 ESLint · 018 Docker Compose · 019 hooks git · 020 Prettier · 021 Zod + React Hook Form · 022 code en anglais · 023 autorisation, filtre et vérification · 024 Tailwind CSS + shadcn/ui · 025 direction visuelle « Registre ».

## Déploiement
Reste à décider avant le premier ship, d'après « Open points » de `docs/deployment.md` :
- le déclenchement, script manuel ou CI, et le retour arrière qui en dépend : ils bloquent le premier ship ;
- le VPS, le domaine (donc l'URL de production), le reverse proxy et TLS ;
- le smoke test final, une fois l'URL connue ;
- la fermeture de la production tant que le lot initial n'est pas livré : elle bloque l'ouverture aux utilisateurs.

Reste à faire : l'image Docker et le `docker-compose` de production, les comptes Backblaze, Sentry et Resend, les scripts et crons de sauvegarde et de relance.

## Non exécutés, et pourquoi
- `pnpm db:generate` : aucun fichier `schema.ts` n'existe encore ; la première table arrive avec s01.
- `pnpm db:migrate` et `src/shared/db/migrate.ts` : nécessitent une première migration (s01). Le reset n'a donc jamais tourné avec une vraie migration sur `main`.

## Red items
Aucun item applicable rouge.

Écart connu, item 13 : 11 rules (actions, service, validation, injection, repository, transactions et cinq rules de tests) n'ont pas encore de code auquel s'ancrer. Leur ancre arrive avec les stories, à partir de s01.

Foundation status: verified
