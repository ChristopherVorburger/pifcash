---
paths:
  - "**/src/features/*/service.ts"
---
# service — règles métier et autorisation (ADR 010)

- Le service reçoit l'utilisateur et le domaine actif de l'appelant. Il ne lit ni cookies ni en-têtes HTTP.
- Chaque fonction déclare ses rôles autorisés. Refus par défaut.
- Avant d'agir sur un objet, le service vérifie, dans cet ordre : le domaine lu sur l'objet est le domaine actif, l'utilisateur en est membre, son rôle dans ce domaine autorise l'action, et pour un agent, l'objet lui est rattaché.
- Le service accède à la base seulement par le `repository.ts` de sa feature.
