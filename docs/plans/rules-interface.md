---
validated: yes
track: chore
---
# Plan — Chore rules-interface

Branch: `chore/rules-interface`

## Goal
Trois rules d'interface (design system, layout et gabarits, implémentation) chargées quand un agent
ouvre un fichier d'interface (leçon DS-05).

## Done when
- `design-system.md`, `layout-gabarits.md` et `implementation-ui.md` existent dans
  `.claude/rules/01-presentation/`, avec un en-tête `paths:` et une partie « Comment vérifier ».
- Chaque motif `paths:` correspond à au moins un fichier existant.
- Chaque commande de « Comment vérifier » sort vide sur le projet, et attrape une faute de test.
- Aucune rule ne recopie une valeur de token ni le détail d'un gabarit : renvoi à `docs/design-system.md`.
- Aucune consigne ne contredit une rule existante.
- `Select` n'a plus d'ombre portée : bordure comme `DropdownMenu`.
- « Zone rules » d'`AGENTS.local.md` a une ligne par rule, et `RULES-INDEX.md` cite l'interface.
- Une session neuve cite les rules à la lecture d'un écran et signale un rouge en dur demandé.

## Files
- `.claude/rules/01-presentation/design-system.md`, `layout-gabarits.md`, `implementation-ui.md`
- `src/shared/ui/select.tsx` (la classe d'ombre de `SelectContent` seulement)
- `AGENTS.local.md` (tableau « Zone rules » seulement), `RULES-INDEX.md` (ligne `01-presentation/`)
- `docs/plans/rules-interface.md`
- `AGENTS.md` : régénéré par le membre avec `install.sh`, jamais édité à la main.

## Escalation check
- Code produit qui change de comportement : non (une bordure remplace une ombre).
- Migration de schéma, autorisation, contrat d'API, règle métier, dépendance : non.

## Verification
- Chaque commande de « Comment vérifier », lancée depuis la racine du worktree.
- Chaque motif `paths:` compté contre les fichiers du dépôt.
- `pnpm lint` et `pnpm typecheck` : `select.tsx` change. Pas de suite de tests ni d'E2E.

## Left out
- `ConfirmDialog` n'a pas d'état « en cours » : à traiter par la première story qui l'utilise.
- L'accueil public provisoire n'a pas de gabarit : la vérification vise `(app)`.

## Tasks (ordered)
1. [x] Écrire les trois rules.
2. [x] Remplacer l'ombre de `SelectContent` par une bordure.
3. [x] Mettre à jour « Zone rules » et `RULES-INDEX.md`.
4. [x] Lancer la vérification et écrire `docs/verif/rules-interface.md`.
