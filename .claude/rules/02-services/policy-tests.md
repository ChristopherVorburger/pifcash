---
paths:
  - "**/src/shared/auth/**/*.test.ts"
---
# policy-tests — la matrice rôle × action, testée une fois, en entier

Règles à protéger : `.claude/rules/00-general/strategie-tests.md`.

## Ce qu'on y teste
- La matrice rôle × action complète, ici seulement (`src/shared/auth/policy.test.ts`) : chaque rôle (vigneron, agent, comptable) sur chaque action.
- Le refus par défaut : une action ou un rôle inconnu est refusé.
- Le dépanneur refusé sur toute action qui lit ou écrit des données métier.

## Comment
- La politique d'accès est une fonction pure : ni mock, ni base. On l'appelle avec un rôle et une action, on lit la réponse.

## Ce qu'on n'y teste pas
- Le domaine de l'objet et le rattachement d'un agent : `02-services/service-tests.md`.
- La matrice ailleurs : aucun autre test ne la rejoue, ni par service, ni par action.

Anchor: — (posé par s01 : `src/shared/auth/policy.test.ts`)
