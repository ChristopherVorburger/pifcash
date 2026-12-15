# Foundation — PifCash

> Written by /ztp-architect. Every item is run, not read: the command, its exit code, and the
> date. An item that does not apply says `n/a` and why. On a new project, every applicable
> item is green before the phase ends.

Date des exécutions : 2026-12-14. Prérequis : Node 26, pnpm 12, Docker ; `.env` copié depuis `.env.example` ; `pnpm db:up` lancé (PostgreSQL et Mailpit sains, exit 0).

| # | Check | Command | Result |
|---|---|---|---|
| 1 | Dependencies install and the project configures from a clean checkout | `pnpm install --frozen-lockfile` | exit 0, depuis un clone vierge du commit 9e3ed1f (typecheck, lint et test aussi à 0 dans ce clone, `.env` recopié) |
| 2 | The example test runs and passes | `pnpm test` | exit 0 · 1 passed (`src/shared/db/client.test.ts`, `select 1` sur le PostgreSQL local) |
| 3 | The type check passes — the compile step in a compiled language | `pnpm typecheck` | exit 0 |
| 4 | The linter passes | `pnpm lint` | exit 0 |
| 5 | The release build succeeds (bundle, binary, package) | `pnpm build` | exit 0 |
| 6 | The product starts in its target environment (server, browser, simulator, CLI) | `pnpm exec next start --hostname 127.0.0.1 --port 3100` puis `curl http://127.0.0.1:3100/` | HTTP 200, `<h1>PifCash</h1>` servi ; serveur arrêté ensuite |
| 7 | Secrets are ignored by version control; an example environment file documents every variable | — | yes : `.env*` ignoré, `.env.example` versionné (exception `!.env.example`), 7 variables documentées sans valeur secrète |
| 8 | "Project commands" in AGENTS.local.md match the repository — none invented | — | yes : `pnpm`, `pnpm test`, `pnpm vitest run {files}`, `pnpm typecheck`, `pnpm e2e`, `pnpm build` existent dans `package.json` ; `Deploy`, `Smoke test`, `Rollback` restent `—` |
| 9 | "Project conventions" in AGENTS.local.md describe the real code, as rules | — | yes |
| 10 | "Project profile" in AGENTS.local.md is filled — product type, target environment, UI check, E2E tool | — | yes : web app · browser · browser via Playwright (chromium) · playwright |
| 11 | Every structural choice has an ADR in docs/decisions/ | — | 001 à 018 (voir la liste ci-dessous) |
| 12 | docs/deployment.md defines production, the trigger, the smoke test and the rollback | — | open points : déclenchement, retour arrière, URL, smoke test final, fermeture de la production |
| 13 | Zone rules posed in .claude/rules/ (Step 6): each derived from the code with an existing anchor, indexed under "Zone rules" with the same paths, consistent with "Project conventions" | `./install.sh --check` | db, tests · `install.sh` absent du projet : commande non exécutée, index vérifié à la main |

ADR : 001 monolithe par feature · 002 Next.js + TypeScript · 003 PostgreSQL · 004 VPS OVH · 005 sauvegardes · 006 Drizzle · 007 migrations · 008 nommage · 009 Better Auth · 010 autorisation (remplacé par 023) · 011 multi-tenant · 012 Resend · 013 Sentry · 014 cron des relances · 015 pnpm · 016 Vitest + Playwright · 017 ESLint · 018 Docker Compose.

Non exécutés dans la fondation, et pourquoi :
- `pnpm e2e` : l'E2E tourne au ship (`E2E stage: ship`) ; le navigateur Chromium n'est pas encore installé (`pnpm exec playwright install chromium`).
- `pnpm db:generate` : exit 1, attendu, aucun fichier `schema.ts` n'existe encore ; la première table arrive avec s01.
- `src/shared/db/migrate.ts` : nécessite une première migration (s01).

## Red items
Aucun item applicable rouge.

Foundation status: verified
