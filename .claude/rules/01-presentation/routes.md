---
paths:
  - "**/src/app/**"
---
# routes — src/app/ ne contient que des routes

- Deux route groups : `(public)` pour les pages sans session (connexion, invitation), `(app)` pour tout ce qui exige une session. Un seul `layout.tsx` racine (`<html>`, `<body>`), un layout par groupe. Un même chemin d'URL ne peut pas exister dans les deux groupes (Next lève une erreur).
- Une page, un layout ou un route handler importe seulement `@/features/<feature>`, `@/shared/auth` et `@/shared/ui` (composants de présentation du design system, sans accès aux données) : jamais `@/shared/db`, `drizzle-orm` ni un autre module de `src/shared/` (ESLint bloque).
- Un route handler sert seulement à un appelant externe (webhook Resend, cron). Il vérifie d'abord sa signature ou son secret, et refuse sinon.
- C'est l'appelant qui lit la session : l'action, ou la page qui lit des données, qui la passe au service. Le domaine actif vient de cette session (`activeOrganizationId`). Jamais de segment `[organizationId]` ni de paramètre d'URL qui porte l'id du domaine.
- `cacheComponents` est actif : un composant qui lit la session (`cookies()`) est toujours dans un `<Suspense>`, jamais dans un layout. Hors boundary, `next build` échoue ; dans un layout, il bloque tout le segment.
- Un layout ou une page peut rediriger vers la connexion pour le confort de l'utilisateur, mais ce n'est pas un contrôle : le service revérifie toujours domaine et rôle (ADR 023).
- Une action serveur qui n'appartient à aucune feature (ex. la connexion de test) peut vivre dans le fichier de sa page, en fonction marquée `"use server"`.
- Pas de `_components/` ni de `_lib/` sous `src/app/` : un composant va dans `components/` de sa feature.
- Seule exception au « que des routes » : un `route.test.ts` se place à côté de son `route.ts`.

Anchor: src/app/layout.tsx
