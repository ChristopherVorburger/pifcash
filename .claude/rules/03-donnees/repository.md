---
paths:
  - "**/src/features/*/repository.ts"
---
# repository — seul accès à la base d'une feature

- `repository.ts` est le seul fichier de la feature qui importe `db` (`@/shared/db/client`).
- Toute requête sur une donnée métier, lecture ou écriture, filtre par l'id de son domaine. Aucune fonction ne lit ou n'écrit sans ce filtre.
- Toute ligne renvoyée porte son `organizationId`, pour que le service revérifie le domaine sur la ligne : le filtre et la vérification sont deux contrôles, pas un.
- Pas de contrôle de droits ici : c'est le travail du service.
