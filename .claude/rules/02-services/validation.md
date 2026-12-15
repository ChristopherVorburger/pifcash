---
paths:
  - "**/src/features/*/service.ts"
  - "**/src/features/*/actions.ts"
  - "**/src/features/*/validation.ts"
  - "**/src/features/*/components/**"
---
# validation — Zod décrit, le service fait foi (ADR 021)

- Les schémas Zod d'une feature vivent dans `src/features/<feature>/validation.ts`, qui n'importe que `zod`.
- Le service valide chaque entrée venue de l'extérieur (formulaire, webhook, cron) avec ce schéma (`safeParse`) avant d'agir. Un échec lève `UserFacingError`. Un montant arrive en centimes entiers, jamais en flottant.
- Le formulaire utilise React Hook Form avec `zodResolver` sur le même schéma, pour le confort. Ce n'est jamais un contrôle.
- L'action passe l'entrée au service sans la valider elle-même.
