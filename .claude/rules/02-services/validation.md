---
paths:
  - "**/src/features/*/service.ts"
  - "**/src/features/*/actions.ts"
  - "**/src/features/*/validation.ts"
  - "**/src/features/*/components/**"
---
# validation — Zod décrit, le service fait foi (ADR 021)

- Les schémas Zod d'une feature vivent dans `src/features/<feature>/validation.ts`, qui n'importe que `zod`.
- Le service valide chaque entrée venue de l'extérieur (formulaire, webhook, cron) avec ce schéma (`safeParse`) avant d'agir. Un échec lève `UserFacingError`. Un montant saisi en euros est converti en centimes entiers dans le schéma (`transform`) : il arrive en centimes à la sortie du schéma, jamais en flottant.
- Le formulaire utilise React Hook Form avec `zodResolver(schema, undefined, { raw: true })` : il valide pour le confort, puis envoie la saisie brute à l'action, que le service reparse. Ce n'est jamais un contrôle.
- L'action passe l'entrée au service sans la valider elle-même.
