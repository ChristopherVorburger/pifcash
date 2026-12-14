# ADR 020 — Formatage du code : Prettier

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
La couche 3 des garde-fous formate chaque fichier que l'agent modifie (hook de l'agent `PostToolUse` sur `Edit|Write`). ESLint, retenu par l'ADR 017, vérifie des règles de code mais ne reformate pas la mise en page.

## Decision
Prettier, en version exacte et avec sa config par défaut (`.prettierrc` vide). Le hook de l'agent lance `pnpm exec prettier --write --ignore-unknown` sur le fichier modifié. `.prettierignore` exclut `pnpm-lock.yaml`, `drizzle/`, les fichiers Markdown et `.claude/`.

## Considered options
- `eslint --fix` dans le hook — rejeté : la config ESLint du projet ne gère pas l'indentation, un fichier mal formaté resterait tel quel.
- Biome — rejeté : remplacerait aussi ESLint, contraire à l'ADR 017.
- Formater tout le dépôt d'un coup — rejeté : un gros diff sans rapport avec la leçon ; seuls les fichiers modifiés sont reformatés.

## Consequences
Le code touché par l'agent suit un style unique. Trois fichiers existants (`eslint.config.mjs`, `client.ts`, `client.test.ts`) seront reformatés à leur prochaine modification par l'agent. Prettier n'est pas lancé au `pre-commit` : un fichier modifié à la main n'est pas reformaté.
