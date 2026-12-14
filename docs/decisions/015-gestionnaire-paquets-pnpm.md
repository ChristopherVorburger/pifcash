# ADR 015 — pnpm comme gestionnaire de paquets

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Un seul gestionnaire de paquets et un seul lockfile, pour des installations reproductibles en local, dans les worktrees et en production.

## Decision
pnpm, avec `pnpm-lock.yaml` versionné.

## Considered options
- npm — rejeté : plus lent, et les worktrees multiplient les installations.
- Yarn, Bun — rejetés : sans gain pour ce projet.

## Consequences
Le store partagé de pnpm accélère les installations des worktrees. Toutes les commandes du projet passent par `pnpm`.
