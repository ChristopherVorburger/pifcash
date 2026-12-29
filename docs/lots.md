# Lots — PifCash

Prérequis : la fondation, posée à l'étape suivante : architecture et design system.

## Lot initial

s01-signup-domain, s02-catalog, s03-clients, s04-orders, s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email, s08-password-reset, s09-payment-tracking, s22-support-role, s11-overdue-reminders, s23-verify-email

Pourquoi : l'hypothèse est que la relance automatique fait payer les restaurateurs plus vite. La boucle va donc jusqu'à la relance des factures en retard (s11), avec toutes ses dépendances. Le mot de passe oublié (s08) n'est pas une dépendance, mais sans lui, un vigneron qui oublie son mot de passe ne peut plus utiliser l'app en production. Le dépanneur (s22) n'est pas une dépendance de la boucle non plus, mais sans lui, dépanner un utilisateur en production passerait par la base de production, donc par ses données, ce qui est contraire au RGPD : même raison que s08, et toutes ses dépendances sont déjà dans le lot. La vérification de l'adresse (s23) non plus : mais l'inscription est ouverte sur Internet dès la mise en production, et sans elle n'importe qui crée un compte avec l'adresse d'un autre ; ses dépendances (s01, s07, s08, s11, s22) sont dans le lot. La facturation électronique attend : elle n'est obligatoire qu'au 1er septembre 2027, et la facture PDF suffit jusque-là.

Ouverture d'un bloc (décision du 2026-12-10) : chaque story du lot initial peut être déployée à son ship, mais la production n'est ouverte aux utilisateurs, inscription comprise, qu'une fois tout le lot livré. Sinon, s01 tournerait avec une inscription ouverte et sans vérification jusqu'à la livraison de s23. Le moyen de garder la production fermée d'ici là se fixe dans docs/deployment.md (`/ztp-architect`).

Sortie : en production, un vigneron crée son compte et son domaine, vérifie son adresse, enregistre ses vins et ses clients, saisit une commande, émet la facture PDF envoyée par e-mail au restaurant ; si la facture passe en retard, le restaurant est relancé automatiquement jusqu'à ce que le vigneron la marque payée ; et l'éditeur dépanne un compte sans lire ses données.

Hypothèse fausse si : après 3 mois en production, le délai moyen entre émission et paiement n'a pas baissé par rapport au point de départ mesuré sur 10 à 20 factures (voir docs/prd.md). L'objectif reste un délai de paiement de moins de 45 jours : un délai qui baisse sans passer sous 45 jours valide l'hypothèse sans atteindre l'objectif.

## Lots à livrer

Ordre : lot 2 → lot 3 → lot 4, après le lot initial. Tous sont dans le périmètre du PRD ; aucun n'est optionnel.

Lot 2 · Suivi client : s10-invoice-export, s12-order-reminders
Dépend du lot initial seulement (s10 → s09 ; s12 → s03, s05, s11).

Lot 3 · Équipe : s13-invite-member, s14-agent-role, s15-accountant-role, s16-members-list, s17-multi-domain, s18-commissions, s24-delete-account, s25-close-domain
Dépend du lot 2 : s14 → s10, s12 ; s15 → s10, s12 ; s25 → s10, s12. Et du lot initial : s15 → s11. s13 → s23 (lot initial).
La suppression de compte (s24) et la fermeture du domaine (s25) arrivent ici parce qu'elles dépendent du retrait d'un membre (s16), des commissions (s18) et de l'export (s10).
Part en production d'un bloc : s18 sort avec s13 et s14, pour qu'aucune facture d'agent ne soit émise sans commission ; s24 sort avec s25, pour qu'un vigneron à qui la suppression de compte est refusée puisse fermer son domaine.

Lot 4 · Facturation électronique : s19-connect-pa, s20-transmit-e-invoice, s21-e-invoice-lifecycle
Dépend du lot 3 : s19 → s13, s25 ; s20 → s25 ; s21 → s13, s14, s15, s18, s25 (donc du lot 2 par s15 → s10, s12 et s25 → s10, s12).
Échéance : en production avant le 1er septembre 2027, date de l'obligation d'émission des PME (voir docs/prd.md, Constraints et Success criteria). Les lots 2 et 3 entiers passent donc avant cette date : s19 dépend de s25, qui dépend elle-même de s24, s18, s17, s16 et s12.

## Hors lots : landing page

Stratégie : produit d'abord (décision du 2026-12-29). La landing se fait à part, jamais dans une story, après le lot initial et quand l'ouverture à d'autres domaines est décidée.

Pourquoi : l'hypothèse porte sur les relances automatiques, et se vérifie avec l'usage réel du premier vigneron, déjà acquis. Une landing testerait l'intérêt d'inconnus, qui ne pourraient pas s'inscrire avant l'ouverture de la production.
