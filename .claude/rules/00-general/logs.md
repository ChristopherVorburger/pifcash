---
paths:
  - "**/src/**"
---
# logs — RGPD d'abord (ADR 013)

- Pas de bibliothèque de log : `console.error` côté serveur, et seulement pour une erreur.
- Jamais de donnée personnelle ou métier dans un log ou un message d'erreur : ni e-mail, ni nom, ni montant, ni contenu de facture. Des identifiants (id d'objet, id de domaine), oui.
