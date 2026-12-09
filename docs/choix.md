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

Déjà maîtrisé, standard des SaaS à plusieurs organisations, et le RLS reste possible plus tard comme filet.

### Option écartée

- **Turso/SQLite** : pas de RLS, moins courant pour ce type d'app.

## Authentification

### Choix

Better Auth, avec le plugin organization (une organisation = un domaine). Il gère déjà les membres, les invitations par e-mail et l'appartenance d'un agent à plusieurs domaines.

### Options écartées

- **Auth.js** : désormais maintenu par l'équipe Better Auth, qui oriente les nouveaux projets vers Better Auth.
- **Auth maison** : beaucoup de code et de risques de sécurité pour un besoin déjà couvert.

## Autorisation

### Où vit le contrôle

Dans le code, côté serveur, dans la couche service. Le navigateur ne lit jamais la base, tout passe par le serveur Next.js. Pas de RLS.

### Locataire

Une seule base, plusieurs domaines. Un utilisateur peut être membre de plusieurs domaines (agent multicartes), avec un rôle par domaine.

### Vérifications

Toujours sur un objet précis, jamais sur un type seul :

1. l'objet (client, commande, facture) appartient au domaine actif de la session, et l'utilisateur est membre de ce domaine ; on lit toujours le domaine de l'objet, on ne se fie jamais au seul domaine actif ;
2. le rôle de l'utilisateur dans ce domaine autorise l'action ;
3. pour un agent, l'objet lui est rattaché.

Un client sans agent rattaché est un client direct du domaine : seuls le vigneron et le comptable le voient.

### Droits par rôle

- **Vigneron** : crée son domaine et invite des membres (agents, comptables) dans ce domaine ; gère les vins ; crée et modifie clients, commandes et factures ; marque une facture payée ; voit tout son domaine.
- **Agent** : voit uniquement ses clients, commandes et factures, dans les domaines dont il est membre ; voit les vins ; crée des clients (rattachés à lui) et modifie les siens ; crée commandes et factures ; n'invite personne.
- **Comptable** : voit les clients, commandes et factures du domaine ; marque une facture payée ; exporte. Pas d'accès au catalogue des vins : l'export lit les lignes de facture.
- **Dépanneur** : gère les comptes et les accès, sans jamais lire clients, commandes ni factures (RGPD). Rôle global via le plugin admin de Better Auth, hors domaines, sans usurpation d'identité. Diagnostic par Sentry, sans accès aux données.
