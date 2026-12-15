---
paths:
  - "**/src/shared/**"
---
# singletons — un client durable, une instance

- Un client durable (pool PostgreSQL, Better Auth, client e-mail) est créé une seule fois, dans son module de `src/shared/`, et exporté.
- S'il ouvre des connexions, il est gardé dans `globalThis` hors production, comme `pool` dans `src/shared/db/client.ts`.

Anchor: src/shared/db/client.ts
