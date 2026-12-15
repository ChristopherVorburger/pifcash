---
paths:
  - "**/src/**"
  - "**/.env.example"
---
# env — variables d'environnement

- Le module qui utilise une variable la lit lui-même dans `process.env` et lève une `Error` explicite si elle manque.
- Toute nouvelle variable est ajoutée à `.env.example`, avec son nom et sans valeur secrète. `.env` n'est jamais versionné.
- Aucun secret dans une variable `NEXT_PUBLIC_` : elle part dans le navigateur.
