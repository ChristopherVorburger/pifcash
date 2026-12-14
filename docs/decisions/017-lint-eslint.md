# ADR 017 — ESLint avec la configuration Next.js

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Il faut un linter qui connaisse les règles propres à Next.js et React.

## Decision
ESLint, avec la configuration générée par `create-next-app` (`eslint-config-next`).

## Considered options
- Biome — rejeté : un seul outil plus rapide, mais sans les règles propres à Next.js.

## Consequences
Le lint suit les recommandations de Next.js. Le formatage reste à la charge de l'éditeur tant qu'aucun formateur n'est ajouté.
