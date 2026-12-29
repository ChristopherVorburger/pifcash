---
paths:
  - "**/package.json"
  - "**/pnpm-workspace.yaml"
---
# dépendances — justifiées par un ADR, publiées depuis au moins un jour

- Tout ajout dans `dependencies` a son ADR dans `docs/decisions/`.
- Un outil de dev (`devDependencies`) en est dispensé, sauf s'il remplace un choix déjà écrit dans un ADR.
- pnpm refuse une version publiée depuis moins de `minimumReleaseAge` (1 440 min par défaut depuis pnpm 11) : c'est une protection contre un paquet compromis juste après sa publication.
- Jamais de `minimumReleaseAgeExclude` commité dans `pnpm-workspace.yaml`. Si la version voulue est trop récente, prendre la précédente, publiée depuis plus d'un jour (`pnpm view <paquet> time`).
