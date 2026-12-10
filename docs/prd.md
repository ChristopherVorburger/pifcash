# PRD — PifCash

## Idea validation
### Problem
Un petit vigneron se déplace lui-même, souvent jusqu'à Paris, pour vendre son vin aux restaurants. Les restaurateurs sont sollicités par beaucoup de commerciaux et de domaines, et ils rappellent rarement.

Une fois la commande livrée, le vigneron doit encore courir après son argent : il est payé au mieux à un ou deux mois, parfois à trois ou six mois. Il gère seul les relances de commande, les relances d'impayés et une partie de sa comptabilité, en plus de son métier.

Ce que ça lui coûte : plusieurs déplacements par an à Paris (transport, hébergement, jours sans travailler au domaine), quelques heures par semaine de relances et de suivi, et une trésorerie bloquée sur des factures payées avec un à six mois de retard.

### Target users
Chaque domaine a son propre espace, et les rôles sont attribués par domaine. Tous utilisent l'outil depuis un ordinateur ou depuis le navigateur de leur téléphone.

- **Le vigneron** crée son compte et son domaine, qu'il administre : catalogue (stock, prix), clients, commandes, factures, paiements, export, commissions. Il invite les autres personnes et rattache ses clients à ses agents.
- **L'agent commercial**, multicartes, a un seul compte rattaché à plusieurs domaines. Pour chaque domaine, il consulte le catalogue, ajoute des clients, qui lui sont rattachés, et ne voit et ne modifie que les siens ; il saisit les commandes de ses clients, en émet les factures, et voit les commandes et factures de ses clients ainsi que ses commissions. Il ne modifie ni le stock ni les prix. Un client sans agent est un client direct du domaine, que seuls le vigneron et le comptable voient. Les données de chaque domaine restent séparées.
- **Le comptable**, optionnel, consulte les clients, les commandes et les factures du domaine, exporte les factures et en suit le paiement (marquer payée, annuler ce marquage), sans modifier commandes ni clients et sans accès au catalogue des vins. Sans comptable, le vigneron fait lui-même ces opérations.
- **Le restaurateur**, destinataire sans compte. Il reçoit des e-mails : factures, rappels de commande, relances d'impayés. Il peut se désabonner des rappels de commande depuis le lien de l'e-mail, sans compte ; factures et relances continuent. Une fois la facturation électronique en place, il reçoit aussi ses factures par sa propre plateforme agréée. Il a déjà trop de choses à gérer pour adopter un outil de plus.
- **Le dépanneur**, l'éditeur de PifCash, hors de tout domaine : il dépanne les comptes (blocage, sessions, réinitialisation) sans accès aux clients, commandes ni factures. Les bugs se diagnostiquent par le suivi d'erreurs, pas par les données.
- Premier utilisateur réel : un ami vigneron, qui l'utilise gratuitement. L'ouverture à d'autres domaines se décidera plus tard.

### Hypothesis to verify
**Des relances d'impayés envoyées automatiquement par e-mail suffisent à faire payer les restaurants plus vite, sans relance manuelle du vigneron.**

Signal : sur 3 mois d'usage réel, le délai moyen de paiement (de l'émission de la facture à son paiement) baisse par rapport au point de départ mesuré sur 10 à 20 factures, et le vigneron ne fait plus aucune relance à la main : l'hypothèse est validée ; sinon, elle est réfutée. L'objectif reste un délai de paiement de moins de 45 jours : un délai qui baisse sans passer sous 45 jours valide l'hypothèse sans atteindre l'objectif.

Non vérifiée avant de construire. Le point de départ (délai moyen actuel) sera mesuré avant la mise en production.

## Starting point
- Situation: new project
- Product type: web application (responsive, utilisable depuis le navigateur d'un téléphone ; pas d'application native)

## Reference
None

## Perimeter
### In scope (core loop)
Le lot initial n'en livre qu'une partie : voir docs/lots.md.

| Feature | Complexity (1-5) | Why this score |
|---|---|---|
| Inscription du vigneron, création de son domaine, connexion | 4 | Authentification et création de l'espace du domaine |
| Vérification de l'adresse e-mail à l'inscription : lien reçu par e-mail, connexion refusée tant que l'adresse n'est pas vérifiée, compte non vérifié supprimé après 7 jours ; une inscription avec une adresse déjà prise ne révèle pas l'existence du compte et prévient son titulaire par e-mail | 4 | Jeton à usage unique et à durée limitée, sans énumération de comptes. Ajoutée avant la mise en production (décision du 2026-12-10) : sans elle, n'importe qui crée un compte avec l'adresse d'un autre |
| Mot de passe oublié : réinitialisation par un lien reçu par e-mail | 4 | Jeton à usage unique et à durée limitée (sécurité), réutilise l'envoi d'e-mails. Ajouté avant la mise en production : sans lui, un utilisateur qui oublie son mot de passe est bloqué |
| Dépannage des comptes : un rôle global « dépanneur », hors domaines, protégé par une double authentification, retrouve un compte, le bloque ou le débloque, coupe ses sessions et lui renvoie un lien de réinitialisation, sans jamais lire clients, commandes ni factures dans l'application (au niveau du serveur, la règle est organisationnelle : voir « Accès aux données » dans docs/choix.md) ; usurpation d'identité impossible | 4 | Rôle avec des privilèges sur tous les comptes : une erreur ouvre les données de tous les domaines ou la prise de contrôle d'un compte. Ajouté avant la mise en production : sans lui, dépanner un utilisateur passerait par la base de production, donc par ses données |
| Catalogue : vins, prix, stock | 2 | Formulaire, persistance, liste |
| Clients restaurants : coordonnées, e-mail de facturation, fréquence de rappel de commande ; un client est rattaché à un agent ou est un client direct du domaine | 2 | Formulaire, persistance, liste |
| Commandes : saisie par le vigneron ou un agent pour un client, auteur conservé, appartenance à l'agent rattaché au client, décompte du stock | 3 | Plusieurs états, règles de stock |
| Facture PDF générée depuis la commande (mentions légales obligatoires, numérotation continue) et envoyée par e-mail au restaurant ; un rebond signalé par le service d'e-mail passe l'envoi en « non délivré », visible du vigneron sur la facture | 4 | Génération de fichier et intégration e-mail. Garde sa place : la facture envoyée est le point de départ de l'hypothèse |
| Suivi du paiement : échéance, marquer payée, annuler un marquage payé fait par erreur, statut en retard | 3 | États et règle d'échéance |
| Relances automatiques des factures impayées après l'échéance ; suspendues après un rebond, jusqu'à la modification de l'e-mail de facturation du client | 4 | Tâche planifiée et e-mail. Garde sa place : c'est l'hypothèse elle-même |
| Rappels de commande automatiques au restaurant, selon une fréquence réglable par client (par exemple chaque semaine ou toutes les deux semaines), avec un lien de désabonnement : le restaurateur arrête les rappels sans compte, et lui seul peut les réactiver ; suspendus après un rebond, jusqu'à la modification de l'e-mail de facturation du client | 4 | Tâche planifiée et e-mail, plus une page publique protégée par un jeton (désabonnement, décision du 2026-12-10). Garde sa place : brique « tâches asynchrones » du brief, sur le même mécanisme que les relances |
| Export des factures par le vigneron ou le comptable | 2 | Export simple |
| Invitations par e-mail : le vigneron invite un agent ou un comptable ; l'invité crée son compte (ou utilise un compte existant) depuis le lien reçu, puis se connecte | 4 | Intégration e-mail, jeton d'invitation à usage unique et à durée limitée (sécurité), rattachement d'un compte existant à un nouveau domaine |
| Gestion des membres : le vigneron voit les membres de son domaine, retire l'accès d'un agent ou d'un comptable, et révoque une invitation en attente | 3 | Liste et suppression d'une appartenance ; inverse minimal de l'invitation, nécessaire à la sécurité d'un espace partagé |
| Suppression de son compte (droit à l'effacement) : agent, comptable, ou vigneron dont le domaine est fermé ; un compte sans domaine n'accède qu'à ses paramètres ; les factures restent conservées 10 ans, l'e-mail de l'agent reste figé sur ses factures et commissions | 4 | RGPD et sécurité : effacer les données personnelles sans toucher aux factures à conserver. Ajoutée le 2026-12-10 |
| Fermeture du domaine par le vigneron : export proposé avant, accès coupé pour tous les membres, données du domaine supprimées sauf les factures, conservées 10 ans hors de l'application | 4 | Suppression massive et irréversible, RGPD et obligation comptable. Ajoutée le 2026-12-10 : sans elle, le vigneron ne peut pas supprimer son compte |
| Rôles par domaine : vigneron (administre tout, invite, rattache un client à un agent, le détache ou le réaffecte), agent (consulte le catalogue ; ne voit et ne modifie que ses clients ; saisit leurs commandes et en émet les factures ; voit les commandes et factures de ses clients, quel que soit l'auteur de la saisie ; ne modifie ni stock ni prix), comptable (consulte clients, commandes et factures du domaine sans les modifier, exporte les factures, marque une facture payée ou annule ce marquage, sans accès au catalogue). Toute vérification porte sur le domaine de l'objet, qui doit être le domaine actif | 4 | Trois jeux de droits appliqués côté serveur sur chaque action, plus le rattachement client ↔ agent. Une erreur ici est une faille d'autorisation |
| Agent multi-domaines : un seul compte rattaché à plusieurs domaines, l'agent choisit le domaine sur lequel il travaille, données de chaque domaine séparées | 4 | Isolation multi-tenant qui tient même pour un utilisateur légitime de plusieurs domaines, domaine actif vérifié sur chaque requête. Pas un 5 : ni temps réel ni système externe |
| Commissions : le vigneron fixe un taux unique par agent pour son domaine, obligatoire dès l'invitation de l'agent et modifiable ensuite ; l'outil calcule ce qui revient à chaque agent sur les factures de ses clients (l'agent rattaché au client à l'émission, figé sur la facture), due seulement une fois la facture payée. L'agent voit ses commissions, le vigneron celles de tous | 3 | Règle de calcul et changement d'état lié au paiement, sans intégration externe (l'outil ne verse rien) |
| Facturation électronique, hors lot initial : chaque domaine se raccorde, avec son propre compte, à une plateforme agréée (PA) existante ; PifCash lui transmet les factures émises après le raccordement au format structuré et suit leur cycle de vie (statuts reçus, « encaissée » au marquage payé, plus de relance d'une facture refusée). Une fois « encaissée » transmis, l'annulation du marquage payé se fait sur la PA, plus dans PifCash. Une PA derrière un adaptateur ; une seule branchée en V1, choisie en research, d'autres pourront s'ajouter ensuite | 5 | Système externe, format réglementé, accès au compte PA du vigneron stocké chiffré. Garde sa place : obligation d'émission des PME au 1er septembre 2027 (décision humaine du 2026-12-06). Découpée en trois stories notées 4 |

Notes de complexité : grille de docs/chiffrage.md, seule référence.

### Out of scope
- Versement d'argent aux agents : l'outil calcule seulement ce qui leur est dû.
- Taux de commission variable selon le vin ou le client.
- Paiement en ligne : le restaurateur ne paie pas à la commande.
- Paiements partiels et acomptes : une facture est payée ou non payée.
- Avoirs, annulation ou correction d'une facture émise.
- Être soi-même plateforme agréée, ou brancher plus d'une PA en V1.
- Espace ou compte pour le restaurateur.
- Gestion de la livraison et du transport.
- Gestion de la production et de la cave (vendanges, assemblages, mise en bouteille).
- Comptabilité complète : déclarations de TVA, bilan, lien avec un logiciel comptable. On s'arrête à l'export des factures.
- Prospection : l'outil suit les clients déjà acquis, il ne cherche pas de nouveaux restaurants.
- Modèles d'e-mail éditables : les textes sont fixes, seules les fréquences et les échéances se règlent.
- Import de données existantes (clients, vins, anciennes factures).
- Changement de l'e-mail d'un compte par le dépanneur : il reviendrait à prendre le contrôle du compte.
- Fiche client en lecture avec l'historique des rappels et des commandes : candidate à une future intent, hors V1.
- Récupération d'un compte supprimé, réouverture d'un domaine fermé, création d'un nouveau domaine avec le même compte.
- Accès dans l'application aux factures d'un domaine fermé : le vigneron les récupère par l'export proposé avant la fermeture.
- Application mobile native.
- Envoi par SMS ou messagerie : e-mail uniquement.
- Plusieurs langues ou devises : français et euro uniquement.

### Differentiation
À la différence d'un logiciel de facturation générique, les relances d'impayés et les rappels de commande partent tout seuls dès que le client est enregistré. Le restaurateur n'a rien à installer et aucun compte à créer : tout passe par e-mail.

## Constraints
- **Temps** : pas de date imposée, projet pédagogique. Mise en production dès que la boucle cœur est prête, pour que l'ami vigneron l'utilise réellement.
- **Budget** : quelques euros par mois au plus, avec un service d'e-mail transactionnel gratuit ou peu cher.
- **Réglementaire, factures** : chaque facture porte les mentions légales obligatoires en France et suit une numérotation continue.
- **Réglementaire, facturation électronique** : la réforme française impose aux PME et micro-entreprises d'émettre leurs factures B2B en format électronique, via une plateforme agréée, à partir du 1er septembre 2027. À partir de là, la facture PDF par e-mail ne sera plus conforme pour un restaurant français : elle devient une copie pour information. Dans le périmètre depuis la décision du 2026-12-06, hors lot initial, à livrer avant l'échéance.
- **RGPD** : l'outil stocke des e-mails et des coordonnées de restaurants. Hébergement dans l'UE (exception assumée : les données du compte Resend, voir docs/choix.md) et minimisation des données. Droit à l'effacement : un utilisateur supprime son compte, un vigneron ferme son domaine ; les factures restent conservées 10 ans (obligation comptable), les sauvegardes 30 jours.
- **Délivrabilité** : les e-mails partent d'un domaine configuré avec SPF, DKIM et DMARC. Sans ça, ils finissent en spam et l'hypothèse ne peut pas être testée.
- **Dépendances** : un service d'envoi d'e-mails transactionnels, un nom de domaine d'envoi, et un compte du domaine chez la plateforme agréée retenue en V1 (compte et abonnement à la charge du vigneron).
- Le choix du stack et de l'hébergeur revient à `/ztp-architect`.

## Success criteria
1. Les fonctionnalités du lot initial (voir docs/lots.md) sont déployées en production et l'ami vigneron s'en sert ; la facturation électronique l'est avant le 1er septembre 2027.
2. Point de départ : avant la mise en production, le délai moyen de paiement est mesuré sur ses 10 à 20 dernières factures.
3. Sur 3 mois d'usage réel :
   - 100 % de ses factures aux restaurants passent par PifCash ;
   - le délai moyen de paiement (émission → paiement) est inférieur à 45 jours ;
   - zéro relance manuelle, déclarée par le vigneron ;
   - chaque facture passée en retard a reçu au moins une relance automatique, ce qui se vérifie dans l'historique des envois.

Si le délai ne baisse pas par rapport au point de départ alors que les relances partent bien, l'hypothèse est réfutée. L'objectif reste un délai de paiement de moins de 45 jours : un délai qui baisse sans passer sous 45 jours valide l'hypothèse sans atteindre l'objectif.
