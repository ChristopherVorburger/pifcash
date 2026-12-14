# ADR 004 — Application et PostgreSQL auto-hébergés sur un VPS OVH en UE

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Le budget est de quelques euros par mois et les données doivent rester dans l'UE (RGPD). Le porteur administre déjà un VPS OVH. Source : docs/choix.md, « Hébergement ».

## Decision
L'application Next.js et PostgreSQL tournent sur la même machine, un VPS OVH situé dans un datacenter de l'UE. Aucun port de la base n'est exposé sur Internet : seule l'application s'y connecte, en local. Le VPS exact (celui en service ou un nouveau) reste à choisir : point ouvert de docs/deployment.md.

## Considered options
- Vercel + base gérée — rejeté : sous-traitant de plus qui détient la base, coût, données hors du contrôle du porteur.
- Service géré pour la base (Neon, Supabase) — rejeté : voir ADR 003.

## Consequences
Coût minimal et maîtrise complète. L'administration du serveur (mises à jour, pare-feu, TLS) est à la charge du porteur. L'accès administrateur au VPS donne techniquement accès à toutes les données : la règle « le dépanneur ne voit pas les données métier » reste organisationnelle au niveau du serveur.
