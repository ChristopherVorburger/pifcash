---
paths:
  - "**/src/features/*/repository.ts"
---
# repository — seul accès à la base d'une feature

- `repository.ts` est le seul fichier de la feature qui importe `db` (`@/shared/db/client`).
- Toute requête sur une donnée métier filtre par l'id de son domaine. Aucune fonction ne lit ou n'écrit sans ce filtre.
- Pas de contrôle de droits ici : c'est le travail du service.
