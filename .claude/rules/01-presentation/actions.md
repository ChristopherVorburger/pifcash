---
paths:
  - "**/src/features/*/actions.ts"
---
# actions — l'entrée serveur de l'interface

- Toute modification déclenchée par l'interface (formulaire, bouton) passe par une action serveur de `actions.ts`. Pas de `fetch` vers une API maison depuis le client.
- L'action lit la session par `@/shared/auth`, quelle que soit sa source (Better Auth ou session de test). Sans session, elle refuse. Avec une session, elle passe au service la `Session` entière (id de l'utilisateur, `activeOrganizationId`, rôle), puis renvoie sa réponse.
- L'action ne contient ni règle métier ni contrôle de droits, et n'importe jamais `db` ni `repository.ts` : elle appelle `service.ts`.
