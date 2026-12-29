---
validated: yes
track: chore
---
# Plan — Chore ds07-landing-strategy

Branch: `chore/ds07-landing-strategy`

## Goal
Noter dans `docs/lots.md` la stratégie de landing page choisie (leçon DS-07) : produit d'abord.

## Done when
- `docs/lots.md` se termine par une section « Hors lots : landing page » qui dit la stratégie, sa
  date, le moment de la landing et la raison, avec le texte validé par le porteur du projet.
- Aucune ligne existante de `docs/lots.md` n'est modifiée.

## Files
- `docs/lots.md` (ajout en fin de fichier seulement)
- `docs/plans/ds07-landing-strategy.md`

## Escalation check
- Code produit qui change de comportement, migration de schéma, autorisation, contrat d'API, règle
  métier, dépendance : non, documentation seule.

## Verification
- `git diff --numstat -- docs/lots.md` : des ajouts, zéro suppression.
- Relecture du texte ajouté contre le texte validé. Ni test, ni typecheck, ni build : aucun code ne
  change.

## Tasks (ordered)
1. [x] Ajouter la section à la fin de `docs/lots.md` :

```markdown
## Hors lots : landing page

Stratégie : produit d'abord (décision du 2026-12-29). La landing se fait à part, jamais dans une story, après le lot initial et quand l'ouverture à d'autres domaines est décidée.

Pourquoi : l'hypothèse porte sur les relances automatiques, et se vérifie avec l'usage réel du premier vigneron, déjà acquis. Une landing testerait l'intérêt d'inconnus, qui ne pourraient pas s'inscrire avant l'ouverture de la production.
```
2. [x] Lancer la vérification.
