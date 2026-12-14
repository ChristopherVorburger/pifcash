# ADR 012 — E-mails transactionnels avec Resend et React Email

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Factures, relances, rappels, invitations, vérification d'adresse et réinitialisation partent par e-mail, depuis un domaine configuré (SPF, DKIM, DMARC). Source : docs/choix.md, « E-mails ».

## Decision
Resend, région d'envoi `eu-west-1` (Irlande), modèles en React Email, envoi depuis `mail.<domaine-pifcash>`. Un seul module e-mail dans le socle partagé : aucune feature n'appelle Resend directement. Les rebonds arrivent par un webhook (`email.bounced`) dont la signature est vérifiée sur le corps brut. En local, Mailpit (aucun envoi réel) ; en test, un faux module qui enregistre les appels. Installé par s07, pas par la fondation (Mailpit est déjà dans le Docker Compose local).

## Considered options
- Scaleway TEM — rejeté : hébergé dans l'UE, mais moins simple à démarrer.

## Consequences
Changer de service ne touche que le module e-mail. Exception assumée au critère « données dans l'UE » : les données du compte Resend sont stockées aux États-Unis.
