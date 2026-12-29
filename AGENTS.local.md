# pifcash — settings and conventions

**This file is yours. `install.sh` never overwrites it, and `/ztp-setup` is its only creator.**
`AGENTS.md` belongs to the method and is rebuilt on every update — write nothing there.

Every value below is read by the pipeline commands. One setting per line, `Name: value`, nothing
else on the line: a command reads the value as everything after the colon, trimmed. Change any of
them at any time.

**After changing anything here, rerun `install.sh`** — it reassembles `AGENTS.md` from the method's
rules plus this file, and `AGENTS.md` is what an agent loads automatically. Settings are also read
straight from here, so those take effect immediately; the conventions at the bottom only reach an
agent through `AGENTS.md`, and stay stale until you reinstall.

## Pipeline settings

```
Merge mode:        pr
Target branch:     main
Plan validation:   human
Ship confirmation: human
Story track:       auto
Flow threshold:    2
Design source:     internal
Design skill:      frontend-design
Design tool:       —
Design validation: human
Test budget:       25
Test validation:   agent
Fix level:         critical
Critical fix loops: 2
Major fix loops:   1
Verification mode: record
Full suite:        execute-end
E2E stage:         ship
E2E scope:         story
E2E smoke:         —
E2E targets:       chromium
Build stage:       ship-if-route
Issue tracker:     github
Worktree root:     .worktrees/
Sandbox port base: 3000
Sandbox vars:      —
Sandbox schema:    drizzle/, src/**/schema.ts
Sandbox reset:     pnpm db:test:reset
Intent source:     repo
Intent read:       —
Intent write:      —
Ops days:          7
Ops window:        —
Ops rollback threshold: —
Protected paths:   []
Production commands: []
Merge commands:    []
Merge resolve:     —
Eval model:        —
Eval config paths: []
Eval timeout:      600
CI review:         no
CI evals:          no
```

| Setting | Accepted values |
| --- | --- |
| Merge mode | `local` (squash-merged locally, no review platform) · `pr` (a pull request against the target branch) |
| Plan validation | `human` (a checkpoint blocks until you validate) · `autonomous` (the agent validates its own plan) |
| Ship confirmation | `human` (asked before any merge) · `automatic` |
| Design source | `internal` (the agent draws, using `Design skill`) · `external` (a brief goes to `Design tool`). Still `—` on a product with a user interface → `/ztp-design-system` sets it from the tool chosen there |
| Design validation | who approves a story's design before it is planned: `human` (a checkpoint blocks until you validate) · `agent` (the agent checks it against the story's criteria and the design system, and validates it itself) |
| Story track | `auto` (the story's complexity picks the lane) · `full` (always the six-phase pipeline) · `flow` (always `/ztp-flow`) |
| Flow threshold | complexity at or below which `auto` picks `/ztp-flow` |
| Test budget | tests per story, the only budget — a plan cannot raise it; a story that needs more stops |
| Test validation | who reviews the acceptance tests before any code: `agent` (the reviewer, fresh context) · `human` (a checkpoint blocks) |
| Fix level | `critical` (only blocking reviews trigger correction) · `major` (also correct majors); absent → `critical` |
| Critical fix loops | non-negative integer, maximum correction/review attempts triggered by a critical or blocked review per story; absent → `2`. `0` stops at the first blocking review |
| Major fix loops | non-negative integer, maximum correction/review attempts triggered by majors per story with `Fix level: major`; absent → `1`. `0` leaves majors in the report and proceeds to Ship |
| Verification mode | `record` (the implementer records what it ran; the reviewer checks the record instead of re-running) · `rerun` (the reviewer runs everything itself) |
| Full suite | when the whole unit suite runs: `execute-end` · `ship` · `both` |
| E2E stage | when the end-to-end suite runs: `execute-end` · `ship` · `ci` · `—` |
| E2E scope | what the ship's single run covers: `story` (the spec files the story's diff adds or changes, plus `E2E smoke`; an older `nominal` reads as `story`) · `full` (the whole suite — normally CI's job) |
| E2E smoke | the few spec files every ship also runs, comma-separated — sign-in and the core loop, nothing more. `—` means none |
| E2E targets | where the end-to-end suite runs during the story cycle — browsers (e.g. `chromium`), devices or simulators, platforms; `—` means the project's own default. Ship always runs them all |
| Sandbox port base | a story's port or instance number is this plus its story number (`s04` → 3004) — see the `story-sandbox` skill. `—` when the product listens on nothing |
| Sandbox vars | the configuration values that must point at the story's own resources (a web app's own URLs, a mobile app's API base URL…), comma-separated |
| Sandbox schema | paths whose change means a schema or storage-format change, so the story gets its own data, comma-separated |
| Sandbox reset | the command that resets and seeds the local data |
| Build stage | when the release build runs: `ship-if-route` (only when a route, a manifest or the packaging configuration moved) · `ship` · `review` · `ci` · `—`. In a compiled language the test command already compiles; this setting governs the release build (optimized binary, package, bundle) |
| Intent source | `repo` (`docs/intents/`) or `tracker` (canonical external record, local pointer); applies only to new changes on an existing product |
| Intent read / Intent write | exact commands for the chosen tracker; environment: `ZTP_INTENT_REF`, `ZTP_INTENT_FILE`. `—` disables that access |
| Ops days | positive number of days for a periodic report; a caller may supply N explicitly |
| Ops window | positive number of minutes after deployment to observe; `—` means undecided |
| Ops rollback threshold | explicit metric, comparator, value, unit and window; `—` means the rollback assessment is unavailable |
| Protected paths | JSON array of repo-relative glob patterns; a trailing `/` protects its subtree. `[]` explicitly protects none |
| Production commands | JSON array of regular expressions for commands that must be blocked under Claude Code; `[]` declares none |
| Merge commands | JSON array of regular expressions for merge commands. Capture the target as `(?P<branch>...)` or declare `Merge resolve`; an unresolved target blocks |
| Merge resolve | exact read-only command returning the target `feature/<id>` or `chore/<id>`; receives `ZTP_GUARD_COMMAND`. `—` requires a branch capture |
| Eval model | exact model chosen by the declared headless runner; `—` disables evals |
| Eval config paths | JSON array of existing repo-relative current rules/skills/hooks to overlay on each pinned task base; must be nonempty to run |
| Eval timeout | positive maximum seconds for each headless/check command |
| CI review / CI evals | `yes` or `no`; optional jobs disabled by default |

## Project profile

Settled once by `/ztp-architect`, read by every agent. What is written here is never asked
again, and a tool it does not name is never proposed — no browser test on a product that has
no browser.

```
Product type:       web app
Target environment: browser
UI check:           browser via Playwright (chromium)
E2E tool:           playwright
```

| Setting | What it says |
| --- | --- |
| Product type | from the PRD: `web app` · `mobile app` · `desktop app` · `api` · `cli` · `library` · `internal tool` · `system` · … |
| Target environment | where the product runs and is checked: `browser` · `ios simulator` · `android emulator` · `desktop` · `terminal` · `server` · `device` · … |
| UI check | how a screen is opened and looked at, e.g. `browser via <tool>`, `ios simulator + screenshot`. `—`: the product has no user interface — no screen is opened, no mockup is drawn |
| E2E tool | the end-to-end tool the `E2E` command runs, e.g. `playwright`, `detox`, `maestro`, `ctest`, `pytest`. `—`: none |

## Project commands

```
Package manager:   pnpm
Test:              pnpm test
Test focused:      pnpm vitest run {files}
Typecheck:         pnpm typecheck
E2E:               pnpm e2e
Build:             pnpm build
Deploy:            —
Smoke test:        —
Rollback:          —
Deployment logs:   —
Error tracking:    —
Performance signals: —
Usage signals:     —
Secret scan:       —
Review history:    —
Eval runner:       —
Eval check:        —
CI review runner:  —
```

A command left at `—` is one the agents cannot run: they say so rather than guess one.
`Test focused` runs only the given test files: `{files}` is replaced by their paths
(e.g. `pnpm vitest run {files}`). Left at `—`, the agents run `Test` followed by the paths.
`Deploy`, `Smoke test` and `Rollback` are filled by `/ztp-architect` when they are commands; a
manual step stays `—` here and is described in `docs/deployment.md`.

Observability is optional: `/ztp-setup` offers deployment logs and error tracking without
requiring them. `/ztp-ops` supplies its UTC windows/release as `ZTP_OPS_*` environment values
(see the command); the declared wrappers must support them or return filterable evidence.
With `--hooks`, `Secret scan` is required to commit: it must scan the exported staged blobs
at `ZTP_SCAN_DIR` and exit nonzero on a secret or an error. The hook runs it from the repo
root and never prints scanner output. `—` blocks commits rather than skipping the scan.
Guard arrays are declarations, not guessed defaults; review them before enabling hooks.

Headless contracts and CI activation are documented in DOC.md. `Eval runner` receives
`ZTP_EVAL_TASK`, `ZTP_EVAL_RESULT`, `ZTP_EVAL_MODEL`; `Eval check` also receives
`ZTP_EVAL_WORKTREE` and `ZTP_EVAL_ACCEPTED`. Both run with the replay as cwd. The checker
command/script must be trusted and outside the replay; use `ZTP_EVAL_SOURCE` to locate it.

## Project conventions

Stack : Next.js 16 (App Router) en TypeScript strict, PostgreSQL 18, Drizzle ORM 0.x + driver `pg`, pnpm. Décisions : `docs/decisions/`.

- Next.js 16 diffère de ce que connaissent les agents : avant d'écrire du code Next, lire le guide concerné dans `node_modules/next/dist/docs/`. Les blocs que `next dev` écrirait dans `AGENTS.md` sont désactivés (`agentRules: false`, `experimental.agentUpgrade: false`), car `install.sh` reconstruit ce fichier.
- Le code applicatif vit sous `src/`, importé par l'alias `@/` (`@/shared/db/client`).
- `src/app/` ne contient que les routes : pages, layouts, route handlers. Une page n'accède jamais à la base : elle appelle la couche service de sa feature.
- Une feature = un dossier `src/features/<feature>/` (`customers`, `invoices`, `reminders`, `team`, `e-invoicing`) qui contient ses couches. Une feature n'importe pas les fichiers internes d'une autre feature.
- Le socle partagé vit dans `src/shared/` : `db/` (connexion, migration), puis l'accès domaine + rôle et le module e-mail quand les stories les posent.
- Toute action serveur vérifie, dans la couche service, d'abord le rôle de l'utilisateur, puis sur l'objet son domaine et, pour un agent, le rattachement (ADR 023). Refus par défaut.
- Langue : tout le code est en anglais (identifiants, fichiers, dossiers, tables, colonnes) ; le français seulement dans les textes affichés à l'utilisateur. Un terme métier se traduit par `docs/glossary.md`, et un terme absent y est ajouté avant d'être codé (ADR 022).
- Base : tables au pluriel, colonnes en snake_case, propriétés TypeScript en camelCase (`casing: "snake_case"`, ADR 008). Montants en centimes entiers, jamais en flottant.
- Le schéma Drizzle d'une feature s'écrit dans un fichier `schema.ts` de cette feature (`drizzle.config.ts` lit `./src/**/schema.ts`).
- Migrations : `pnpm db:generate` puis `pnpm db:migrate` ; une migration à la main part de `pnpm drizzle-kit generate --custom --name=<slug>`. Jamais `drizzle-kit push`, jamais `auth migrate`, jamais de modification d'une migration appliquée ni du journal `drizzle/meta/` (ADR 007).
- Services locaux : `pnpm db:up` lance PostgreSQL (port 5433) et Mailpit (`docker-compose.yml`). Les variables d'environnement sont documentées dans `.env.example` ; `.env` n'est jamais versionné.
- Tests unitaires et d'accès aux données : Vitest, fichier `<nom>.test.ts` à côté du code testé, sous `src/` ; `pnpm test:unit` tourne sans base, `pnpm test:integration` sur la base `_test` de `.env.test.local`, `pnpm test` lance les deux. `pnpm db:test:reset` crée et vide cette base. Tests E2E : Playwright, dans `e2e/<parcours>.spec.ts`, sur la même base. Navigateur requis une fois : `pnpm exec playwright install chromium`.
- Erreurs : une fonction lève une `Error` avec un message explicite ; jamais d'échec silencieux.
- Commits en Conventional Commits, en français : `feat(<id>): …`, `test(<id>): acceptance tests`, `chore: …`, `docs: …`.

### Zone rules

| Zone | Paths | Rule | Summary |
|---|---|---|---|
| structure | `**/src/**` | .claude/rules/00-general/structure.md | Une feature par dossier, un fichier par couche, helpers dans la feature puis `src/shared/lib/` |
| env | `**/src/**`, `**/.env.example` | .claude/rules/00-general/env.md | Variable lue là où on s'en sert, `Error` si absente, déclarée dans `.env.example`, aucun secret en `NEXT_PUBLIC_` |
| erreurs | `**/src/**` | .claude/rules/00-general/erreurs.md | `Error` explicite ; `UserFacingError` pour l'attendu, message générique sinon |
| logs | `**/src/**` | .claude/rules/00-general/logs.md | `console.error` seulement, aucune donnée personnelle ou métier |
| cache | `**/src/**` | .claude/rules/00-general/cache.md | Aucune donnée métier en cache en V1 |
| singletons | `**/src/shared/**` | .claude/rules/00-general/singletons.md | Un client durable, une instance, `globalThis` hors production |
| tests | `**/src/**/*.test.ts`, `**/e2e/**` | .claude/rules/00-general/tests.md | Commun à toutes les couches : emplacement, nommage `AC1 — …`, tests gelés, `Test budget`, `Test focused` |
| e2e-tests | `**/e2e/**` | .claude/rules/00-general/e2e-tests.md | Au plus une spec par story, sur un effet visible ; rien de simulé (Mailpit), une fois à la livraison |
| strategie-tests | toujours chargée | .claude/rules/00-general/strategie-tests.md | Définition de fini en commandes ; chaque règle métier codée a son test dans la même story, à un seul niveau |
| routes | `**/src/app/**` | .claude/rules/01-presentation/routes.md | Groupes `(public)` / `(app)`, route handler pour l'externe, domaine jamais dans l'URL |
| design-system | `**/src/**/*.tsx`, `**/src/app/globals.css` | .claude/rules/01-presentation/design-system.md | Tokens et blocs de `docs/design-system.md` seulement ; ni couleur en dur, ni ombre portée, ni flou ; un écart se demande |
| layout-gabarits | `**/src/app/**/*.tsx`, `**/src/shared/ui/layout/**` | .claude/rules/01-presentation/layout-gabarits.md | Écran connecté dans `AppShell`, page dans `ListPage`, `DetailPage` ou `FormPage` ; un écart se corrige dans le gabarit |
| implementation-ui | `**/src/**/*.tsx` | .claude/rules/01-presentation/implementation-ui.md | Composants de `src/shared/ui/` jamais recréés, `lucide-react` seul, vrais états de liste, écran regardé en quatre combinaisons |
| actions | `**/src/features/*/actions.ts` | .claude/rules/01-presentation/actions.md | Lit la session, appelle le service, ni règle métier ni droits |
| presentation-tests | `**/src/features/*/actions.test.ts`, `**/src/app/**/*.test.ts` | .claude/rules/01-presentation/presentation-tests.md | Service simulé ; le 403 prouvé une fois ; route handler : parsing, GET sans effet, page neutre |
| service | `**/src/features/*/service.ts` | .claude/rules/02-services/service.md | Rôle d'abord, puis domaine sur la ligne (ADR 023), refus par défaut |
| validation | `**/src/features/*/service.ts`, `**/src/features/*/actions.ts`, `**/src/features/*/validation.ts`, `**/src/features/*/components/**` | .claude/rules/02-services/validation.md | Schémas Zod dans `validation.ts` ; le service fait foi, React Hook Form pour le confort |
| adapters | `**/src/**` | .claude/rules/02-services/adapters.md | Un fournisseur externe, une porte ; son SDK seulement dans l'adaptateur |
| injection | `**/src/features/*/service.ts` | .claude/rules/02-services/injection.md | Import direct, ni fabrique ni conteneur |
| policy-tests | `**/src/shared/auth/**/*.test.ts` | .claude/rules/02-services/policy-tests.md | La matrice rôle × action une seule fois, en entier, fonction pure |
| service-tests | `**/src/features/*/service.test.ts` | .claude/rules/02-services/service-tests.md | Une règle par test avec tout son effet ; repository et adaptateurs en `vi.mock`, horloge figée |
| validation-tests | `**/src/features/*/validation.test.ts` | .claude/rules/02-services/validation-tests.md | Entrées invalides refusées, euros convertis en centimes ; pur, sans mock |
| adapters-tests | `**/src/shared/email/**/*.test.ts`, `**/src/features/e-invoicing/**/*.test.ts` | .claude/rules/02-services/adapters-tests.md | Signature de webhook invalide sans effet, SDK simulé, bascule réelle/locale |
| db | `**/src/shared/db/**` | .claude/rules/03-donnees/db.md | Une seule connexion `db` en snake_case ; `migrate.ts` autonome |
| repository | `**/src/features/*/repository.ts` | .claude/rules/03-donnees/repository.md | Seul accès à `db`, chaque requête filtrée par domaine |
| transactions | `**/src/features/*/repository.ts`, `**/src/features/*/service.ts` | .claude/rules/03-donnees/transactions.md | `withTransaction` appelé par le service, appel externe après le commit |
| repository-tests | `**/src/features/*/repository.test.ts`, `**/src/shared/db/**/*.test.ts` | .claude/rules/03-donnees/repository-tests.md | Vrai Postgres local, données propres à chaque test, seulement ce que le SQL prouve |
| dependances | `**/package.json`, `**/pnpm-workspace.yaml` | .claude/rules/00-general/dependances.md | Un ADR pour tout ajout dans `dependencies` ; jamais de `minimumReleaseAgeExclude` commité : prendre une version plus ancienne |

La rule `migrations` (docs/choix.md) sera posée avec la première migration (s01), qui lui servira d'anchor.
