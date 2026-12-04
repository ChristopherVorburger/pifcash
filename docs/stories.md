# User Stories — PifCash

> One story = one shippable slice, written to be executed by an agent.
> Id format: `s<number>-<short-slug>` — reused in every pipeline file and in the branch name.

Ordre = ordre de dépendance. Stack et hébergement : décidés par `/ztp-architect`, rien ici ne les présuppose.

Invariants transverses, posés par s01 et respectés par chaque story suivante (pas de story dédiée) :
- **Isolation par domaine** : toute donnée métier appartient à un domaine ; toute lecture et écriture est filtrée par le domaine actif, vérifié côté serveur à chaque requête.
- **Autorisation refusée par défaut** : chaque action serveur déclare les rôles autorisés ; un rôle non listé est refusé (403), même si l'écran ne propose pas l'action. Jusqu'à s14/s15, seul le rôle vigneron est autorisé partout.
- **Français et euro uniquement**, montants stockés en centimes (entiers), jamais en flottant.

---

## Story s01-signup-domain — Inscription du vigneron et création de son domaine
Source: docs/prd.md

**As a** vigneron **I want** créer mon compte et mon domaine puis me connecter **so that** j'ai un espace privé pour gérer mes ventes.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Une inscription valide (e-mail, mot de passe, nom du domaine) crée le compte, crée le domaine, rattache le compte au domaine avec le rôle vigneron et ouvre une session.
- [ ] AC2 — Une inscription avec un e-mail déjà utilisé est refusée avec un message, et ne crée ni compte ni domaine.
- [ ] AC3 — Une inscription avec un mot de passe ne respectant pas la politique minimale est refusée avec un message par champ, sans rien persister.
- [ ] AC4 — La connexion avec des identifiants valides ouvre une session ; avec des identifiants invalides, elle est refusée avec un message unique qui ne révèle pas si l'e-mail existe.
- [ ] AC5 — La déconnexion invalide la session : une requête ultérieure avec l'ancienne session est rejetée.
- [ ] AC6 — Une page du domaine demandée sans session redirige vers la connexion.

### Dependencies
Aucune (première story ; s'appuie sur la fondation posée par `/ztp-architect`).

### Agentic notes
- Pose les deux invariants transverses (isolation par domaine, refus par défaut) : modèle compte ↔ domaine via une appartenance portant le rôle (vigneron | agent | comptable), car un compte aura plusieurs domaines (s16). Ne pas mettre le rôle sur le compte.
- Mot de passe : hachage avec un algorithme adapté (argon2id / bcrypt selon la doc de la lib retenue), jamais en clair ni en log. Limitation des tentatives de connexion recommandée (exposé sur Internet).
- Cookies de session `HttpOnly`, `Secure`, `SameSite`. Protection CSRF selon le framework choisi.
- Réinitialisation de mot de passe : absente du PRD, ne pas l'ajouter ici.
- RGPD : ne collecter que e-mail, mot de passe, nom du domaine.

---

## Story s02-catalog — Catalogue des vins
Source: docs/prd.md

**As a** vigneron **I want** gérer mes vins avec leur prix et leur stock **so that** les commandes partent d'un catalogue à jour.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Le vigneron ajoute un vin (nom, millésime optionnel, prix unitaire HT en euros, stock en bouteilles) ; il apparaît dans la liste du catalogue du domaine.
- [ ] AC2 — Un prix négatif ou nul, ou un stock négatif ou non entier, est refusé avec un message par champ, sans rien persister.
- [ ] AC3 — Le vigneron modifie le prix et le stock d'un vin ; la liste affiche les nouvelles valeurs.
- [ ] AC4 — Le vigneron archive un vin : il disparaît du catalogue proposé à la commande mais reste lisible dans les commandes et factures existantes.
- [ ] AC5 — Le catalogue d'un domaine n'affiche aucun vin d'un autre domaine, et une modification visant un vin d'un autre domaine est refusée.

### Dependencies
s01-signup-domain

### Agentic notes
- Pas de suppression physique : un vin référencé par une commande doit rester lisible (archivage).
- Prix en centimes. Taux de TVA : 20 % pour le vin en France métropolitaine — à confirmer en research ; le stocker par vin ou par domaine, pas en dur dans le calcul de facture.
- Préparer le futur rôle agent (s14) : il lira ce catalogue sans pouvoir modifier prix ni stock.

---

## Story s03-clients — Clients restaurants
Source: docs/prd.md

**As a** vigneron **I want** enregistrer mes restaurants clients avec leur e-mail de facturation et leur fréquence de rappel **so that** factures, relances et rappels partent vers la bonne adresse.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Le vigneron ajoute un client (raison sociale, adresse, e-mail de facturation, SIREN optionnel, fréquence de rappel de commande) ; il apparaît dans la liste des clients du domaine.
- [ ] AC2 — Un e-mail de facturation invalide ou une raison sociale vide est refusé avec un message par champ, sans rien persister.
- [ ] AC3 — La fréquence de rappel accepte uniquement : aucune, chaque semaine, toutes les deux semaines, chaque mois ; la valeur par défaut est « aucune ».
- [ ] AC4 — Le vigneron modifie les coordonnées et la fréquence d'un client ; la liste affiche les nouvelles valeurs.
- [ ] AC5 — La liste des clients d'un domaine n'affiche aucun client d'un autre domaine, et une modification visant un client d'un autre domaine est refusée.

### Dependencies
s01-signup-domain

### Agentic notes
- Liste des fréquences : hypothèse de cadrage (le PRD cite « chaque semaine ou toutes les deux semaines » en exemple). À confirmer en stories-review.
- SIREN client optionnel : la réforme de facturation peut le rendre obligatoire sur les factures B2B — vérifier en research de s06 ; le champ existe déjà ici.
- RGPD : ne stocker que les champs listés. Pas de suppression physique d'un client facturé (factures immuables) ; archivage si besoin.
- Les clients sont partagés entre le vigneron et ses agents (brief) : ils appartiennent au domaine, pas à leur auteur.

---

## Story s04-orders — Commandes et décompte du stock
Source: docs/prd.md

**As a** vigneron **I want** saisir une commande pour un client **so that** le stock se met à jour et la commande peut être facturée.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Le vigneron crée une commande pour un client du domaine avec une ou plusieurs lignes (vin non archivé, quantité entière > 0) ; elle est enregistrée au statut « enregistrée », attribuée à son auteur, et le stock de chaque vin baisse de la quantité commandée.
- [ ] AC2 — Une commande dont une ligne dépasse le stock disponible est refusée avec un message désignant le vin, et aucun stock ne change.
- [ ] AC3 — Les prix unitaires de la commande sont figés à sa création : une modification ultérieure du prix catalogue ne change pas une commande existante.
- [ ] AC4 — Le vigneron annule une commande non facturée : elle passe au statut « annulée » et le stock de chaque vin est restitué.
- [ ] AC5 — Deux commandes simultanées sur le même vin ne peuvent pas rendre le stock négatif.
- [ ] AC6 — La liste des commandes du domaine affiche client, auteur, date, total HT et statut, sans commande d'un autre domaine.

### Dependencies
s02-catalog, s03-clients

### Agentic notes
- Piège : décompte du stock en transaction avec verrou ou décrément conditionnel (AC5), pas lecture-puis-écriture.
- L'auteur (compte) est stocké sur la commande : il sert à « ses propres commandes » (s14) et aux commissions (s17).
- Statut « facturée » posé par s06 ; une commande facturée n'est plus annulable (pas d'avoir, PRD hors périmètre).
- Client et vins de la commande doivent appartenir au domaine actif : vérifier côté serveur, pas seulement dans les listes déroulantes.

---

## Story s05-domain-legal-info — Informations légales et conditions de paiement du domaine
Source: docs/prd.md

**As a** vigneron **I want** renseigner les informations légales de mon domaine et mon délai de paiement **so that** mes factures portent les mentions obligatoires et une échéance.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Le vigneron enregistre les informations légales du domaine : raison sociale, forme juridique, adresse, SIREN/SIRET, numéro de TVA intracommunautaire (ou mention d'exonération), taux des pénalités de retard ; elles sont réaffichées à l'ouverture de la page.
- [ ] AC2 — Un SIREN/SIRET au format invalide est refusé avec un message, sans rien persister.
- [ ] AC3 — Le vigneron règle le délai de paiement en jours (entier entre 0 et 60) ; une valeur hors bornes est refusée.
- [ ] AC4 — Tant qu'une information légale obligatoire manque, la page du domaine signale que l'émission de factures est bloquée.

### Dependencies
s01-signup-domain

### Agentic notes
- La liste exacte des mentions obligatoires est à vérifier en research sur une source officielle (service-public.fr / entreprendre.service-public.fr, Code de commerce L441-9) — la liste ci-dessus est un point de départ, pas une vérité.
- Plafond 60 jours : limite légale B2B générale en France (à confirmer en research). Les « échéances se règlent » (PRD) : c'est ce réglage.
- L'indemnité forfaitaire de recouvrement (40 €) est une mention fixe, pas un réglage.

---

## Story s06-issue-invoice — Émission de la facture PDF
Source: docs/prd.md

**As a** vigneron **I want** émettre la facture PDF d'une commande **so that** j'ai une facture conforme, numérotée, avec son échéance.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Le vigneron émet la facture d'une commande « enregistrée » : une facture est créée avec la date d'émission, une échéance égale à émission + délai de paiement du domaine, et la commande passe au statut « facturée ».
- [ ] AC2 — Les numéros de facture d'un domaine sont continus et sans trou (n, n+1, …), indépendants des autres domaines, y compris sous émissions simultanées.
- [ ] AC3 — Le PDF généré contient chaque mention obligatoire retenue en research (numéro, dates, identités vendeur et client, lignes, totaux HT/TVA/TTC, échéance, pénalités, indemnité de 40 €).
- [ ] AC4 — Une facture émise est immuable : son contenu et son PDF ne changent plus, même si le catalogue, le client ou les informations du domaine sont modifiés ensuite.
- [ ] AC5 — L'émission est refusée si les informations légales du domaine sont incomplètes, ou si la commande est déjà facturée ou annulée.
- [ ] AC6 — Le PDF d'une facture se télécharge depuis la page de la facture, uniquement par un membre autorisé du domaine.

### Dependencies
s04-orders, s05-domain-legal-info

### Agentic notes
- Risque principal : la numérotation (AC2). Compteur par domaine incrémenté dans la même transaction que la création de la facture ; jamais un `MAX()+1` hors verrou, jamais une séquence globale.
- Immuabilité (AC4) : copier les données vendeur/client/lignes dans la facture à l'émission (ou stocker le PDF généré), ne pas les relire au rendu.
- Réforme de facturation : la facture électronique structurée est hors V1, mais vérifier en research si de nouvelles mentions obligatoires (SIREN client, adresse de livraison, nature des opérations) s'appliquent déjà aux factures émises aujourd'hui (date du jour : 2026-12).
- Stockage du PDF : fichiers hors du dossier public, servis après contrôle d'autorisation.

---

## Story s07-send-invoice-email — Envoi de la facture par e-mail au restaurant
Source: docs/prd.md

**As a** vigneron **I want** que la facture parte par e-mail au restaurant **so that** il la reçoit sans compte et la date d'envoi est tracée.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — À l'émission d'une facture, un e-mail au texte fixe part à l'e-mail de facturation du client avec le PDF en pièce jointe.
- [ ] AC2 — Chaque envoi est inscrit dans l'historique des envois de la facture (type « facture », destinataire, date, statut accepté/échec).
- [ ] AC3 — Un échec du service d'e-mail n'annule pas l'émission : la facture reste émise, l'envoi est marqué en échec et le vigneron peut le relancer depuis la page de la facture.
- [ ] AC4 — L'historique des envois est visible sur la page de la facture.

### Dependencies
s06-issue-invoice

### Agentic notes
- Risque (4) : première intégration externe. Service d'e-mail transactionnel choisi par `/ztp-architect` (budget de quelques euros/mois, UE de préférence). Clé d'API uniquement en variable d'environnement, jamais versionnée.
- Délivrabilité : domaine d'envoi avec SPF, DKIM, DMARC — prérequis de déploiement (docs/deployment.md), pas du code. En test, adaptateur d'e-mail factice ; aucun envoi réel.
- L'historique des envois est la source du critère de succès « chaque facture en retard a reçu au moins une relance » : il sera réutilisé par s10 et s11, le concevoir générique (type d'envoi, cible).
- Envoi hors de la transaction d'émission (AC3) ; pas d'en-tête injectable depuis les données client.

---

## Story s08-payment-tracking — Suivi du paiement des factures
Source: docs/prd.md

**As a** vigneron **I want** voir l'échéance de chaque facture, la marquer payée et repérer celles en retard **so that** je sais qui me doit de l'argent.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — La liste des factures affiche numéro, client, montant TTC, date d'émission, échéance et statut (à payer, en retard, payée).
- [ ] AC2 — Une facture non payée dont l'échéance est dépassée (date du jour > échéance) a le statut « en retard » ; le jour de l'échéance elle est encore « à payer ».
- [ ] AC3 — Le vigneron marque une facture payée avec une date de paiement (non antérieure à l'émission, non future) ; elle passe au statut « payée ».
- [ ] AC4 — Une facture payée ne peut plus repasser à « à payer » ni changer de date de paiement.
- [ ] AC5 — La liste se filtre par statut.

### Dependencies
s06-issue-invoice

### Agentic notes
- « En retard » se calcule à partir de l'échéance et de la date du jour (fuseau Europe/Paris), pas un état stocké qui pourrait dériver. Tester avec une horloge injectée.
- Pas de paiement partiel (PRD hors périmètre) : payée ou non payée.
- La date de paiement alimente la mesure de l'hypothèse (délai émission → paiement) et les commissions (s17).
- Retour à « non payée » (AC4) : décision de cadrage pour garder la mesure fiable ; à confirmer en stories-review.

---

## Story s09-invoice-export — Export des factures
Source: docs/prd.md

**As a** vigneron **I want** exporter mes factures d'une période **so that** je les transmets à ma comptabilité.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Le vigneron choisit une période (dates de début et de fin) et obtient une archive contenant un CSV des factures émises sur la période et leurs PDF.
- [ ] AC2 — Le CSV contient une ligne par facture : numéro, date d'émission, client, total HT, TVA, TTC, échéance, statut, date de paiement.
- [ ] AC3 — Une facture émise hors période ou appartenant à un autre domaine n'apparaît pas dans l'export.
- [ ] AC4 — Une période sans facture produit un export vide avec en-têtes, sans erreur.

### Dependencies
s08-payment-tracking

### Agentic notes
- CSV lisible par un tableur français : séparateur `;`, encodage UTF-8 avec BOM, montants en euros avec virgule décimale — à valider en research.
- Échapper les cellules commençant par `=`, `+`, `-`, `@` (injection de formules CSV : la raison sociale vient d'une saisie).
- Le comptable (s15) utilisera cet export à l'identique.

---

## Story s10-overdue-reminders — Relances automatiques des factures impayées
Source: docs/prd.md

**As a** vigneron **I want** que les factures en retard soient relancées automatiquement par e-mail **so that** je n'ai plus à relancer moi-même.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Une tâche planifiée quotidienne envoie une relance au texte fixe (numéro, montant, échéance, PDF joint) à l'e-mail de facturation de chaque facture passée « en retard » et non encore relancée.
- [ ] AC2 — Une facture en retard est relancée à nouveau tous les N jours après sa dernière relance, N étant réglable par le vigneron pour son domaine (7 par défaut).
- [ ] AC3 — Une facture payée ne reçoit plus aucune relance.
- [ ] AC4 — Deux exécutions de la tâche le même jour n'envoient pas deux fois la même relance.
- [ ] AC5 — Chaque relance est inscrite dans l'historique des envois de la facture (type « relance »).
- [ ] AC6 — Un échec d'envoi pour une facture n'empêche pas les relances des autres factures et est inscrit en échec dans l'historique.

### Dependencies
s07-send-invoice-email, s08-payment-tracking

### Agentic notes
- Risque (4) : c'est l'hypothèse du produit. Mécanisme de tâche planifiée choisi par `/ztp-architect` (cron, worker, file) ; le concevoir réutilisable par s11.
- Idempotence (AC4) : décider à partir de l'historique des envois, pas d'un drapeau en mémoire. Horloge injectable pour les tests.
- La tâche parcourt tous les domaines mais chaque relance reste dans son domaine (pas de mélange d'expéditeur/données).
- Texte fixe, pas de modèle éditable (PRD hors périmètre).

---

## Story s11-order-reminders — Rappels de commande automatiques
Source: docs/prd.md

**As a** vigneron **I want** que chaque restaurant reçoive un rappel de commande selon sa fréquence **so that** il recommande sans que j'aie à le solliciter.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Un client dont la fréquence n'est pas « aucune » reçoit un e-mail de rappel au texte fixe (nom du domaine, contact du domaine) dès que la période de sa fréquence est écoulée depuis son dernier rappel ou sa dernière commande, la plus récente des deux.
- [ ] AC2 — Un client à la fréquence « aucune » ne reçoit aucun rappel.
- [ ] AC3 — Deux exécutions de la tâche le même jour n'envoient pas deux fois le même rappel.
- [ ] AC4 — Chaque rappel est inscrit dans l'historique des envois du client (type « rappel de commande »), visible sur sa fiche.
- [ ] AC5 — Un changement de fréquence s'applique à partir du prochain passage de la tâche.

### Dependencies
s03-clients, s10-overdue-reminders

### Agentic notes
- Risque (4) : réutiliser le mécanisme de tâche planifiée et l'historique des envois de s10, pas un second système.
- Règle « dernière commande ou dernier rappel » (AC1) : hypothèse de cadrage pour ne pas solliciter un restaurant qui vient de commander ; à confirmer en stories-review.
- Pas de lien de désinscription demandé par le PRD ; à vérifier en research (e-mail B2B à un client existant) et remonter si nécessaire.

---

## Story s12-invite-member — Invitation d'un agent ou d'un comptable
Source: docs/prd.md

**As a** vigneron **I want** inviter un agent ou un comptable par e-mail **so that** il crée son compte et rejoint mon domaine.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Le vigneron invite une adresse e-mail avec le rôle agent ou comptable : un e-mail contenant un lien d'invitation part à cette adresse et l'invitation apparaît « en attente » dans la liste des membres.
- [ ] AC2 — Depuis le lien, une personne sans compte crée son compte (e-mail imposé par l'invitation, mot de passe) ; elle est rattachée au domaine avec le rôle prévu et sa session s'ouvre.
- [ ] AC3 — Un lien déjà utilisé est refusé.
- [ ] AC4 — Un lien expiré (au-delà de la durée de validité fixée en plan, 7 jours au plus) est refusé.
- [ ] AC5 — Un lien au jeton altéré ou inconnu est refusé, avec le même message que AC3/AC4.
- [ ] AC6 — Le vigneron révoque une invitation en attente : son lien est ensuite refusé.
- [ ] AC7 — Seul un vigneron du domaine peut inviter ou révoquer ; la demande d'un autre rôle est refusée côté serveur.

### Dependencies
s01-signup-domain, s07-send-invoice-email

### Agentic notes
- Risque (4) : sécurité. Jeton aléatoire cryptographique, stocké haché, à usage unique, durée limitée ; comparaison en temps constant. Ne jamais logger le jeton.
- Le membre rejoint avec son rôle, mais tant que s14/s15 ne sont pas livrées, le refus par défaut lui interdit toute action métier : c'est attendu, pas un bug.
- Invitation d'une adresse ayant déjà un compte : traitée par s16, pas ici (ici, refuser proprement ou renvoyer vers la connexion, selon le plan).
- Réutilise l'adaptateur d'e-mail de s07.

---

## Story s13-members-list — Membres du domaine
Source: docs/prd.md

**As a** vigneron **I want** voir les membres de mon domaine et retirer l'accès de l'un d'eux **so that** je contrôle qui travaille sur mon domaine.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Le vigneron voit la liste des membres du domaine (e-mail, rôle) et des invitations en attente.
- [ ] AC2 — Le vigneron retire un agent ou un comptable : ses requêtes suivantes sur ce domaine sont refusées, ses commandes passées restent attribuées à son nom.
- [ ] AC3 — Le vigneron ne peut pas se retirer lui-même s'il est le seul vigneron du domaine.

### Dependencies
s12-invite-member

### Agentic notes
- Le retrait supprime l'appartenance, pas le compte (l'agent peut avoir d'autres domaines, s16).
- Le PRD dit « il invite les autres personnes » sans parler de retrait ; ce retrait est l'inverse minimal nécessaire à la sécurité d'un espace partagé — à confirmer en stories-review.

---

## Story s14-agent-role — Droits de l'agent commercial
Source: docs/prd.md

**As a** agent commercial **I want** consulter le catalogue, ajouter des clients et des commandes et voir mes commandes **so that** je vends pour le domaine sans toucher à ce qui ne me revient pas.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Un agent consulte le catalogue du domaine (vins, prix, stock) mais toute modification de prix, de stock ou de vin est refusée côté serveur.
- [ ] AC2 — Un agent voit la liste des clients du domaine et en ajoute ; la modification d'un client lui est refusée.
- [ ] AC3 — Un agent crée une commande pour un client du domaine ; elle lui est attribuée et le stock est décompté comme pour le vigneron.
- [ ] AC4 — Un agent ne voit que ses propres commandes ; l'accès direct à la commande d'un autre auteur est refusé.
- [ ] AC5 — Un agent ne peut ni émettre, ni consulter, ni exporter de facture, ni marquer une facture payée, ni gérer les membres ou les informations du domaine.

### Dependencies
s04-orders, s12-invite-member

### Agentic notes
- Risque (4) : faille d'autorisation. Les droits se testent sur les actions serveur (requête directe), pas sur la présence d'un bouton. Un test par interdiction n'est pas requis : un test par critère, chacun sur une action représentative, plus la revue du tableau des droits.
- Écrire la matrice rôle × action une seule fois (un endroit), consultée par chaque action.
- Clients partagés entre vigneron et agents (brief) ; l'interdiction de modifier un client (AC2) est une hypothèse de cadrage, à confirmer en stories-review.
- Annulation d'une commande par l'agent : non prévue (refusée par défaut).

---

## Story s15-accountant-role — Droits du comptable
Source: docs/prd.md

**As a** comptable **I want** consulter et exporter les factures du domaine **so that** je tiens la comptabilité sans toucher aux ventes.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Un comptable consulte la liste des factures du domaine et télécharge leurs PDF.
- [ ] AC2 — Un comptable exporte les factures d'une période, avec le même contenu que l'export du vigneron.
- [ ] AC3 — Un comptable n'a aucun accès aux commandes ni aux clients : lecture comme écriture sont refusées côté serveur.
- [ ] AC4 — Un comptable ne peut ni émettre une facture, ni la marquer payée, ni modifier le catalogue, les membres ou les informations du domaine.

### Dependencies
s09-invoice-export, s12-invite-member, s14-agent-role

### Agentic notes
- Étend la matrice rôle × action posée par s14 ; aucun nouveau mécanisme.
- La liste des factures affiche le nom du client (donnée de facture figée), ce qui n'est pas un accès à la fiche client (AC3).
- Marquer payée : réservé au vigneron selon le PRD (« consulte et exporte ») — à confirmer en stories-review.

---

## Story s16-multi-domain — Compte rattaché à plusieurs domaines
Source: docs/prd.md

**As a** agent multicartes **I want** rejoindre plusieurs domaines avec un seul compte et choisir celui sur lequel je travaille **so that** je n'ai qu'un identifiant et les données de chaque domaine restent séparées.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Une personne déjà inscrite qui ouvre un lien d'invitation valide se connecte avec son compte existant et est rattachée au nouveau domaine avec le rôle prévu, sans créer de second compte.
- [ ] AC2 — Un compte rattaché à plusieurs domaines choisit son domaine actif à la connexion et peut en changer ensuite.
- [ ] AC3 — Toutes les données affichées (catalogue, clients, commandes, factures, commissions) sont celles du domaine actif uniquement.
- [ ] AC4 — Une requête qui désigne un objet d'un autre domaine que le domaine actif est refusée, même si le compte est membre de cet autre domaine.
- [ ] AC5 — Le choix d'un domaine dont le compte n'est pas membre (ou plus membre) est refusé.
- [ ] AC6 — Les droits appliqués sont ceux du rôle dans le domaine actif (ex. vigneron sur A, agent sur B).

### Dependencies
s12-invite-member, s14-agent-role

### Agentic notes
- Risque (4) : isolation multi-tenant pour un utilisateur légitime de plusieurs domaines. Le domaine actif est vérifié côté serveur à chaque requête contre les appartenances du compte ; ne jamais faire confiance à un identifiant de domaine envoyé par le client sans ce contrôle.
- AC1 : l'invitation est liée à une adresse e-mail ; vérifier que le compte connecté correspond à cette adresse.
- Le refus par défaut et le filtre par domaine existent depuis s01 : cette story ajoute la pluralité, pas l'isolation.

---

## Story s17-commissions — Commissions des agents
Source: docs/prd.md

**As a** vigneron **I want** fixer un taux de commission par agent et voir ce qui revient à chacun **so that** je sais ce que je dois à mes agents, et eux aussi.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Le vigneron fixe pour chaque agent de son domaine un taux unique (pourcentage entre 0 et 100, deux décimales au plus) ; un taux hors bornes est refusé.
- [ ] AC2 — Chaque facture issue d'une commande d'un agent porte une commission = total HT × taux de l'agent au moment de l'émission, arrondie au centime.
- [ ] AC3 — La commission est « en attente » tant que la facture n'est pas payée et devient « due » quand elle est marquée payée.
- [ ] AC4 — Un changement de taux ne modifie pas les commissions des factures déjà émises.
- [ ] AC5 — Un agent voit uniquement ses commissions du domaine actif (factures, montants, statut, total dû) ; le vigneron voit celles de tous les agents de son domaine.
- [ ] AC6 — Une commande saisie par le vigneron ne génère aucune commission.

### Dependencies
s08-payment-tracking, s14-agent-role, s16-multi-domain

### Agentic notes
- Assiette HT et taux figé à l'émission (AC2, AC4) : hypothèses de cadrage, à confirmer en stories-review.
- Calcul en centimes, arrondi explicite (demi au supérieur, à fixer en plan) ; jamais de flottant.
- L'outil ne verse rien (PRD hors périmètre) : pas de statut « versée ».
- L'agent voit des montants de factures via ses commissions, mais pas les factures elles-mêmes (s14 AC5).
