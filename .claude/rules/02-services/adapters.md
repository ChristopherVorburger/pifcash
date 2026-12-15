---
paths:
  - "**/src/**"
---
# adapters — un service externe, une porte

- Un fournisseur externe (e-mail, plateforme e-facture) s'appelle seulement par son adaptateur, qui expose des fonctions métier (`sendInvoiceEmail`, pas `resend.emails.send`). Aucun autre fichier n'importe son SDK.
- L'adaptateur e-mail vit dans `src/shared/email/` (socle, docs/choix.md). L'adaptateur e-facture vit dans `src/features/e-invoicing/`.
- Le choix de l'implémentation (réelle ou locale) se fait dans l'adaptateur, d'après une variable d'environnement. Jamais dans la feature appelante.
