---
paths:
  - "**/src/features/*/service.ts"
  - "**/src/features/*/actions.ts"
---
# validation — le service valide toute entrée

- Le service valide chaque entrée venue de l'extérieur (formulaire, webhook, cron) avant d'agir : types, champs obligatoires, bornes. Un montant arrive en centimes entiers, jamais en flottant.
- L'action convertit seulement le `FormData` en objet et le passe au service. Elle ne valide rien.
- Pas de bibliothèque de validation tant qu'aucune story ne l'a ajoutée : son ajout est un changement de dépendance (voie full).
