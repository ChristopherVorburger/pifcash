---
paths:
  - "**/src/features/*/actions.test.ts"
  - "**/src/app/**/*.test.ts"
---
# presentation-tests — actions et route handlers, service simulé

Règles à protéger : `.claude/rules/00-general/strategie-tests.md`.

## Ce qu'on y teste
- Action : un refus du service devient un 403. Prouvé une seule fois, dans `src/features/customers/actions.test.ts`, jamais répété par feature.
- Route handler (`route.test.ts`) : le parsing de l'entrée ; un GET de désabonnement ne modifie rien ; un jeton altéré ou inconnu affiche une page neutre.

## Comment
- Le service est simulé par `vi.mock` sur son module.

## Ce qu'on n'y teste pas
- Les composants : pas de test en V1, aucune logique conditionnelle ne le justifie ; le contrôle visuel les couvre.
- Les règles métier et les droits : `02-services/service-tests.md` et `02-services/policy-tests.md`.

Anchor: — (posé par s03 : `src/features/customers/actions.test.ts` ; route de désabonnement par s12)
