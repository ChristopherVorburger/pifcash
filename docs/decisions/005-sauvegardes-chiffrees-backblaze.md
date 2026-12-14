# ADR 005 — Sauvegardes pg_dump chiffrées avec age, envoyées vers Backblaze EU

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
La base est auto-hébergée (ADR 004) : sa perte serait celle des factures, à conserver 10 ans. Les sauvegardes ne doivent pas exposer les données à un sous-traitant, et une donnée effacée doit en disparaître dans un délai borné (RGPD). Source : docs/choix.md, « Sauvegardes ».

## Decision
`pg_dump` au format custom, chiffré sur le VPS avec age (clé publique) puis envoyé par rclone vers un compte Backblaze dédié, région EU Central (Amsterdam). La clé privée vit dans le gestionnaire de mots de passe, jamais sur le VPS. Rétention : 30 jours. Restauration testée.

## Considered options
- Sauvegarde non chiffrée chez le fournisseur — rejeté : le sous-traitant lirait toutes les données.
- Sauvegarde sur le même VPS uniquement — rejeté : perdue avec la machine.
- Snapshots du fournisseur seuls — rejeté : pas de chiffrement côté porteur, rétention et restauration moins maîtrisées.

## Consequences
Backblaze ne reçoit que des fichiers illisibles. Perdre la clé privée rend les sauvegardes inutilisables : elle se garde avec soin. Le script et le cron de sauvegarde sont à poser avant la mise en production.
