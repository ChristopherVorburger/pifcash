---
paths:
  - "**/src/**"
---
# cache — aucune donnée métier en cache en V1

- Jamais de `use cache`, de `cache: "force-cache"` ni de `unstable_cache` sur une donnée d'un domaine : une clé mal construite servirait les données d'un domaine à un autre.
- Le défaut de Next 16 (données dynamiques) s'applique partout.
