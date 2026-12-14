# ADR 006 — Drizzle comme ORM, avec le driver pg

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Le schéma et les requêtes doivent rester proches du SQL, et l'authentification (Better Auth, ADR 009) doit partager le même outil de schéma et de migration. Source : docs/choix.md, « ORM ».

## Decision
Drizzle ORM (0.x stable) avec le driver `pg` (node-postgres). Le schéma est écrit en TypeScript. Better Auth s'y branche par son adaptateur Drizzle, et son CLI `generate` produit les tables d'auth sous forme de schéma Drizzle.

## Considered options
- Prisma — rejeté : moins proche du SQL, schéma dans un langage à part, et moins connu du porteur.
- Driver postgres.js plutôt que pg — rejeté : les deux sont pris en charge ; pg est le plus répandu, et le changer ne touche que la connexion.

## Consequences
Ce qui est écrit est ce qui s'exécute. Les tables d'auth suivent les mêmes migrations que le reste (ADR 007).
