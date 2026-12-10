## Architecture

### Choix

Monolithe full-stack Next.js. Le code mélange features et couches :

- un dossier par feature (clients, factures, relances, équipe, e-facture), avec ses couches à l'intérieur ;
- un socle partagé : accès domaine + rôle, base, e-mail.

### Raison

- Les règles métier (stock, facture, numérotation continue) doivent passer dans une seule transaction.
- Les stories sont verticales (écran, action, base) : un seul code et un seul diff par story.

### Relances

Un script lancé chaque jour par cron sur le VPS, avec un heartbeat BetterStack pour être alerté s'il ne tourne pas.

### Options écartées

- **Front + API séparés** : chaque story toucherait les deux applis ; deux déploiements ; plus de surface de sécurité (CORS, cookies, deux origines).
- **Microservices** : transactions distribuées entre services, démesuré pour un vigneron.

## Base de données

### Choix

PostgreSQL.

### Raison

Déjà maîtrisé, standard des SaaS à plusieurs organisations. Pas de RLS en V1, possible plus tard comme filet.

### Hébergement

PostgreSQL auto-hébergé sur un VPS OVH situé dans un datacenter en UE, sur la même machine que l'application Next.js. Aucun port de la base n'est exposé sur Internet : seule l'application, en local, s'y connecte.

Le VPS n'est pas encore choisi : celui déjà en service ou un nouveau, selon les ressources disponibles. Ces critères s'appliquent dans les deux cas.

### Sauvegardes

`pg_dump` au format custom, chiffré sur le VPS avec age (clé publique) avant l'envoi par rclone vers un compte Backblaze dédié à PifCash, en région EU Central (Amsterdam). La clé privée n'est pas sur le VPS : elle est dans le gestionnaire de mots de passe. Backblaze ne reçoit donc que des sauvegardes illisibles. Restauration testée.

Les sauvegardes sont conservées 30 jours, puis supprimées : une donnée effacée de la base (compte supprimé, domaine fermé) disparaît des sauvegardes au plus tard 30 jours après.

### Accès aux données

L'accès administrateur au VPS donne techniquement accès à la base, donc aux données de tous les domaines. La règle « le dépanneur ne voit pas les clients, commandes ni factures » est appliquée par l'application, mais elle reste organisationnelle au niveau du serveur.

### Sous-traitants qui reçoivent des données

PifCash a ses propres comptes chez ses sous-traitants. Chacun héberge ses données dans l'UE, sauf Resend, une exception assumée (voir « E-mails »).

- **Backblaze** : les sauvegardes, chiffrées avant l'envoi. Compte dédié à PifCash, région EU Central (Amsterdam).
- **Resend** : les e-mails et les factures PDF en pièce jointe. Envoi depuis l'Irlande, données du compte aux États-Unis (exception assumée, voir « E-mails »).
- **Sentry** : les rapports d'erreur, avec `sendDefaultPii: false` et un `beforeSend` qui nettoie les événements. Organisation dédiée à PifCash, emplacement de données EU (Francfort), choisi à la création et non modifiable ensuite.
- **Plateforme agréée**, plus tard : les factures au format structuré. Pas encore choisie ; critère de choix : données hébergées dans l'UE.

### Avant la mise en production

- Choisir le VPS (celui déjà en service ou un nouveau), selon les critères d'« Hébergement ».
- Créer le compte Backblaze de PifCash (EU Central), avec une rétention des sauvegardes de 30 jours.
- Créer l'organisation Sentry de PifCash (emplacement de données EU).
- Acheter le domaine de PifCash.
- Créer le compte Resend de PifCash et configurer l'envoi (voir « Avant la mise en production » de la partie « E-mails »).

### Options écartées

- **Turso/SQLite** : Turso est un service hébergé, alors que tout doit tenir sur le VPS ; la chaîne de sauvegarde (pg_dump, age, Backblaze) et l'expérience acquise sont sur Postgres ; Postgres offre aussi des types plus riches (numeric, enums, dates).
- **Service géré (Neon, Supabase)** : coût en plus, un sous-traitant de plus qui détient la base vive, joignable depuis Internet par défaut, alors que l'auto-hébergement est déjà maîtrisé.

## ORM

### Choix

Drizzle.

### Raison

- Schéma écrit en TypeScript, au plus près du SQL : ce qui est écrit est ce qui s'exécute.
- Better Auth fournit un adaptateur Drizzle. Son CLI (`generate`) produit les tables d'auth sous forme de schéma Drizzle : elles passent ensuite par les migrations drizzle-kit, comme le reste.

### Option écartée

- **Prisma** : Drizzle est entièrement en TypeScript et proche du SQL, ce que Prisma n'est pas, et je le connais mieux.

## Migrations

### Local

`drizzle-kit generate` crée la migration SQL à partir du schéma TypeScript, puis `drizzle-kit migrate` l'applique sur la base locale. Une migration SQL écrite à la main (données, DDL que drizzle-kit ne génère pas) part d'un fichier vide créé par `drizzle-kit generate --custom --name=<slug>`.

### Production

Déclenché par le déploiement, un conteneur de migration lance sur le VPS un script qui appelle `migrate()` de drizzle-orm, avant le démarrage de l'application. drizzle-kit n'est pas installé en production.

### Règles

- Une migration appliquée ne se modifie jamais : toute correction est une nouvelle migration.
- Jamais `drizzle-kit push` : il modifie la base sans laisser de migration, donc sans historique ni relecture.
- Jamais `auth migrate` (CLI Better Auth) : il ne fonctionne qu'avec l'adaptateur Kysely. Les tables d'auth passent par `auth generate`, puis `drizzle-kit generate`.
- Jamais d'écriture à la main dans le suivi de drizzle-kit (journal, snapshots, table `drizzle.__drizzle_migrations`).

La rule `.claude/rules/migrations.md` sera écrite au step 6 de `/ztp-architect` (Anchor : la première migration) et indexée dans `AGENTS.local.md`.

### À trancher au moment de /ztp-architect

- La version de drizzle-kit : 0.x (`drizzle/meta/` avec `_journal.json`) ou v1 (un dossier par migration avec `migration.sql` et `snapshot.json`).
- Le style de nommage des tables générées par Better Auth, aligné sur celui du reste du schéma.

## Authentification

### Choix

Better Auth, avec trois plugins :

- **organization** : une organisation = un domaine. Il gère déjà les membres, les invitations par e-mail et l'appartenance d'un agent à plusieurs domaines. Les rôles vigneron, agent et comptable y sont déclarés comme rôles sur mesure (access control), à la place des rôles par défaut.
- **admin** : le rôle global du dépanneur, déclaré comme rôle sur mesure `depanneur` (voir « Droits par rôle »).
- **twoFactor** : double authentification, obligatoire pour le dépanneur.

### Options écartées

- **Auth.js** : désormais maintenu par l'équipe Better Auth, qui oriente les nouveaux projets vers Better Auth.
- **Auth maison** : beaucoup de code et de risques de sécurité pour un besoin déjà couvert.

## Autorisation

### Où vit le contrôle

Dans le code, côté serveur, dans la couche service. Le navigateur ne lit jamais la base, tout passe par le serveur Next.js. Pas de RLS en V1, possible plus tard comme filet.

### Locataire

Une seule base, plusieurs domaines. Un utilisateur peut être membre de plusieurs domaines (agent multicartes), avec un rôle par domaine.

### Vérifications

Toujours sur un objet précis, jamais sur un type seul :

1. l'objet (client, commande, facture) appartient au domaine actif de la session, et l'utilisateur est membre de ce domaine ; on lit toujours le domaine de l'objet, on ne se fie jamais au seul domaine actif ;
2. le rôle de l'utilisateur dans ce domaine autorise l'action ;
3. pour un agent, l'objet lui est rattaché.

Le rattachement d'un client à un agent est une colonne métier du client, pas une donnée du plugin organization. Un client sans agent rattaché est un client direct du domaine : seuls le vigneron et le comptable le voient.

### Droits par rôle

- **Vigneron** : crée son domaine ; invite des agents (avec leur taux de commission, obligatoire) et des comptables ; voit les membres, retire l'accès d'un agent ou d'un comptable, révoque une invitation en attente ; gère les vins (stock, prix) ; crée et modifie clients, commandes et factures ; rattache un client à un agent, le détache ou le réaffecte ; marque une facture payée ou annule ce marquage ; exporte ; fixe et modifie le taux de commission de chaque agent et voit les commissions de tous ; voit tout son domaine.
- **Agent** : dans les domaines dont il est membre, voit uniquement ses clients et les commandes et factures de ses clients, quel que soit l'auteur de la saisie ; voit les vins, sans modifier ni stock ni prix ; crée des clients (rattachés à lui) et modifie les siens ; saisit les commandes de ses clients et en émet les factures ; voit ses commissions ; n'invite personne.
- **Comptable** : voit les clients, commandes et factures du domaine, sans les modifier ; marque une facture payée ou annule ce marquage ; exporte. Pas d'accès au catalogue des vins : l'export lit les lignes de facture.
- **Dépanneur** : gère les comptes et les accès sans jamais lire clients, commandes ni factures dans l'application (RGPD ; au niveau du serveur, voir « Accès aux données »). Rôle global hors domaines, déclaré comme rôle sur mesure `depanneur` dans l'access control du plugin admin, limité à lister et voir les comptes (`list`, `get`), les bloquer et les débloquer (`ban` ; la permission exigée par `unbanUser` n'est pas confirmée par la doc, à vérifier à l'implémentation), lister et révoquer leurs sessions. Le renvoi d'un lien de réinitialisation passe par le parcours « mot de passe oublié » : le lien part à l'e-mail de l'utilisateur et le dépanneur ne le voit jamais, c'est pourquoi il est autorisé alors que `set-password` est interdit. Ni `impersonate`, ni `set-email`, ni `set-password`, ni `set-role`, ni `delete`. Double authentification obligatoire. Diagnostic par Sentry, sans accès aux données.

## E-mails

### Choix

Resend, avec la région d'envoi Irlande (`eu-west-1`). Les modèles sont écrits avec React Email. Un seul module e-mail, dans le socle partagé de la couche service : aucune feature n'appelle Resend directement.

### E-mails envoyés

Tous sont transactionnels, aucun n'est marketing. Les textes sont fixes (PRD : pas de modèle éditable).

- Facture PDF en pièce jointe (s07).
- Mot de passe oublié (s08), aussi déclenché par le dépanneur (s22).
- Relance de facture impayée (s11).
- Rappel de commande (s12) : transactionnel, mais avec un lien de désabonnement pour le restaurateur. Le désabonnement arrête seulement les rappels ; lui seul peut les réactiver.
- Invitation d'un agent ou d'un comptable (s13).
- Vérification de l'adresse à l'inscription (s23).
- Confirmation de suppression de compte (s24).

### Raison

- Simple à démarrer, avec un SDK Node et React Email.
- Le choix reste réversible : changer de service ne touche que le module e-mail.

### Réponses

Le `reply-to` de chaque e-mail envoyé au nom d'un domaine est l'e-mail de contact du domaine (s05) : les réponses des restaurateurs arrivent au vigneron.

### Données

La région `eu-west-1` fixe seulement le lieu d'envoi. Les données du compte Resend (métadonnées des e-mails, logs, enregistrements d'API) sont stockées aux États-Unis, quelle que soit la région ([doc Resend, « Data Residency »](https://resend.com/docs/dashboard/domains/regions)). C'est une exception assumée au critère « données dans l'UE ».

### Domaine d'envoi

`mail.<domaine-pifcash>`, un seul sous-domaine pour tous les e-mails transactionnels, avec SPF, DKIM et DMARC configurés. Le Return-Path reste celui par défaut de Resend (`send.mail.<domaine-pifcash>`). Le domaine n'est pas encore acheté.

### Rebonds

Un webhook Resend (`email.bounced`) arrive sur une route de l'application. Sa signature est vérifiée sur le corps brut de la requête (en-têtes `svix-*`) ; une requête invalide est refusée. L'envoi passe alors en « non délivré » dans l'historique des envois, et le vigneron le voit sur la facture. Les relances de cette facture sont suspendues jusqu'à la modification de l'e-mail de facturation du client (s11).

### Secrets

`RESEND_API_KEY` et `RESEND_WEBHOOK_SECRET`, uniquement dans `.env`, jamais versionnés. `.env.example` ne contient que les noms des variables.

### Local et tests

- En local : Mailpit, aucun envoi réel.
- Tests : un faux module e-mail qui enregistre les appels.
- E2E : Mailpit possible.

### Option écartée

- **Scaleway TEM** : hébergé dans l'UE, mais moins simple à démarrer.

### Avant la mise en production

1. Acheter le domaine de PifCash.
2. Créer le compte Resend de PifCash, avec la double authentification activée.
3. Ajouter le sous-domaine d'envoi en région `eu-west-1`. Le Return-Path personnalisé éventuel se fixe à la création et ne se change plus ensuite ([doc](https://resend.com/docs/dashboard/domains/custom-return-path)).
4. Publier les enregistrements DNS SPF et DKIM fournis par Resend, puis attendre que le domaine soit vérifié.
5. Publier le DMARC : d'abord `p=none` avec une adresse `rua` pour recevoir les rapports, puis passer à `quarantine`.
6. Créer une clé d'API limitée à l'envoi, si possible restreinte au sous-domaine (option à confirmer dans le dashboard Resend).
7. Déclarer le webhook (`email.bounced`, `email.complained` à envisager) vers l'URL de production, puis récupérer son secret.
8. Placer `RESEND_API_KEY` et `RESEND_WEBHOOK_SECRET` dans le `.env` de production sur le VPS, avec des droits restreints (`chmod 600`).
9. Choisir l'adresse d'expéditeur sur le sous-domaine d'envoi.
10. Faire un envoi de test vers Gmail et Outlook et vérifier les en-têtes (SPF, DKIM et DMARC à `pass`). Tester aussi un rebond avec l'adresse de test Resend.
