---
validated: yes
track: chore
---
# Plan — Chore test-rules-by-layer

Branch: `chore/test-rules-by-layer`

## Goal
Une rule de test par couche de l'architecture, rangée dans le dossier de sa couche (leçon ST-03).

## Done when
- 7 nouvelles rules existent : `02-services/policy-tests.md`, `02-services/service-tests.md`,
  `02-services/validation-tests.md`, `02-services/adapters-tests.md`,
  `03-donnees/repository-tests.md`, `01-presentation/presentation-tests.md`, `00-general/e2e-tests.md`.
- Chacune a un frontmatter `paths:` qui ne vise que des fichiers de test (`*.test.ts` ou `e2e/**`),
  et trois parties : ce qu'on teste, comment, ce qu'on n'y teste pas (avec la couche qui s'en charge).
- Chacune renvoie à `00-general/strategie-tests.md` sans recopier son tableau.
- `00-general/tests.md` ne garde que le commun : emplacement, nommage `AC1 — …` et hors story,
  gel des tests, `Test budget` 25, `Test focused` (`pnpm vitest run {files}`), lien vers la stratégie.
  Plus aucune consigne propre au service, aux données ni aux actions.
- `02-services/injection.md` n'a plus la ligne sur `vi.mock` en test ni le chemin `**/src/**/*.test.ts`.
- `01-presentation/routes.md` autorise un `route.test.ts` à côté de sa route.
- Le tableau « Zone rules » d'`AGENTS.local.md` a une ligne par nouvelle rule, et la ligne `tests` décrit le commun.
- Aucune consigne n'apparaît dans deux rules (relecture croisée des 10 fichiers touchés).

## Files
- `.claude/rules/00-general/tests.md`, `.claude/rules/00-general/e2e-tests.md`
- `.claude/rules/01-presentation/presentation-tests.md`, `.claude/rules/01-presentation/routes.md`
- `.claude/rules/02-services/policy-tests.md`, `service-tests.md`, `validation-tests.md`, `adapters-tests.md`, `injection.md`
- `.claude/rules/03-donnees/repository-tests.md`
- `AGENTS.local.md` (tableau « Zone rules » seulement)
- `docs/plans/test-rules-by-layer.md`
- `AGENTS.md` : régénéré par le membre avec `install.sh`, jamais édité à la main.

## Escalation check
- Code produit qui change de comportement : non (seulement des rules et de la doc).
- Migration de schéma : non.
- Autorisation : non (aucun code ; la rule décrit seulement où se teste la matrice).
- Contrat d'API : non.
- Règle métier : non.
- Dépendance ajoutée ou mise à jour : non.

## Verification
Aucune suite de tests : aucun code ne change.
- Chaque frontmatter se lit en YAML, et chaque `paths:` est une liste de globs de fichiers de test.
- `grep` croisé : les phrases retirées de `tests.md` et d'`injection.md` n'existent plus qu'à un endroit.
- Chaque nouvelle rule a sa ligne dans « Zone rules ».

## Tasks (ordered)
1. [x] Écrire les 7 nouvelles rules, au format des rules existantes (frontmatter `paths:`, titre `# <zone> — <résumé>`, puces, `Anchor:`).
2. [x] Alléger `00-general/tests.md` et `02-services/injection.md`, retoucher `01-presentation/routes.md`.
3. [x] Ajouter les lignes au tableau « Zone rules » d'`AGENTS.local.md`.
4. [x] Lancer la vérification ci-dessus et écrire `docs/verif/test-rules-by-layer.md`.
