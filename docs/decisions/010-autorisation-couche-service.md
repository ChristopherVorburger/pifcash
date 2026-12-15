# ADR 010 — Autorisation côté serveur, dans la couche service, sur un objet précis

- Status: superseded by 023
- Date: 2026-12-14
- Scope: framing

## Context
Une erreur d'autorisation ouvrirait les données d'un domaine à un autre, ou celles d'un agent à un autre. Source : docs/choix.md, « Autorisation » ; invariants transverses de docs/stories.md.

## Decision
Le contrôle vit dans le code serveur, dans la couche service. Le navigateur ne lit jamais la base. Toute vérification porte sur un objet précis : son domaine (lu sur l'objet, jamais pris du seul domaine actif) doit être le domaine actif, dont l'utilisateur est membre ; le rôle de l'utilisateur dans ce domaine autorise l'action ; pour un agent, l'objet lui est rattaché. Refus par défaut : chaque action déclare ses rôles autorisés. Détail des droits de chaque rôle : docs/choix.md, « Droits par rôle ».

## Considered options
- RLS PostgreSQL dès la V1 — reporté : elle dupliquerait dans des policies SQL les règles d'accès déjà vérifiées par la couche service, alors que ces règles évoluent encore story après story (agent, comptable, dépanneur, multi-domaines). À réévaluer comme filet une fois les droits stabilisés, après le lot 3.
- Contrôle dans les composants ou le middleware seul — rejeté : une action serveur appelée directement le contournerait.

## Consequences
Une seule couche à auditer. Chaque action serveur doit passer par le service : une requête directe à la base depuis une page est interdite.
