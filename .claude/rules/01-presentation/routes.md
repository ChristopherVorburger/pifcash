---
paths:
  - "**/src/app/**"
---
# routes — src/app/ ne contient que des routes

- Deux route groups : `(public)` pour les pages sans session (connexion, invitation), `(app)` pour tout ce qui exige une session. Un seul `layout.tsx` racine (`<html>`, `<body>`), un layout par groupe. Un même chemin d'URL ne peut pas exister dans les deux groupes (Next lève une erreur).
- Une page, un layout ou un route handler importe seulement `@/features/<feature>` : jamais `@/shared/db` ni `drizzle-orm` (ESLint bloque).
- Un route handler sert seulement à un appelant externe (webhook Resend, cron). Il vérifie d'abord sa signature ou son secret, et refuse sinon.
- Un layout ou une page peut rediriger vers la connexion pour le confort de l'utilisateur, mais ce n'est pas un contrôle : le service revérifie toujours session, domaine et rôle (ADR 010).
- Le domaine actif se lit dans la session (`activeOrganizationId`, Better Auth) côté service. Jamais de segment `[domaine]` ni de paramètre d'URL qui porte l'id du domaine.
- Pas de `_components/` ni de `_lib/` sous `src/app/` : un composant va dans `components/` de sa feature.

Anchor: src/app/layout.tsx
