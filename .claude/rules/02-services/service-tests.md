---
paths:
  - "**/src/features/*/service.test.ts"
---
# service-tests — les règles métier, repository et adaptateurs simulés

Règles à protéger : `.claude/rules/00-general/strategie-tests.md`. La plupart des tests vivent ici.

## Ce qu'on y teste
- Une règle métier par test, avec tout son effet : le refus, et aucune écriture partie (`expect(<fonctionDuRepository>).not.toHaveBeenCalled()`).
- Les cas légaux, puis un refus représentatif par règle. Pas d'exhaustivité (pas chaque paire d'une table de transitions).
- La revérification du domaine sur la ligne : le repository simulé renvoie une ligne d'un autre domaine, le service répond « introuvable ».
- Le rattachement d'un agent à l'objet.

## Comment
- Repository et adaptateurs remplacés par `vi.mock` sur leur module.
- Horloge figée par `vi.useFakeTimers()` puis `vi.setSystemTime()` pour toute règle de date (Europe/Paris).

## Ce qu'on n'y teste pas
- La matrice des rôles : `02-services/policy-tests.md`.
- Le filtre SQL, la concurrence, les contraintes de la base : `03-donnees/repository-tests.md`.
- Le 403 : `01-presentation/presentation-tests.md`.
- Le détail des schémas Zod : `02-services/validation-tests.md`.

Anchor: — (posé par le premier `service.test.ts`, à partir de s01)
