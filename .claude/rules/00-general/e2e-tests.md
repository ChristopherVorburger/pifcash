---
paths:
  - "**/e2e/**"
---
# e2e-tests — un parcours par story, rien de simulé

Règles à protéger : `.claude/rules/00-general/strategie-tests.md`.

## Ce qu'on y teste
- Au plus une spec par story, sur un effet que l'utilisateur voit (une page atteinte, une donnée enregistrée puis relue).
- Le smoke, déclaré dans `E2E smoke` d'`AGENTS.local.md`.

## Comment
- L'E2E ne mocke rien : les e-mails passent par l'implémentation locale (Mailpit).
- Il tourne une fois, à la livraison : `pnpm db:test:reset`, puis `pnpm e2e`, qui démarre son propre `pnpm dev` sur la base de `.env.test.local` et refuse une base non locale ou sans suffixe `_test`.
- Port : `PORT`, 3100 par défaut. Jamais un serveur déjà ouvert : arrêter d'abord le `pnpm dev` du même dossier, Next n'en accepte qu'un par projet.
- Son navigateur s'installe une fois par `pnpm exec playwright install chromium`.

## Ce qu'on n'y teste pas
- Une mesure de pixel, de style ou de taille.
- Les cas d'erreur et les règles déjà couverts plus bas : service, repository, présentation.

Anchor: e2e/home.spec.ts
