---
validated: yes
track: chore
---
# Plan — Chore foundation-ds99

Branch: `chore/foundation-ds99`

## Goal
Combler les trois critères encore à « non » dans la grille du jalon 04 (DS-99) : l'ADR de la
direction visuelle, `docs/foundation.md` à jour, et les deux rules manquantes.

## Done when
- L'ADR 025 dit pourquoi « Registre » est retenue et pourquoi B et C sont écartées, avec les
  raisons du porteur du projet, sans en inventer.
- Dans `docs/foundation.md`, chaque commande applicable a été relancée, avec son code de sortie et
  la date ; les 25 ADR sont listés ; aucun item applicable n'est rouge ou ouvert.
- « Dépendance justifiée en ADR » et « chaque règle métier a son test » sont écrites comme des
  règles, chacune à un seul endroit.
- `AGENTS.md` est régénéré ; seules les lignes changées dans `AGENTS.local.md` y bougent.

## Files
- `docs/decisions/025-direction-visuelle-registre.md` (nouveau)
- `docs/design-system.md` (lien vers l'ADR 025, dans « Direction » seulement)
- `docs/foundation.md`
- `.claude/rules/00-general/dependances.md`, `.claude/rules/00-general/strategie-tests.md`
- `AGENTS.local.md` (résumés de ces deux rules), `AGENTS.md` (par `install.sh`)
- `docs/plans/foundation-ds99.md`

## Décisions du porteur du projet
**ADR 025**, choix du 2026-12-22 (DS-02) sur la liste des factures (s09) :
- A « Registre », retenue : densité qui convient ; le fond rouge sur toute la ligne montre tout de
  suite qui doit de l'argent ; aspect neutre. Jugée un peu terne, d'où la touche de lie-de-vin.
- B « Le montant d'abord », rejetée : totaux trop gros.
- C « Le statut en couleur », rejetée : trop de couleur (raison précisée le 2026-12-29).

**Dépendances** : tout ajout dans `dependencies` a son ADR. Les outils de dev en sont dispensés,
sauf s'ils remplacent un choix déjà écrit dans un ADR.

**Déploiement (item 12)** : `n/a` jusqu'au premier ship, avec la raison et ce qui reste à décider.

## Règle « chaque règle métier a son test »
Dans `strategie-tests.md`, au-dessus du tableau « Règles à protéger » : une règle métier codée a sa
ligne et son test dans la même story ; sinon, elle va dans « Ce qu'on ne teste pas », avec la raison.

## Escalation check
- Code produit, migration, autorisation, contrat d'API, règle métier, dépendance : non,
  documentation et rules seulement.

## Verification
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `next start` + `curl`, `pnpm e2e`, une
  fois chacun : c'est l'objet même de `docs/foundation.md`.
- Installation depuis un clone propre : reprise du contrôle du README (`docs/plans/readme.md`).
- `install.sh --check` après la régénération.

## Tasks (ordered)
1. [x] ADR 025 et son lien dans `docs/design-system.md`.
2. [x] Les deux rules et leurs résumés dans `AGENTS.local.md`.
3. [x] Relancer les commandes et mettre `docs/foundation.md` à jour.
4. [x] Régénérer `AGENTS.md` (membre) et contrôler son diff.
