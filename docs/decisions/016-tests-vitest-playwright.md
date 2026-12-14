# ADR 016 — Vitest pour les tests unitaires et d'accès aux données, Playwright pour l'E2E

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
La doctrine de test place chaque règle à sa couche : service (dépôt simulé), accès aux données (vraie base), parcours de bout en bout (navigateur). Le produit est une application web.

## Decision
Vitest pour les tests de service et d'accès aux données (sur un vrai PostgreSQL local). Playwright pour l'E2E, sur Chromium.

## Considered options
- Jest — rejeté : configuration plus lourde avec TypeScript et l'ESM.
- Cypress — rejeté : plus lent, et moins à l'aise avec plusieurs onglets ou contextes de navigation.

## Consequences
Un test DAO a besoin du PostgreSQL local (Docker Compose, ADR 018).
