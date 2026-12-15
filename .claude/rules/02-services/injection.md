---
paths:
  - "**/src/features/*/service.ts"
  - "**/src/**/*.test.ts"
---
# injection — import direct, vi.mock en test

- Un service importe directement son repository et ses adaptateurs. Pas de fabrique `createXService`, pas de conteneur d'injection.
- Un test de service remplace ses dépendances avec `vi.mock` sur leur module. L'E2E ne mocke rien : il passe par l'implémentation locale (Mailpit).
