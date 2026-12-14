# ADR 013 — Suivi des erreurs avec Sentry, données en UE

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Le dépanneur diagnostique les bugs sans lire les données métier : il faut un suivi des erreurs qui n'embarque pas de données personnelles. Source : docs/choix.md, « Sous-traitants ».

## Decision
Sentry, organisation dédiée à PifCash avec l'emplacement de données EU (Francfort), `sendDefaultPii: false` et un `beforeSend` qui nettoie les événements. Installé par la story qui en a besoin, pas par la fondation.

## Considered options
- Aucune solution de suivi d'erreurs, logs du serveur seuls — rejeté : le diagnostic passerait par le serveur, donc par ses données.

## Consequences
L'emplacement des données Sentry se choisit à la création de l'organisation et ne se change plus.
