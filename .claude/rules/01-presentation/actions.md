---
paths:
  - "**/src/features/*/actions.ts"
---
# actions — l'entrée serveur de l'interface

- Toute modification déclenchée par l'interface (formulaire, bouton) passe par une action serveur de `actions.ts`. Pas de `fetch` vers une API maison depuis le client.
- L'action lit la session Better Auth. Sans session, elle refuse. Avec une session, elle passe au service l'id de l'utilisateur et `activeOrganizationId`, puis renvoie sa réponse.
- L'action ne contient ni règle métier ni contrôle de droits, et n'importe jamais `db` ni `repository.ts` : elle appelle `service.ts`.
