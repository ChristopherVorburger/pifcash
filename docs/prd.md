# PRD — PifCash

## Idea validation
### Problem
Un petit vigneron se déplace lui-même, souvent jusqu'à Paris, pour vendre son vin aux restaurants. Les restaurateurs sont sollicités par beaucoup de commerciaux et de domaines, et ils rappellent rarement.

Une fois la commande livrée, le vigneron doit encore courir après son argent : il est payé au mieux à un ou deux mois, parfois à trois ou six mois. Il gère seul les relances de commande, les relances d'impayés et une partie de sa comptabilité, en plus de son métier.

Ce que ça lui coûte : plusieurs déplacements par an à Paris (transport, hébergement, jours sans travailler au domaine), quelques heures par semaine de relances et de suivi, et une trésorerie bloquée sur des factures payées avec un à six mois de retard.

### Target users
- **Le vigneron**, seul utilisateur de la V1. Il administre son domaine : catalogue, clients, commandes, factures, paiements, export. Un compte correspond à un domaine. Il utilise l'outil depuis un ordinateur ou depuis le navigateur de son téléphone.
- **Le restaurateur**, destinataire sans compte. Il ne reçoit que des e-mails : factures, rappels de commande, relances d'impayés. Il a déjà trop de choses à gérer pour adopter un outil de plus.
- Premier utilisateur réel : un ami vigneron, qui l'utilise gratuitement. L'ouverture à d'autres domaines se décidera plus tard.

### Hypothesis to verify
**Des relances d'impayés envoyées automatiquement par e-mail suffisent à faire payer les restaurants plus vite, sans relance manuelle du vigneron.**

Signal : sur 3 mois d'usage réel, le délai moyen de paiement des factures passe sous 45 jours, et le vigneron ne fait plus aucune relance à la main. Le délai est mesuré entre l'émission de la facture et son paiement.

Non vérifiée avant de construire. Le point de départ (délai moyen actuel) sera mesuré avant la mise en production.

## Starting point
- Situation: new project
- Product type: web application (responsive, utilisable depuis le navigateur d'un téléphone ; pas d'application native)

## Reference
None

## Perimeter
### In scope (core loop)
| Feature | Complexity (1-5) | Why this score |
|---|---|---|
| Inscription du vigneron, création de son domaine, connexion | 3 | Authentification et création de l'espace du domaine |
| Catalogue : vins, prix, stock | 2 | Formulaire, persistance, liste |
| Clients restaurants : coordonnées, e-mail de facturation, fréquence de rappel de commande | 2 | Formulaire, persistance, liste |
| Commandes : saisie par le vigneron pour un client, décompte du stock | 3 | Plusieurs états, règles de stock |
| Facture PDF générée depuis la commande (mentions légales obligatoires, numérotation continue) et envoyée par e-mail au restaurant | 4 | Génération de fichier et intégration e-mail. Garde sa place : la facture envoyée est le point de départ de l'hypothèse |
| Suivi du paiement : échéance, marquer payée, statut en retard | 3 | États et règle d'échéance |
| Relances automatiques des factures impayées après l'échéance | 4 | Tâche planifiée et e-mail. Garde sa place : c'est l'hypothèse elle-même |
| Rappels de commande automatiques au restaurant, selon une fréquence réglable par client (par exemple chaque semaine ou toutes les deux semaines) | 4 | Tâche planifiée et e-mail. Garde sa place : brique « tâches asynchrones » du brief, sur le même mécanisme que les relances |
| Export des factures par le vigneron | 2 | Export simple |

Scale: 1 trivial CRUD · 2 form + persistence + list · 3 business logic / several states · 4 integrations, payments, roles · 5 real-time, migrations, external systems. A 5 is an out-of-scope candidate — keep it only if it IS the core value.

### Out of scope
- Comptes agent commercial et comptable : le vigneron est le seul utilisateur.
- Invitations par e-mail.
- Rôles et droits par domaine.
- Agent rattaché à plusieurs domaines, et tout accès d'un utilisateur à plusieurs domaines.
- Calcul et suivi des commissions des agents.
- Versement d'argent aux agents.
- Paiement en ligne : le restaurateur ne paie pas à la commande.
- Paiements partiels et acomptes : une facture est payée ou non payée.
- Avoirs, annulation ou correction d'une facture émise.
- Facturation électronique via plateforme agréée et formats structurés (Factur-X, UBL, CII) : voir Constraints.
- Espace ou compte pour le restaurateur.
- Gestion de la livraison et du transport.
- Gestion de la production et de la cave (vendanges, assemblages, mise en bouteille).
- Comptabilité complète : déclarations de TVA, bilan, lien avec un logiciel comptable. On s'arrête à l'export des factures.
- Prospection : l'outil suit les clients déjà acquis, il ne cherche pas de nouveaux restaurants.
- Modèles d'e-mail éditables : les textes sont fixes, seules les fréquences et les échéances se règlent.
- Import de données existantes (clients, vins, anciennes factures).
- Application mobile native.
- Envoi par SMS ou messagerie : e-mail uniquement.
- Plusieurs langues ou devises : français et euro uniquement.

### Differentiation
À la différence d'un logiciel de facturation générique, les relances d'impayés et les rappels de commande partent tout seuls dès que le client est enregistré. Le restaurateur n'a rien à installer et aucun compte à créer : tout passe par e-mail.

## Constraints
- **Temps** : pas de date imposée, projet pédagogique. Mise en production dès que la boucle cœur est prête, pour que l'ami vigneron l'utilise réellement.
- **Budget** : quelques euros par mois au plus, avec un service d'e-mail transactionnel gratuit ou peu cher.
- **Réglementaire, factures** : chaque facture porte les mentions légales obligatoires en France et suit une numérotation continue.
- **Réglementaire, facturation électronique** : la réforme française impose aux PME et micro-entreprises d'émettre leurs factures B2B en format électronique, via une plateforme agréée, vraisemblablement à partir du 1er septembre 2027 (date à vérifier sur impots.gouv.fr). À partir de là, la facture PDF par e-mail ne sera plus conforme pour un restaurant français. Ce passage est hors V1, à traiter avant l'échéance si l'usage réel continue.
- **RGPD** : l'outil stocke des e-mails et des coordonnées de restaurants. Hébergement dans l'UE et minimisation des données.
- **Délivrabilité** : les e-mails partent d'un domaine configuré avec SPF, DKIM et DMARC. Sans ça, ils finissent en spam et l'hypothèse ne peut pas être testée.
- **Dépendances** : un service d'envoi d'e-mails transactionnels, et un nom de domaine d'envoi.
- Le choix du stack et de l'hébergeur revient à `/ztp-architect`.

## Success criteria
1. Les 9 fonctionnalités du périmètre sont déployées en production et l'ami vigneron s'en sert.
2. Point de départ : avant la mise en production, le délai moyen de paiement est mesuré sur ses 10 à 20 dernières factures.
3. Sur 3 mois d'usage réel :
   - 100 % de ses factures aux restaurants passent par PifCash ;
   - le délai moyen de paiement (émission → paiement) est inférieur à 45 jours ;
   - zéro relance manuelle, déclarée par le vigneron ;
   - chaque facture passée en retard a reçu au moins une relance automatique, ce qui se vérifie dans l'historique des envois.

Si le délai ne baisse pas alors que les relances partent bien, l'hypothèse est réfutée.
