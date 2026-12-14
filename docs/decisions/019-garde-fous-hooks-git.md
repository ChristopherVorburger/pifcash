# ADR 019 — Hooks git : Husky, commitlint et Gitleaks

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Les conventions du projet (frontières d'imports, typage, tests, Conventional Commits, aucun secret versionné) ne sont aujourd'hui que des règles écrites. Un agent ou un humain peut les oublier ; la couche 1 des garde-fous doit les rendre bloquantes avant qu'un commit ou un push existe.

## Decision
Husky installe les hooks git versionnés dans `.husky/` :
- `pre-commit` : `pnpm lint` (dont les frontières d'imports d'`eslint.config.mjs`), `pnpm typecheck`, `pnpm test`, puis Gitleaks sur les fichiers indexés ;
- `commit-msg` : commitlint avec `@commitlint/config-conventional` ;
- `pre-push` : refus du push direct sur `main`, puis `pnpm build`.

Gitleaks est un binaire installé sur le poste, hors `package.json`.

## Considered options
- lefthook — rejeté : un fichier de config en plus pour le même résultat, et la leçon s'appuie sur Husky.
- Hooks dans `.git/hooks` à la main — rejeté : non versionnés, chaque clone repart sans garde-fou.
- `install.sh --hooks` de Zero to Prod — non retenu pour l'instant : pas étudié, à réévaluer.
- Skill `git-conventional` au lieu de commitlint — rejeté : il guide l'agent mais ne refuse aucun message.

## Consequences
Un commit exige Postgres lancé (`pnpm db:up`), car `pnpm test` touche la vraie base, et Gitleaks installé sur le poste. `git commit --no-verify` contourne tout : la CI devra rejouer les mêmes contrôles. Quand les tests d'accès aux données deviendront lents, ils passeront au `pre-push`.
