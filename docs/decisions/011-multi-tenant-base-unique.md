# ADR 011 — Une seule base pour tous les domaines, rôle par domaine

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Un agent multicartes a un seul compte rattaché à plusieurs domaines, avec un rôle par domaine ; les données de chaque domaine restent séparées. Source : docs/choix.md, « Locataire ».

## Decision
Une seule base, un seul schéma. Toute donnée métier porte l'identifiant de son domaine. Un utilisateur peut être membre de plusieurs domaines, avec un rôle par domaine (plugin organization, ADR 009). Le domaine actif est porté par la session.

## Considered options
- Une base ou un schéma par domaine — rejeté : migrations et sauvegardes multipliées, et un agent multicartes traverserait plusieurs bases.

## Consequences
Exploitation simple. L'isolation dépend du filtre par domaine dans chaque requête (ADR 010).
