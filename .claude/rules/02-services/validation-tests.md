---
paths:
  - "**/src/features/*/validation.test.ts"
---
# validation-tests — les schémas Zod refusent l'entrée invalide

Règles à protéger : `.claude/rules/00-general/strategie-tests.md` (les exemples d'entrées invalides y sont).

## Ce qu'on y teste
- Chaque entrée invalide que le schéma doit refuser.
- La conversion d'un montant en euros vers des centimes entiers, à la sortie du schéma.

## Comment
- Le schéma est pur : ni mock, ni base. On appelle `safeParse` et on lit `success`, puis la donnée ou l'erreur.

## Ce qu'on n'y teste pas
- La validation côté formulaire : elle sert au confort, ce n'est pas un contrôle.
- La réaction du service à un parse en échec, au-delà d'un cas : `02-services/service-tests.md`.

Anchor: — (posé par s01, premier `validation.test.ts`)
