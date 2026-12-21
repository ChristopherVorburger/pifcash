---
paths:
  - "**/src/shared/email/**/*.test.ts"
  - "**/src/features/e-invoicing/**/*.test.ts"
---
# adapters-tests — les fournisseurs externes, SDK simulé

Règles à protéger : `.claude/rules/00-general/strategie-tests.md`. Il s'agit des adaptateurs de fournisseurs externes (`02-services/adapters.md`), pas des actions serveur.

## Ce qu'on y teste
- Un webhook dont la signature est absente ou invalide ne modifie rien.
- Le choix de l'implémentation, réelle ou locale, d'après la variable d'environnement.

## Comment
- Le SDK du fournisseur est simulé par `vi.mock` sur son module : jamais un vrai appel réseau.

## Ce qu'on n'y teste pas
- La délivrabilité réelle : infrastructure, vérifiée au déploiement (`docs/deployment.md`).
- Les règles métier qui déclenchent l'envoi : `02-services/service-tests.md`.

Anchor: — (posé par s07, webhook Resend)
