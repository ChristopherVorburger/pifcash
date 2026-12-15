# ADR 023 — Autorisation : rôle d'abord, filtre par domaine dans le repository, vérification sur la ligne dans le service

- Status: accepted
- Date: 2026-12-15
- Scope: framing

## Context
L'ADR 010 place l'autorisation dans la couche service, sur un objet précis. Le CRUD de test « dépenses » a montré trois flous : dans quel ordre contrôler, qui filtre par domaine (le repository, le service, ou les deux), et qui garantit que l'utilisateur est encore membre du domaine actif. Better Auth vérifie l'appartenance quand un domaine devient actif, mais le rôle n'est pas dans sa session : il vit dans la ligne `member`. Ce nouvel ADR remplace le 010 et en reprend tout le reste.

## Decision
Le contrôle vit dans le code serveur, dans la couche service ; le navigateur ne lit jamais la base. Refus par défaut : chaque fonction de service déclare ses rôles autorisés, tirés de docs/choix.md, « Droits par rôle ».
- L'appelant (action ou page) lit la session par `@/shared/auth` et la passe entière au service. `@/shared/auth` relit le rôle sur la ligne `member` à chaque requête ; sans cette ligne, il ne renvoie pas de session. L'appartenance au domaine actif est garantie là.
- Le service vérifie d'abord le rôle, sans toucher la base.
- Le repository filtre toute lecture et toute écriture par domaine, et renvoie l'`organizationId` de chaque ligne.
- Le service revérifie sur la ligne renvoyée que son domaine est le domaine actif, puis, pour un agent, que l'objet lui est rattaché. Un objet absent ou d'un autre domaine répond « introuvable ».

## Considered options
- Garder l'ADR 010 tel quel — rejeté : il ne dit ni l'ordre, ni qui filtre, et chaque agent a tranché autrement dans le CRUD de test.
- Filtre seul dans le repository — rejeté : un filtre oublié dans une requête ouvrirait un domaine à un autre sans autre barrière.
- Vérification seule dans le service, après une lecture non filtrée — rejeté : la donnée d'un autre domaine serait déjà chargée, et une écriture non filtrée ne peut pas être vérifiée avant d'avoir eu lieu.
- RLS PostgreSQL dès la V1 — toujours reporté, pour les raisons de l'ADR 010 : à réévaluer après le lot 3.
- Contrôle dans les composants ou le middleware seul — rejeté : une action serveur appelée directement le contournerait.

## Consequences
Deux barrières indépendantes contre une fuite entre domaines : le filtre et la vérification. Un refus de rôle coûte zéro requête. Le retrait d'un membre prend effet à sa requête suivante, sans attendre l'expiration de sa session.
