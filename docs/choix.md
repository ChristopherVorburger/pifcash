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
