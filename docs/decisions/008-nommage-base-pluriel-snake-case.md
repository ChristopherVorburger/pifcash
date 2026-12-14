# ADR 008 — Tables au pluriel, colonnes en snake_case

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
docs/choix.md laissait à trancher le nommage des tables générées par Better Auth, aligné sur le reste du schéma. Sans convention unique, le schéma mélangerait `user` et `invoices`, `emailVerified` et `created_at`.

## Decision
Toutes les tables sont au pluriel (`users`, `invoices`) et toutes les colonnes en snake_case (`created_at`). Côté TypeScript, les propriétés restent en camelCase. Better Auth est configuré avec `usePlural: true` et ses colonnes sont mappées en snake_case.

## Considered options
- Singulier + snake_case — rejeté : moins courant en Postgres pour des collections.
- Défaut de Better Auth (singulier, colonnes camelCase) — rejeté : impose des guillemets en SQL (`"emailVerified"`) et diverge du reste du schéma.

## Consequences
SQL lisible sans guillemets. Le mapping des colonnes d'auth en snake_case est à vérifier dans la doc Better Auth au moment de s01 (première génération du schéma d'auth).
