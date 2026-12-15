---
paths:
  - "**/src/**"
---
# structure — où ranger un fichier sous src/

- Une feature = `src/features/<feature>/`, nom anglais tiré de `docs/glossary.md`, en minuscules, kebab-case (`e-invoicing`, `credit-notes`).
- Un fichier par couche : `index.ts` (seule entrée publique, importée par `@/features/<feature>`), `actions.ts` (actions serveur), `service.ts` (règles métier et autorisation, ADR 010), `repository.ts` (seul fichier de la feature qui importe `db`), `schema.ts` (tables Drizzle), `validation.ts` (schémas Zod, ADR 021), `components/<Nom>.tsx` (PascalCase).
- Un helper naît dans `src/features/<feature>/lib/<nom>.ts`. Dès qu'une deuxième feature en a besoin, il monte dans `src/shared/lib/`. On ne l'importe jamais depuis le `lib/` d'une autre feature.
- `src/shared/` n'importe jamais `src/features/`.

Anchor: — (posé par le CRUD de référence)
