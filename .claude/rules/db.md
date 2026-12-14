---
paths:
  - "**/src/shared/db/**"
---
# db — connexion PostgreSQL et migration de production

- Toute requête passe par `db`, exporté de `src/shared/db/client.ts`. Aucun autre fichier ne crée de `Pool` ni n'appelle `drizzle()`, sauf `src/shared/db/migrate.ts`.
- `db` est créé avec `casing: "snake_case"` : les propriétés TypeScript restent en camelCase, les colonnes deviennent snake_case. Ne jamais écrire le nom de colonne à la main pour contourner ce mapping.
- La connexion lit `DATABASE_URL` et lève une `Error` explicite si elle manque ; toute nouvelle variable est ajoutée à `.env.example`.
- `src/shared/db/migrate.ts` reste autonome (aucun import du projet, aucun alias `@/`) : il tourne seul dans le conteneur de migration de production.

Anchor: src/shared/db/client.ts
