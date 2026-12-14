# ADR 001 — Monolithe full-stack Next.js, organisé par feature

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Les règles métier de PifCash (décompte du stock, émission de facture, numérotation continue) doivent passer dans une seule transaction. Les stories sont verticales : écran, action serveur et base dans un même diff. Source : docs/choix.md, « Architecture ».

## Decision
Une seule application Next.js porte l'interface, les actions serveur et l'accès à la base. Le code est rangé par feature (clients, factures, relances, équipe, e-facture), chaque feature contenant ses couches, avec un socle partagé (accès domaine + rôle, base, e-mail).

## Considered options
- Front et API séparés — rejeté : chaque story toucherait deux applications, deux déploiements, et plus de surface de sécurité (CORS, cookies, deux origines).
- Microservices — rejeté : transactions distribuées entre services, démesuré pour un vigneron.
- Rangement par couche technique seule (components/, services/, db/ à la racine) — rejeté : un diff de story s'éparpillerait dans tout le dépôt.

## Consequences
Une transaction couvre toute règle métier ; un seul déploiement. Le socle partagé doit rester petit : une feature n'importe pas les couches internes d'une autre.
