---
paths:
  - "**/src/**/*.test.ts"
  - "**/e2e/**"
---
# tests — Vitest pour services et accès aux données, Playwright pour l'E2E

- Un test Vitest s'appelle `<fichier>.test.ts` et se place à côté du fichier testé, sous `src/`. Un test E2E s'appelle `e2e/<parcours>.spec.ts`.
- Un test de service simule le dépôt de sa feature ; un test d'accès aux données tourne sur le vrai PostgreSQL local (`pnpm db:up`), via `db` de `@/shared/db/client`, et ferme le pool dans `afterAll`.
- Un test d'action (`actions.test.ts`) simule le service et prouve une seule chose : un refus du service devient un 403. Il existe une fois, sur une action représentative, pas dans chaque feature.
- Quoi tester et à quel niveau : `.claude/rules/00-general/strategie-tests.md`.
- Un test d'acceptation porte le critère dans son nom : `it("AC1 — …")`, `test("AC1 — …")`. Le libellé recopie le critère de la story, dans sa langue.
- Un test hors story (socle, chore, non-régression) n'a pas de préfixe `AC` : `describe("<module>")`, puis `it("<comportement attendu>")`, une phrase en anglais qui dit ce que fait le code (`it("rejects an expense from another organization")`).
- Lancer seulement les fichiers touchés : `pnpm vitest run {files}`. L'E2E (`pnpm e2e`) démarre lui-même `pnpm dev` ; son navigateur s'installe une fois par `pnpm exec playwright install chromium`.

Anchor: src/shared/db/client.test.ts
