---
paths:
  - "**/src/features/*/service.ts"
---
# service — règles métier et autorisation (ADR 023)

- Le service reçoit la `Session` de l'appelant (id de l'utilisateur, `activeOrganizationId`, rôle). Il ne lit ni cookies ni en-têtes HTTP.
- L'appartenance au domaine actif est garantie par `@/shared/auth` : il relit le rôle sur la ligne `member` à chaque requête (`getActiveMember`), et sans cette ligne il ne renvoie pas de session. Le service ne la revérifie pas.
- Chaque fonction déclare ses rôles autorisés. Refus par défaut.
- Ordre des contrôles : d'abord le rôle de la session, sans toucher la base ; puis, sur l'objet renvoyé par le repository, son domaine est le domaine actif ; enfin, pour un agent, l'objet lui est rattaché.
- Un objet absent ou d'un autre domaine répond « introuvable » (`UserFacingError`), jamais « interdit » : la réponse ne révèle pas qu'il existe ailleurs.
- Les rôles autorisés viennent de `docs/choix.md`, « Droits par rôle ». Une feature qui n'y figure pas y est ajoutée avant d'être codée.
- Le service accède à la base seulement par le `repository.ts` de sa feature.
