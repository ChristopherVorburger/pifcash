# Lots — PifCash

Prérequis : la fondation, posée à l'étape suivante : architecture et design system.

## Lot initial

s01-signup-domain, s02-catalog, s03-clients, s04-orders, s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email, s08-password-reset, s09-payment-tracking, s11-overdue-reminders

Pourquoi : l'hypothèse est que la relance automatique fait payer les restaurateurs plus vite. La boucle va donc jusqu'à la relance des factures en retard (s11), avec toutes ses dépendances. Le mot de passe oublié (s08) n'est pas une dépendance, mais sans lui, un vigneron qui oublie son mot de passe ne peut plus utiliser l'app en production. La facturation électronique attend : elle n'est obligatoire qu'au 1er septembre 2027, et la facture PDF suffit jusque-là.

Sortie : en production, un vigneron crée son compte et son domaine, enregistre ses vins et ses clients, saisit une commande, émet la facture PDF envoyée par e-mail au restaurant ; si la facture passe en retard, le restaurant est relancé automatiquement jusqu'à ce que le vigneron la marque payée.

Hypothèse fausse si : après 3 mois en production, le délai moyen entre émission et paiement n'a pas baissé par rapport au point de départ mesuré sur 10 à 20 factures (voir docs/prd.md). L'objectif reste un délai de paiement de moins de 45 jours : un délai qui baisse sans passer sous 45 jours valide l'hypothèse sans atteindre l'objectif.

## Lots supplémentaires (optionnels)

Lot 2 · Suivi client : s10-invoice-export, s12-order-reminders
Lot 3 · Équipe : s13-invite-member, s14-agent-role, s15-accountant-role, s16-members-list, s17-multi-domain, s18-commissions
Lot 4 · Facturation électronique : s19-connect-pa, s20-transmit-e-invoice, s21-e-invoice-lifecycle
