# Brief : PifCash

## Le problème

Un petit vigneron doit aujourd'hui se déplacer lui-même, souvent jusqu'à Paris, pour vendre son vin aux restaurants. Les restaurateurs sont sollicités par beaucoup de commerciaux et de domaines, et ils rappellent rarement.

Une fois la commande livrée, le vigneron doit encore courir après son argent : il est payé au mieux un à deux mois après, parfois trois à six mois plus tard. Il gère aussi seul les relances et une partie de sa comptabilité, en plus de son métier.

Ordre de grandeur : plusieurs déplacements par an à Paris (transport, hébergement, jours sans travailler au domaine), quelques heures par semaine de relances et de suivi, et une trésorerie bloquée sur des factures payées avec un à six mois de retard.

## Pour qui

L'outil est fait pour le vigneron et les personnes qui travaillent avec lui. Le restaurateur n'a pas de compte : il ne reçoit que des e-mails (factures, rappels, relances). Il a déjà trop de choses à gérer pour adopter un outil de plus.

Chaque domaine a son propre espace. Les rôles sont attribués par domaine :

- **Vigneron** : il administre son domaine. Il gère le stock, les prix, les clients, les commandes et les factures, et il invite les autres personnes.
- **Agent commercial** : il est multicartes, avec un seul compte rattaché à plusieurs domaines. Pour chaque domaine, il consulte le catalogue (stock et prix), voit ses commandes et ajoute des clients et des commandes. Il ne modifie ni le stock ni les prix.
- **Comptable** (optionnel) : il consulte et exporte les factures du domaine, sans toucher aux commandes ni aux clients. Si le vigneron n'en a pas, il fait lui-même ces opérations.

Les données de chaque domaine restent séparées, même pour un agent qui en a plusieurs.

## Briques

- **Authentification** : le vigneron crée son compte et son domaine. Les agents et le comptable entrent par une invitation reçue par e-mail, puis se connectent avec leur compte.
- **Rôles** : vigneron, agent, comptable, attribués par domaine, avec des droits différents.
- **Intégration externe** : envoi d'e-mails au restaurateur (factures, rappels de commande, relances d'impayés) et invitations.
- **Multi-tenant** : chaque domaine a son espace et ses données séparées, même pour un agent rattaché à plusieurs domaines.
- **Tâches asynchrones** : rappels de commande et relances d'impayés envoyés automatiquement, selon une fréquence ou une échéance.
- **Gestion de fichiers** (en plus) : factures générées en PDF et jointes aux e-mails.

## Ce que l'outil doit permettre

- Vendre sans tout faire soi-même : le vigneron et ses agents partagent les clients, le catalogue et les commandes.
- Se faire payer à temps : chaque commande donne une facture en PDF, envoyée par e-mail au restaurant, dont on suit le paiement.
- Ne plus relancer à la main : une fois le client enregistré, l'outil envoie tout seul
  - des rappels de commande au restaurant, selon une fréquence réglable par client (par exemple chaque semaine ou toutes les deux semaines) ;
  - des relances de factures impayées après l'échéance.
- Suivre les commissions : l'outil calcule ce qui revient à chaque agent sur ses ventes. Une commission n'est due qu'une fois la facture du restaurant payée.

## Hors périmètre

- Pas de paiement en ligne : le restaurateur ne paie pas à la commande.
- L'outil ne verse pas d'argent aux agents : il calcule seulement ce qui leur est dû.
- Pas d'espace ni de compte pour le restaurateur.
- Pas de gestion de la livraison ni du transport.
- Pas de gestion de la production ni de la cave (vendanges, assemblages, mise en bouteille).
- Pas de comptabilité complète : déclarations de TVA, bilan, lien avec un logiciel comptable. On s'arrête à l'export des factures.
- Pas de prospection : l'outil suit les clients déjà acquis, pas la recherche de nouveaux restaurants.
- Pas d'application mobile native.
- Pas d'envoi par SMS ou messagerie, uniquement par e-mail.
- Une seule langue (français) et une seule devise (euro).

## Option

Projet vierge, à but pédagogique. Un ami vigneron l'essaie gratuitement comme utilisateur réel ; une ouverture à d'autres domaines se décidera plus tard.
