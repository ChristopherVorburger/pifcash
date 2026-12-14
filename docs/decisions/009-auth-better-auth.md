# ADR 009 — Better Auth avec les plugins organization, admin et twoFactor

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Le périmètre exige inscription, connexion, vérification d'adresse, mot de passe oublié, invitations, appartenance d'un compte à plusieurs domaines, un rôle global de dépannage et une double authentification. Source : docs/choix.md, « Authentification ».

## Decision
Better Auth, avec :
- organization : une organisation = un domaine ; rôles sur mesure vigneron, agent, comptable (access control) ;
- admin : rôle global sur mesure `depanneur`, limité à lister, voir, bloquer et débloquer les comptes et révoquer leurs sessions ; ni impersonate, ni set-email, ni set-password, ni set-role, ni delete ;
- twoFactor : obligatoire pour le dépanneur.
Installé par s01 (et ses plugins par les stories qui les utilisent), pas par la fondation.

## Considered options
- Auth.js — rejeté : désormais maintenu par l'équipe Better Auth, qui oriente les nouveaux projets vers Better Auth.
- Auth maison — rejeté : beaucoup de code et de risques de sécurité pour un besoin déjà couvert.

## Consequences
Membres, invitations et multi-domaines viennent du plugin. Le rattachement client ↔ agent reste une colonne métier, hors du plugin. La permission exigée par `unbanUser` est à vérifier à l'implémentation de s22.
