---
paths:
  - "**/src/**/*.test.ts"
  - "**/e2e/**"
---
# tests — le commun à toutes les couches : emplacement, nommage, gel, budget

- Un test Vitest s'appelle `<fichier>.test.ts` et se place à côté du fichier testé, sous `src/`. Un test E2E s'appelle `e2e/<parcours>.spec.ts`.
- Un test d'acceptation porte le critère dans son nom : `it("AC1 — …")`, `test("AC1 — …")`. Le libellé recopie le critère de la story, dans sa langue.
- Un test hors story (socle, chore, non-régression) n'a pas de préfixe `AC` : `describe("<module>")`, puis `it("<comportement attendu>")`, une phrase en anglais qui dit ce que fait le code (`it("rejects an expense from another organization")`).
- Les tests d'acceptation s'écrivent avant le code, puis sont gelés : pendant la phase de code, un test gelé n'est jamais modifié. Un test qu'on croit faux arrête le travail.
- Au plus `Test budget` tests par story (25, `AGENTS.local.md`).
- Lancer seulement les fichiers touchés : `pnpm vitest run {files}` (`Test focused`).
- Quoi tester et à quel niveau : `.claude/rules/00-general/strategie-tests.md`. Comment tester chaque couche : `02-services/policy-tests.md`, `02-services/service-tests.md`, `02-services/validation-tests.md`, `02-services/adapters-tests.md`, `03-donnees/repository-tests.md`, `01-presentation/presentation-tests.md`, `00-general/e2e-tests.md`.

Anchor: src/features/catalog/repository.test.ts
