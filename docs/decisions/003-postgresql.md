# ADR 003 — PostgreSQL comme base de données

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Une seule base porte plusieurs domaines (multi-tenant), des montants en centimes, des dates d'échéance et des états. Le porteur maîtrise déjà PostgreSQL. Source : docs/choix.md, « Base de données ».

## Decision
PostgreSQL. Pas de RLS en V1 ; elle reste possible plus tard comme filet.

## Considered options
- Turso / SQLite — rejeté : Turso est un service hébergé alors que tout doit tenir sur le VPS ; la chaîne de sauvegarde et l'expérience sont sur Postgres ; Postgres a des types plus riches (numeric, enums, dates).
- Service géré (Neon, Supabase) — rejeté : coût en plus, un sous-traitant de plus qui détient la base vive, joignable depuis Internet par défaut.

## Consequences
Types riches et transactions solides. L'isolation entre domaines repose entièrement sur le code (ADR 010) tant qu'il n'y a pas de RLS.
