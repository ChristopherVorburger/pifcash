# User Stories — PifCash

> One story = one shippable slice, written to be executed by an agent.
> Id format: `s<number>-<short-slug>` — reused in every pipeline file and in the branch name.

Ordre = ordre de dépendance. Stack et hébergement : décidés par `/ztp-architect`, rien ici ne les présuppose.

Invariants transverses, posés par s01 et respectés par chaque story suivante (pas de story dédiée) :
- **Isolation par domaine** : toute donnée métier appartient à un domaine ; toute lecture et écriture est filtrée par le domaine actif, vérifié côté serveur à chaque requête.
- **Autorisation refusée par défaut** : chaque action serveur déclare les rôles autorisés ; un rôle non listé est refusé (403), même si l'écran ne propose pas l'action. Jusqu'à s14/s15, seul le rôle vigneron est autorisé partout.
- **Français et euro uniquement**, montants stockés en centimes (entiers), jamais en flottant.

Décisions humaines du 2026-12-03 (revue des stories) : fréquences de rappel fermées ; marquage payé annulable et tracé ; l'agent modifie les clients ; le comptable marque payé et annule ce marquage ; commission sur le HT au taux de l'émission ; rappel de commande compté depuis la dernière commande, le dernier rappel ou la création du client ; retrait d'un membre et révocation d'invitation ajoutés ; mot de passe oublié ajouté au PRD avant la mise en production.

Décisions humaines du 2026-12-04 (seconde revue) : retrait d'un membre et révocation d'invitation inscrits au PRD ; e-mail et téléphone de contact du domaine ; une commande annulée ne compte pas pour le rappel de commande ; historique des rappels sur la page de modification du client (fiche client en lecture : future intent, hors V1) ; taux de commission obligatoire à l'invitation d'un agent, modifiable ensuite ; commissions d'un agent retiré toujours visibles du vigneron ; intervalle de relance entre 1 et 30 jours.

Décisions humaines du 2026-12-04 (troisième revue) : taux de TVA par vin, 20 % par défaut, TVA à 0 avec la mention d'exonération du domaine si elle est renseignée ; délai de paiement à 30 jours par défaut ; une relance ou un rappel en échec ne compte pas comme envoyé et est retenté au passage suivant ; « chaque mois » = même jour du mois suivant ; annuler une commande facturée est interdit ; les factures d'agent émises avant s18 prennent le taux actuel de l'agent.

Décision humaine du 2026-12-06 : la facturation électronique (obligation d'émission des PME au 1er septembre 2027) entre dans le périmètre, hors lot initial. Le domaine se raccorde, avec son propre compte, à une plateforme agréée (PA) existante, derrière un adaptateur ; une seule PA branchée en V1, choisie en research (s19 à s21). s07 est conservé : après septembre 2027, l'e-mail est une copie pour information.

Décisions humaines du 2026-12-06 (revue des stories) : une fois « encaissée » transmis à la PA, l'annulation du marquage payé est refusée dans PifCash, la correction se fait directement sur la PA ; une facture marquée payée une seule fois n'envoie « encaissée » qu'une fois ; une facture refusée par le client n'est plus relancée automatiquement et son statut « refusée » est visible dans la liste des factures, le vigneron traite le litige lui-même ; une facture émise avant le raccordement à la PA n'est pas transmise (obligation à partir du 1er septembre 2027 seulement) ; « la PA de son choix » se lit « la PA retenue en V1 » ; un rejet au dépôt (s20) n'est pas le statut de cycle de vie « rejetée » (s21) ; les dépendances de s19 sont réduites à s05 et s13 : le refus par défaut posé par s01 couvre les autres rôles, s13 fournit les membres à refuser (AC6) ; la décision du 2026-12-04 sur le taux des factures d'agent émises avant s18 est remplacée : ce cas n'existe plus, s18 étant livrée avec s13 et s14 (lot 3 d'un bloc).

---

## Story s01-signup-domain — Inscription du vigneron et création de son domaine
Source: docs/prd.md

**As a** vigneron **I want** créer mon compte et mon domaine puis me connecter **so that** j'ai un espace privé pour gérer mes ventes.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Une inscription valide (e-mail, mot de passe, nom du domaine) crée le compte, crée le domaine, rattache le compte au domaine avec le rôle vigneron et ouvre une session.
- [ ] AC2 — Une inscription avec un e-mail déjà utilisé est refusée avec un message, et ne crée ni compte ni domaine.
- [ ] AC3 — Un mot de passe de moins de 12 caractères est refusé avec un message sur le champ, sans rien persister ; aucune règle de composition (majuscule, chiffre, symbole) n'est imposée.
- [ ] AC4 — La connexion avec des identifiants valides ouvre une session ; avec des identifiants invalides, elle est refusée avec un message unique qui ne révèle pas si l'e-mail existe.
- [ ] AC5 — La déconnexion invalide la session : une requête ultérieure avec l'ancienne session est rejetée.
- [ ] AC6 — Une page du domaine demandée sans session redirige vers la connexion.

### Dependencies
Aucune (première story ; s'appuie sur la fondation posée par `/ztp-architect`).

### Agentic notes
- Risque (4) : authentification exposée sur Internet, et fondation des invariants transverses de sécurité (isolation par domaine, refus par défaut) dont dépendent toutes les stories suivantes. Une erreur ici est une faille sur tout le produit.
- Pose les trois invariants transverses (isolation par domaine, refus par défaut, français et euro avec montants en centimes) : modèle compte ↔ domaine via une appartenance portant le rôle (vigneron | agent | comptable), car un compte aura plusieurs domaines (s17). Ne pas mettre le rôle sur le compte.
- Politique de mot de passe (AC3) : longueur plutôt que composition, à confirmer en research sur les recommandations ANSSI/NIST en vigueur ; prévoir une longueur maximale raisonnable contre les abus de hachage.
- Mot de passe : hachage avec un algorithme adapté (argon2id / bcrypt selon la doc de la lib retenue), jamais en clair ni en log. Limitation des tentatives de connexion recommandée (exposé sur Internet).
- Cookies de session `HttpOnly`, `Secure`, `SameSite`. Protection CSRF selon le framework choisi.
- La réinitialisation du mot de passe est livrée par s08 : prévoir dès ici de pouvoir invalider toutes les sessions d'un compte.
- RGPD : ne collecter que e-mail, mot de passe, nom du domaine.

---

## Story s02-catalog — Catalogue des vins
Source: docs/prd.md

**As a** vigneron **I want** gérer mes vins avec leur prix et leur stock **so that** les commandes partent d'un catalogue à jour.

### Complexity
2

### Acceptance criteria
- [ ] AC1 — Le vigneron ajoute un vin (nom, millésime optionnel, prix unitaire HT en euros, taux de TVA à 20 % par défaut et modifiable, stock en bouteilles) ; il apparaît dans la liste du catalogue du domaine.
- [ ] AC2 — Un prix négatif ou nul, ou un stock négatif ou non entier, est refusé avec un message par champ, sans rien persister.
- [ ] AC3 — Le vigneron modifie le prix et le stock d'un vin ; la liste affiche les nouvelles valeurs.
- [ ] AC4 — Le vigneron archive un vin : il quitte la liste active du catalogue et reste consultable (sans suppression physique).
- [ ] AC5 — Le catalogue d'un domaine n'affiche aucun vin d'un autre domaine, et une modification visant un vin d'un autre domaine est refusée.

### Dependencies
s01-signup-domain

### Agentic notes
- Pas de suppression physique : un vin référencé par une commande doit rester lisible (archivage).
- Prix en centimes. Taux de TVA stocké par vin (20 % par défaut, taux du vin en France métropolitaine — à confirmer en research), jamais en dur dans le calcul de facture.
- Un vin archivé reste lisible dans les commandes et factures : couvert par s04 AC1 (seuls les vins non archivés se commandent) et s06 AC4 (facture immuable).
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
- SIREN client optionnel : la réforme de facturation peut le rendre obligatoire sur les factures B2B — vérifier en research de s06 ; le champ existe déjà ici.
- La date de création du client est conservée : elle sert de point de départ au premier rappel de commande (s12).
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
- L'auteur (compte) est stocké sur la commande : il sert à « ses propres commandes » (s14) et aux commissions (s18).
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
- [ ] AC3 — Le délai de paiement vaut 30 jours à la création du domaine ; le vigneron le règle en jours (entier entre 0 et 60) ; une valeur hors bornes est refusée.
- [ ] AC4 — Tant qu'une information légale obligatoire manque, la page du domaine signale que l'émission de factures est bloquée.
- [ ] AC5 — Le vigneron enregistre l'e-mail et le téléphone de contact du domaine ; un e-mail de contact invalide est refusé avec un message, sans rien persister.

### Dependencies
s01-signup-domain

### Agentic notes
- La liste exacte des mentions obligatoires est à vérifier en research sur une source officielle (service-public.fr / entreprendre.service-public.fr, Code de commerce L441-9) — la liste ci-dessus est un point de départ, pas une vérité.
- Plafond 60 jours : limite légale B2B générale en France (à confirmer en research). Les « échéances se règlent » (PRD) : c'est ce réglage.
- L'indemnité forfaitaire de recouvrement (40 €) est une mention fixe, pas un réglage.
- Le contact du domaine (AC5) est repris dans les rappels de commande (s12). Ce n'est pas une mention légale : son absence ne bloque pas l'émission de factures.

---

## Story s06-issue-invoice — Émission de la facture PDF
Source: docs/prd.md

**As a** vigneron **I want** émettre la facture PDF d'une commande **so that** j'ai une facture conforme, numérotée, avec son échéance.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Le vigneron émet la facture d'une commande « enregistrée » : une facture est créée avec la date d'émission, une échéance égale à émission + délai de paiement du domaine, et la commande passe au statut « facturée ».
- [ ] AC2 — Les numéros de facture d'un domaine sont continus et sans trou (n, n+1, …), indépendants des autres domaines, y compris sous émissions simultanées.
- [ ] AC3 — Le PDF généré contient chaque mention obligatoire retenue en research (numéro, dates, identités vendeur et client, lignes, totaux HT/TVA/TTC, échéance, pénalités, indemnité de 40 €).
- [ ] AC4 — Une facture émise est immuable : son contenu et son PDF ne changent plus, même si le catalogue, le client ou les informations du domaine sont modifiés ensuite.
- [ ] AC5 — L'émission est refusée si les informations légales du domaine sont incomplètes, ou si la commande est déjà facturée ou annulée.
- [ ] AC7 — Les totaux de la facture appliquent le taux de TVA de chaque vin au moment de l'émission ; si le domaine a renseigné une mention d'exonération de TVA, la TVA de la facture vaut 0 et la mention figure sur le PDF.
- [ ] AC8 — L'annulation d'une commande « facturée » est refusée et le stock ne change pas.
- [ ] AC6 — Le PDF d'une facture se télécharge depuis la page de la facture, uniquement par un membre autorisé du domaine.

### Dependencies
s04-orders, s05-domain-legal-info

### Agentic notes
- Risque (4) : la numérotation (AC2), plus la conformité légale du PDF (AC3). Compteur par domaine incrémenté dans la même transaction que la création de la facture ; jamais un `MAX()+1` hors verrou, jamais une séquence globale.
- Immuabilité (AC4) : copier les données vendeur/client/lignes dans la facture à l'émission (ou stocker le PDF généré), ne pas les relire au rendu.
- Réforme de facturation : la facture électronique structurée est livrée par s19 à s21, hors lot initial ; cette story reste la facture PDF. Vérifier en research si de nouvelles mentions obligatoires (SIREN client, adresse de livraison, nature des opérations) s'appliquent déjà aux factures émises aujourd'hui (date du jour : 2026-12), et garder les données figées à l'émission (AC4) suffisantes pour produire plus tard le format structuré de s20.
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
- [ ] AC3 — Un échec du service d'e-mail n'annule pas l'émission : la facture reste émise, l'envoi est marqué en échec et le vigneron peut renvoyer l'e-mail de facture depuis la page de la facture.
- [ ] AC4 — L'historique des envois est visible sur la page de la facture.

### Dependencies
s06-issue-invoice

### Agentic notes
- Risque (4) : première intégration externe. Service d'e-mail transactionnel choisi par `/ztp-architect` (budget de quelques euros/mois, UE de préférence). Clé d'API uniquement en variable d'environnement, jamais versionnée.
- Délivrabilité : domaine d'envoi avec SPF, DKIM, DMARC — prérequis de déploiement (docs/deployment.md), pas du code. En test, adaptateur d'e-mail factice ; aucun envoi réel.
- L'historique des envois est la source du critère de succès « chaque facture en retard a reçu au moins une relance » : il sera réutilisé par s11 et s12, le concevoir générique (type d'envoi, cible).
- Envoi hors de la transaction d'émission (AC3) ; pas d'en-tête injectable depuis les données client.
- L'adaptateur d'e-mail est réutilisé par s08 (mot de passe oublié) et s13 (invitations).

---

## Story s08-password-reset — Mot de passe oublié
Source: docs/prd.md

**As a** utilisateur (vigneron, agent ou comptable) **I want** réinitialiser mon mot de passe depuis un lien reçu par e-mail **so that** je ne reste pas bloqué hors de mon compte.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Une demande de réinitialisation pour un e-mail inscrit envoie à cette adresse un lien de réinitialisation ; la réponse affichée est identique que l'e-mail soit inscrit ou non, et aucun e-mail ne part pour une adresse inconnue.
- [ ] AC2 — Depuis un lien valide, l'utilisateur choisit un nouveau mot de passe (même politique que s01 AC3) : le nouveau mot de passe permet la connexion, l'ancien est refusé.
- [ ] AC3 — Un lien déjà utilisé, expiré (au-delà de la durée de validité fixée en plan, 1 heure au plus) ou au jeton altéré est refusé avec un même message.
- [ ] AC4 — Après une réinitialisation, toutes les sessions ouvertes du compte sont invalidées.
- [ ] AC5 — Une nouvelle demande rend inutilisable le lien envoyé par la demande précédente.

### Dependencies
s01-signup-domain, s07-send-invoice-email

### Agentic notes
- Risque (4) : jeton de réinitialisation (sécurité). Il donne la prise de contrôle d'un compte s'il est prévisible, réutilisable ou divulgué.
- Sécurité (exposé sur Internet) : jeton aléatoire cryptographique, stocké haché, à usage unique, durée courte ; comparaison en temps constant ; jamais dans les logs. Limiter le nombre de demandes par adresse et par IP.
- AC1 : pas d'énumération de comptes, y compris par le temps de réponse (envoi asynchrone ou temps homogène).
- Le mécanisme de jeton (génération, hachage, usage unique, expiration) sera réutilisé par s13 (invitations) : le concevoir générique, sans en faire une story à part.
- Texte d'e-mail fixe (PRD : pas de modèle éditable).

---

## Story s09-payment-tracking — Suivi du paiement des factures
Source: docs/prd.md

**As a** vigneron **I want** voir l'échéance de chaque facture, la marquer payée, corriger un marquage fait par erreur et repérer celles en retard **so that** je sais qui me doit de l'argent.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — La liste des factures affiche numéro, client, montant TTC, date d'émission, échéance et statut (à payer, en retard, payée).
- [ ] AC2 — Une facture non payée dont l'échéance est dépassée (date du jour > échéance) a le statut « en retard » ; le jour de l'échéance elle est encore « à payer ».
- [ ] AC3 — Le vigneron marque une facture payée avec une date de paiement (non antérieure à l'émission, non future) ; elle passe au statut « payée ».
- [ ] AC4 — Le vigneron annule le marquage payé d'une facture : sa date de paiement est effacée et elle reprend le statut « à payer » ou « en retard » selon son échéance.
- [ ] AC5 — Chaque marquage payé et chaque annulation est inscrit dans l'historique de la facture (action, auteur, date, date de paiement concernée).
- [ ] AC6 — La liste se filtre par statut.

### Dependencies
s06-issue-invoice

### Agentic notes
- « En retard » se calcule à partir de l'échéance et de la date du jour (fuseau Europe/Paris), pas un état stocké qui pourrait dériver. Tester avec une horloge injectée. Conséquence voulue : après une annulation (AC4), une facture en retard redevient éligible aux relances (s11) sans code dédié.
- Pas de paiement partiel (PRD hors périmètre) : payée ou non payée.
- La date de paiement alimente la mesure de l'hypothèse (délai émission → paiement) et les commissions (s18). L'historique (AC5) garde la mesure honnête : une correction reste visible.
- Une confirmation avant de marquer payée est bienvenue côté écran, mais n'est pas un critère.
- Le comptable obtiendra les mêmes actions en s15.

---

## Story s10-invoice-export — Export des factures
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
s09-payment-tracking

### Agentic notes
- CSV lisible par un tableur français : séparateur `;`, encodage UTF-8 avec BOM, montants en euros avec virgule décimale — à valider en research.
- Échapper les cellules commençant par `=`, `+`, `-`, `@` (injection de formules CSV : la raison sociale vient d'une saisie).
- Le comptable (s15) utilisera cet export à l'identique.

---

## Story s11-overdue-reminders — Relances automatiques des factures impayées
Source: docs/prd.md

**As a** vigneron **I want** que les factures en retard soient relancées automatiquement par e-mail **so that** je n'ai plus à relancer moi-même.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Une tâche planifiée quotidienne envoie une relance au texte fixe (numéro, montant, échéance, PDF joint) à l'e-mail de facturation de chaque facture passée « en retard » et non encore relancée.
- [ ] AC2 — Une facture en retard est relancée à nouveau tous les N jours après sa dernière relance, N étant réglable par le vigneron pour son domaine (entier entre 1 et 30, 7 par défaut) ; une valeur hors bornes est refusée.
- [ ] AC3 — Une facture payée ne reçoit plus aucune relance.
- [ ] AC4 — Deux exécutions de la tâche le même jour n'envoient pas deux fois la même relance.
- [ ] AC5 — Chaque relance est inscrite dans l'historique des envois de la facture (type « relance »).
- [ ] AC6 — Un échec d'envoi pour une facture n'empêche pas les relances des autres factures et est inscrit en échec dans l'historique ; une relance en échec ne compte pas comme envoyée : la facture est retentée au passage suivant de la tâche.

### Dependencies
s07-send-invoice-email, s09-payment-tracking

### Agentic notes
- Risque (4) : c'est l'hypothèse du produit. Mécanisme de tâche planifiée choisi par `/ztp-architect` (cron, worker, file) ; le concevoir réutilisable par s12.
- Idempotence (AC4) : décider à partir des envois acceptés de l'historique, pas d'un drapeau en mémoire ; seuls les envois acceptés comptent pour AC1 et AC2 (AC6). Horloge injectable pour les tests.
- Une facture dont le marquage payé a été annulé (s09 AC4) redevient « en retard » et reprend ses relances au rythme de AC2, calculé depuis sa dernière relance.
- La tâche parcourt tous les domaines mais chaque relance reste dans son domaine (pas de mélange d'expéditeur/données).
- Texte fixe, pas de modèle éditable (PRD hors périmètre).

---

## Story s12-order-reminders — Rappels de commande automatiques
Source: docs/prd.md

**As a** vigneron **I want** que chaque restaurant reçoive un rappel de commande selon sa fréquence **so that** il recommande sans que j'aie à le solliciter.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Un client dont la fréquence n'est pas « aucune » reçoit un e-mail de rappel au texte fixe (nom du domaine, e-mail et téléphone de contact du domaine saisis en s05) dès que la période de sa fréquence est écoulée depuis la plus récente de ces dates : sa dernière commande non annulée, son dernier rappel, ou à défaut des deux sa date de création.
- [ ] AC2 — Un client à la fréquence « aucune » ne reçoit aucun rappel.
- [ ] AC3 — Deux exécutions de la tâche le même jour n'envoient pas deux fois le même rappel ; un rappel en échec est inscrit en échec, ne compte pas comme dernier rappel et est retenté au passage suivant.
- [ ] AC4 — Chaque rappel est inscrit dans l'historique des envois du client (type « rappel de commande »), visible sur sa page de modification.
- [ ] AC5 — Un changement de fréquence s'applique à partir du prochain passage de la tâche.
- [ ] AC6 — « Chaque mois » signifie le même jour du mois suivant (mois calendaire ; un jour absent du mois tombe sur son dernier jour).

### Dependencies
s03-clients, s05-domain-legal-info, s11-overdue-reminders

### Agentic notes
- Réutiliser le mécanisme de tâche planifiée et l'historique des envois de s11, pas un second système.
- AC1, exemple : client créé le 1er, fréquence hebdomadaire, sans commande → rappel le 8 ; s'il commande le 5, prochain rappel le 12. Une commande annulée (s04 AC4) ne compte pas.
- Pas de fiche client en lecture : l'historique s'affiche sur la page de modification existante (s03). La fiche client avec historique des rappels et des commandes est une future intent, hors V1.
- Pas de lien de désinscription demandé par le PRD ; à vérifier en research (e-mail B2B à un client existant) et remonter si nécessaire.

---

## Story s13-invite-member — Invitation d'un agent ou d'un comptable
Source: docs/prd.md

**As a** vigneron **I want** inviter un agent ou un comptable par e-mail **so that** il crée son compte et rejoint mon domaine.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Le vigneron invite une adresse e-mail avec le rôle agent ou comptable : un e-mail contenant un lien d'invitation part à cette adresse et l'invitation apparaît dans la liste des invitations en attente du domaine (adresse, rôle, date d'envoi).
- [ ] AC2 — Depuis le lien, une personne sans compte crée son compte (e-mail imposé par l'invitation, mot de passe selon s01 AC3) ; elle est rattachée au domaine avec le rôle prévu, sa session s'ouvre et l'invitation quitte la liste des invitations en attente.
- [ ] AC3 — Un lien déjà utilisé est refusé.
- [ ] AC4 — Un lien expiré (au-delà de la durée de validité fixée en plan, 7 jours au plus) est refusé.
- [ ] AC5 — Un lien au jeton altéré ou inconnu est refusé, avec le même message que AC3/AC4.
- [ ] AC6 — Le vigneron révoque une invitation depuis la liste des invitations en attente : elle en disparaît et son lien est ensuite refusé.
- [ ] AC7 — Seul un vigneron du domaine peut inviter, voir les invitations ou révoquer ; la demande d'un autre rôle est refusée côté serveur.
- [ ] AC8 — L'invitation d'un agent exige un taux de commission pour ce domaine (pourcentage entre 0 et 100, deux décimales au plus) : une invitation d'agent sans taux ou avec un taux hors bornes est refusée, sans e-mail envoyé ; à l'acceptation, l'agent est rattaché au domaine avec ce taux. L'invitation d'un comptable ne porte pas de taux.

### Dependencies
s01-signup-domain, s08-password-reset

### Agentic notes
- Risque (4) : sécurité. Réutiliser le mécanisme de jeton de s08 (aléatoire cryptographique, stocké haché, usage unique, expiration, comparaison en temps constant). Ne jamais logger le jeton.
- Cette story livre l'écran des invitations (liste en attente + révocation) ; la liste des membres actifs et leur retrait arrivent avec s16.
- Le membre rejoint avec son rôle, mais tant que s14/s15 ne sont pas livrées, le refus par défaut lui interdit toute action métier : c'est attendu, pas un bug.
- Invitation d'une adresse ayant déjà un compte : traitée par s17, pas ici (ici, refuser proprement ou renvoyer vers la connexion, selon le plan).
- Réutilise l'adaptateur d'e-mail de s07.
- AC8 : le taux appartient à l'appartenance agent ↔ domaine (un agent multicartes a un taux par domaine), pas au compte. Il est utilisé par s18 pour calculer les commissions et modifiable par le vigneron en s18. Il n'est pas exposé à l'agent avant s18.

---

## Story s14-agent-role — Droits de l'agent commercial
Source: docs/prd.md

**As a** agent commercial **I want** consulter le catalogue, gérer les clients, ajouter des commandes et voir mes commandes **so that** je vends pour le domaine sans toucher à ce qui ne me revient pas.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Un agent consulte le catalogue du domaine (vins, prix, stock) mais toute modification de prix, de stock ou de vin est refusée côté serveur.
- [ ] AC2 — Un agent voit la liste des clients du domaine, en ajoute et modifie leurs coordonnées, leur e-mail de facturation et leur fréquence de rappel.
- [ ] AC3 — Un agent crée une commande pour un client du domaine ; elle lui est attribuée et le stock est décompté comme pour le vigneron.
- [ ] AC4 — Un agent ne voit que ses propres commandes ; l'accès direct à la commande d'un autre auteur est refusé.
- [ ] AC5 — Un agent ne peut ni émettre, ni consulter, ni exporter de facture, ni marquer une facture payée, ni gérer les membres, les invitations ou les informations du domaine.

### Dependencies
s04-orders, s13-invite-member

### Agentic notes
- Risque (4) : faille d'autorisation. Les droits se testent sur les actions serveur (requête directe), pas sur la présence d'un bouton. Un test par critère, chacun sur une action représentative, plus la revue du tableau des droits.
- Écrire la matrice rôle × action une seule fois (un endroit), consultée par chaque action.
- Clients partagés entre vigneron et agents (brief, PRD) : l'agent modifie tout client du domaine, pas seulement ceux qu'il a créés. Conserver l'auteur de la dernière modification d'un client est recommandé (un e-mail de facturation modifié change la destination des factures), sans en faire un critère.
- Annulation d'une commande par l'agent : non prévue (refusée par défaut).

---

## Story s15-accountant-role — Droits du comptable
Source: docs/prd.md

**As a** comptable **I want** consulter et exporter les factures du domaine et en suivre le paiement **so that** je tiens la facturation sans toucher aux ventes.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Un comptable consulte la liste des factures du domaine et télécharge leurs PDF.
- [ ] AC2 — Un comptable exporte les factures d'une période, avec le même contenu que l'export du vigneron.
- [ ] AC3 — Un comptable marque une facture payée et annule un marquage payé, avec les mêmes règles et le même historique que le vigneron (s09).
- [ ] AC4 — Un comptable n'a aucun accès aux commandes ni aux clients : lecture comme écriture sont refusées côté serveur.
- [ ] AC5 — Un comptable ne peut ni émettre une facture, ni modifier le catalogue, les membres, les invitations ou les informations du domaine.

### Dependencies
s10-invoice-export, s13-invite-member, s14-agent-role

### Agentic notes
- Étend la matrice rôle × action posée par s14 ; aucun nouveau mécanisme.
- La liste des factures affiche le nom du client (donnée de facture figée), ce qui n'est pas un accès à la fiche client (AC4).
- L'historique de paiement (s09 AC5) indique l'auteur : vigneron ou comptable.

---

## Story s16-members-list — Membres du domaine
Source: docs/prd.md

**As a** vigneron **I want** voir les membres de mon domaine et retirer l'accès de l'un d'eux **so that** je contrôle qui travaille sur mon domaine.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Le vigneron voit la liste des membres actifs du domaine (e-mail, rôle).
- [ ] AC2 — Le vigneron retire un agent : l'agent, qui pouvait créer une commande avant le retrait, voit ses requêtes suivantes sur ce domaine refusées ; ses commandes passées restent attribuées à son nom.
- [ ] AC3 — Le vigneron retire un comptable : le comptable, qui pouvait consulter les factures avant le retrait, voit ses requêtes suivantes sur ce domaine refusées.
- [ ] AC4 — Le vigneron ne peut pas être retiré du domaine.
- [ ] AC5 — Seul un vigneron du domaine peut voir la liste des membres ou retirer un membre.

### Dependencies
s13-invite-member, s14-agent-role, s15-accountant-role

### Agentic notes
- Le retrait supprime l'appartenance, pas le compte (l'agent peut avoir d'autres domaines, s17).
- Le retrait doit prendre effet sur les sessions déjà ouvertes : le rôle est relu à chaque requête, pas mis en cache dans la session.
- Ajout au PRD validé par l'humain le 2026-12-03 : l'inverse minimal de l'invitation, pour la sécurité d'un espace partagé.

---

## Story s17-multi-domain — Compte rattaché à plusieurs domaines
Source: docs/prd.md

**As a** agent multicartes **I want** rejoindre plusieurs domaines avec un seul compte et choisir celui sur lequel je travaille **so that** je n'ai qu'un identifiant et les données de chaque domaine restent séparées.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Une personne déjà inscrite qui ouvre un lien d'invitation valide se connecte avec son compte existant et est rattachée au nouveau domaine avec le rôle prévu, sans créer de second compte.
- [ ] AC2 — Un compte rattaché à plusieurs domaines choisit son domaine actif à la connexion et peut en changer ensuite.
- [ ] AC3 — Toutes les données affichées (catalogue, clients, commandes, factures) sont celles du domaine actif uniquement.
- [ ] AC4 — Une requête qui désigne un objet d'un autre domaine que le domaine actif est refusée, même si le compte est membre de cet autre domaine.
- [ ] AC5 — Le choix d'un domaine dont le compte n'est pas membre (ou plus membre) est refusé.
- [ ] AC6 — Les droits appliqués sont ceux du rôle dans le domaine actif (ex. vigneron sur A, agent sur B).

### Dependencies
s13-invite-member, s14-agent-role, s16-members-list

### Agentic notes
- Risque (4) : isolation multi-tenant pour un utilisateur légitime de plusieurs domaines. Le domaine actif est vérifié côté serveur à chaque requête contre les appartenances du compte ; ne jamais faire confiance à un identifiant de domaine envoyé par le client sans ce contrôle.
- AC1 : l'invitation est liée à une adresse e-mail ; vérifier que le compte connecté correspond à cette adresse. Le taux de commission fixé dans l'invitation (s13 AC8) s'attache à la nouvelle appartenance, sans toucher aux taux des autres domaines.
- AC5 « plus membre » s'appuie sur le retrait livré par s16.
- Le refus par défaut et le filtre par domaine existent depuis s01 : cette story ajoute la pluralité, pas l'isolation. Les commissions du domaine actif sont couvertes par s18.

---

## Story s18-commissions — Commissions des agents
Source: docs/prd.md

**As a** vigneron **I want** ajuster le taux de commission de chaque agent et voir ce qui revient à chacun **so that** je sais ce que je dois à mes agents, et eux aussi.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Le vigneron modifie le taux de commission d'un agent de son domaine, fixé à l'invitation (s13 AC8) (pourcentage entre 0 et 100, deux décimales au plus) ; un taux hors bornes est refusé ; le nouveau taux s'applique aux factures émises ensuite.
- [ ] AC2 — Chaque facture issue d'une commande d'un agent porte une commission = total HT × taux de l'agent au moment de l'émission, arrondie au centime.
- [ ] AC3 — La commission est « en attente » tant que la facture n'est pas payée et devient « due » quand elle est marquée payée.
- [ ] AC4 — L'annulation du marquage payé d'une facture repasse sa commission « en attente ».
- [ ] AC5 — Un changement de taux ne modifie pas les commissions des factures déjà émises.
- [ ] AC6 — Un agent voit uniquement ses commissions du domaine actif (factures, montants, statut, total dû) ; le vigneron voit celles de tous les agents de son domaine.
- [ ] AC7 — Une commande saisie par le vigneron ne génère aucune commission.
- [ ] AC8 — Les commissions d'un agent retiré du domaine (s16) restent visibles du vigneron, avec leur statut et leur total dû.

### Dependencies
s09-payment-tracking, s13-invite-member, s14-agent-role, s16-members-list, s17-multi-domain

### Agentic notes
- Assiette HT et taux figé à l'émission (AC2, AC5) : décisions humaines du 2026-12-03.
- Pas d'agent sans taux (s13 AC8, décision du 2026-12-04).
- Factures d'agent émises avant s18 : il n'y en a pas. Aucun agent n'existe avant s13 (lot 3), et s18 est livrée en production en même temps que s13 et s14 (lot 3 d'un bloc, voir docs/lots.md) : aucune facture d'agent n'est émise sans commission.
- AC8 : le retrait supprime l'appartenance ; le taux figé et la commission sont donc portés par la facture, pas relus sur l'appartenance.
- Statut de la commission dérivé du statut de paiement de la facture (AC3, AC4), pas stocké en double.
- Calcul en centimes, arrondi explicite (demi au supérieur, à fixer en plan) ; jamais de flottant.
- L'outil ne verse rien (PRD hors périmètre) : pas de statut « versée ».
- L'agent voit des montants de factures via ses commissions, mais pas les factures elles-mêmes (s14 AC5).

---

## Story s19-connect-pa — Raccordement du domaine à la plateforme agréée retenue
Source: docs/prd.md

**As a** vigneron **I want** raccorder mon domaine au compte que j'ai ouvert chez la plateforme agréée retenue par PifCash **so that** PifCash peut y déposer mes factures électroniques.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Le vigneron renseigne l'accès au compte de son domaine chez la PA retenue en V1 (la nature de l'accès est celle de cette PA, fixée en research) ; PifCash vérifie cet accès auprès de la PA avant de l'enregistrer, et la page du domaine affiche « raccordé », le nom de la PA et la date du raccordement.
- [ ] AC2 — Un accès refusé par la PA n'est pas enregistré : un message s'affiche et le domaine reste « non raccordé ».
- [ ] AC3 — Le raccordement est refusé avec un message tant que le SIREN du domaine (s05) n'est pas renseigné.
- [ ] AC4 — L'accès est stocké chiffré : la valeur en clair n'apparaît ni en base, ni dans une page, ni dans une réponse serveur, ni dans les logs ; l'écran ne montre qu'une valeur masquée.
- [ ] AC5 — Le vigneron remplace l'accès (nouvelle vérification selon AC1) ou le retire ; après retrait, le domaine est « non raccordé » et l'accès précédent n'est plus en base.
- [ ] AC6 — Seul un vigneron du domaine voit l'état du raccordement ou le modifie ; la demande d'un agent ou d'un comptable est refusée côté serveur, et une requête visant le raccordement d'un autre domaine est refusée.

### Dependencies
s05-domain-legal-info, s13-invite-member

### Agentic notes
- Risque (4) : sécurité et service externe. L'accès permet de déposer des factures au nom du vigneron : chiffrement authentifié au repos, clé de chiffrement en variable d'environnement, jamais versionnée ; rotation de la clé à prévoir en plan. Jamais dans les logs ni dans les messages d'erreur.
- Choix de la PA en research : immatriculée sur la liste officielle (impots.gouv.fr), API documentée avec environnement de test, coût compatible avec un petit domaine, mode d'accès (clé d'API, OAuth, mandat).
- Une seule PA en V1 (PRD, décision du 2026-12-06) : un domaine dont le compte est chez une autre PA ne peut pas se raccorder en V1. D'autres PA pourront s'ajouter plus tard derrière l'adaptateur. À remonter en research si l'ami vigneron a déjà un compte ailleurs.
- Poser ici l'adaptateur PA (vérifier l'accès ; s20 y ajoute le dépôt, s21 les statuts), avec un adaptateur factice en test : aucun appel réel à la PA dans la suite.
- Le raccordement appartient au domaine, pas au compte : un agent multicartes (s17) n'y a jamais accès.
- Le domaine ouvre et paie lui-même son compte chez la PA (PRD, Dépendances) : PifCash ne crée pas de compte PA.

---

## Story s20-transmit-e-invoice — Transmission de la facture via la plateforme agréée
Source: docs/prd.md

**As a** vigneron **I want** que chaque facture émise parte au format électronique par ma plateforme agréée **so that** ma facturation reste conforme après le 1er septembre 2027.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — À l'émission d'une facture d'un domaine raccordé (s19), la facture est déposée auprès de la PA au format structuré retenu en research ; le dépôt est inscrit dans l'historique des envois de la facture (type « facture électronique », PA, date, statut accepté/échec).
- [ ] AC2 — Le fichier structuré déposé est valide selon le validateur officiel du format retenu et reprend les données figées de la facture (s06 AC4) : numéro, dates, vendeur, client, lignes, taux de TVA, totaux HT/TVA/TTC, échéance, mention d'exonération le cas échéant.
- [ ] AC3 — Pour un domaine raccordé, l'émission d'une facture dont le client n'a pas de SIREN est refusée avec un message désignant le client, et la commande reste « enregistrée ».
- [ ] AC4 — Une PA indisponible ou en erreur technique n'annule pas l'émission : le dépôt est inscrit en échec, retenté automatiquement au passage suivant de la tâche planifiée, et le vigneron peut le relancer depuis la page de la facture.
- [ ] AC5 — Une facture n'est jamais déposée deux fois auprès de la PA : une nouvelle tentative après une réponse perdue (délai dépassé), deux tentatives simultanées ou un double clic sur « relancer » ne créent pas de second dépôt.
- [ ] AC6 — Un rejet renvoyé par la PA en réponse au dépôt (format ou données) est inscrit dans l'historique des envois comme dépôt « rejeté », avec le motif renvoyé, visible sur la page de la facture, et n'est pas retenté automatiquement. Ce rejet au dépôt n'est pas un statut de cycle de vie : ceux-ci ne concernent qu'un dépôt accepté (s21).
- [ ] AC7 — Une facture d'un domaine non raccordé n'est pas déposée ; l'e-mail de facture de s07 part dans tous les cas, raccordé ou non.
- [ ] AC8 — Une facture émise avant le raccordement du domaine n'est jamais déposée, ni au raccordement ni ensuite.

### Dependencies
s06-issue-invoice, s07-send-invoice-email, s11-overdue-reminders, s19-connect-pa

### Agentic notes
- Risque (4) : conformité du format structuré et service externe. Format (Factur-X, UBL ou CII) et profil retenus en research selon la norme en vigueur et ce que la PA accepte ; validation contre les schémas et règles officiels en test, pas seulement contre l'adaptateur factice.
- Idempotence (AC5) : identifiant de dépôt stable par facture (clé d'idempotence si la PA en offre une, sinon interrogation de la PA avant de retenter, à vérifier en research) ; décider à partir de l'historique des envois, comme s11.
- Dépôt hors de la transaction d'émission, comme s07. Retenter avec la tâche planifiée de s11 et l'historique des envois de s07, pas un second mécanisme.
- AC4 / AC6 : une erreur technique (indisponibilité, délai, erreur serveur) se retente ; un rejet métier de la PA ne se retente pas. La correspondance entre les réponses de la PA et ces deux cas se fixe en research.
- AC8 : l'obligation d'émission ne s'applique qu'à partir du 1er septembre 2027 (décision du 2026-12-06) ; c'est au domaine de se raccorder avant cette date, PifCash ne l'impose pas.
- s07 est conservé : après septembre 2027, l'e-mail est une copie pour information (décision du 2026-12-06). Texte fixe, pas de modèle éditable.
- AC3 : le SIREN client devient nécessaire à l'acheminement (annuaire de la réforme) ; vérifier en research s'il suffit ou s'il faut un autre identifiant d'adressage. Le champ existe depuis s03. Le SIREN déposé est celui figé dans la facture à l'émission (s06 AC4).
- Avoirs hors périmètre (PRD) : une facture refusée par le client ne se corrige pas dans PifCash ; le vigneron traite le litige lui-même (s21).

---

## Story s21-e-invoice-lifecycle — Suivi du cycle de vie de la facture électronique
Source: docs/prd.md

**As a** vigneron **I want** voir les statuts de mes factures électroniques et que l'encaissement soit déclaré quand je marque une facture payée **so that** je sais où en est chaque facture et je respecte mes obligations de statut.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Chaque statut de cycle de vie renvoyé par la PA pour une facture dont le dépôt a été accepté (s20 AC1) — au moins rejetée, refusée, et ceux retenus en research — est enregistré avec sa date et affiché sur la page de la facture, dans l'ordre chronologique.
- [ ] AC2 — Recevoir deux fois le même statut pour la même facture (notification répétée ou relecture) ne crée pas de doublon.
- [ ] AC3 — Un statut dont l'origine n'est pas authentifiée comme la PA, ou qui désigne une facture inconnue du domaine raccordé, est rejeté sans rien enregistrer.
- [ ] AC4 — Quand une facture déposée est marquée payée (s09 AC3, par le vigneron ou le comptable), le statut « encaissée » est transmis à la PA avec la date de paiement et le montant ; la transmission est inscrite dans l'historique des envois de la facture.
- [ ] AC5 — Une facture marquée payée une seule fois n'envoie « encaissée » qu'une fois : une nouvelle tentative après une réponse perdue ou deux exécutions simultanées n'envoient pas de second statut.
- [ ] AC6 — Un échec de transmission de « encaissée » ne bloque pas le marquage payé : il est inscrit en échec et retenté au passage suivant de la tâche planifiée.
- [ ] AC7 — Une fois « encaissée » transmis à la PA, l'annulation du marquage payé (s09 AC4, par le vigneron ou le comptable) est refusée avec un message indiquant que la correction se fait directement sur la PA ; la date de paiement, le statut de la facture et sa commission (s18) ne changent pas.
- [ ] AC8 — Une facture au statut « refusée » n'est plus relancée par la tâche de s11, même en retard.
- [ ] AC9 — La liste des factures (s09) affiche le statut PA « refusée » ou « rejetée » d'une facture qui l'a reçu, ainsi qu'un dépôt rejeté (s20 AC6).

### Dependencies
s09-payment-tracking, s13-invite-member, s14-agent-role, s15-accountant-role, s20-transmit-e-invoice

### Agentic notes
- Risque (4) : service externe et idempotence dans les deux sens (statuts reçus, statut émis). Réception par appel entrant ou par interrogation périodique selon la PA (research) ; un appel entrant est une surface exposée sur Internet : authentification de la PA, contrôle du domaine, pas de détail d'erreur renvoyé.
- AC7 (décision du 2026-12-06) : modifie s09 AC4 et s15 AC3 pour les factures dont « encaissée » est parti. Tant que la transmission est en échec, l'annulation reste possible et plus aucune tentative ne doit partir ensuite. Le cas d'une transmission dont la réponse est perdue (issue inconnue) se fixe en plan, du côté prudent.
- AC8 (décision du 2026-12-06) : modifie le comportement de s11. La facture garde son statut de paiement (« en retard » possible) ; seul l'envoi de relances s'arrête. Le vigneron traite le litige lui-même.
- Frontière avec s20 : un rejet au dépôt est la réponse de la PA au dépôt (s20 AC6, historique des envois) ; « rejetée » ici est un statut de cycle de vie reçu après un dépôt accepté. AC9 les montre tous deux dans la liste.
- À vérifier en research : les statuts obligatoires pour une vente de biens (le caractère obligatoire de « encaissée » pourrait dépendre du régime de TVA : non vérifié).
- Le statut de paiement reste celui de s09 : les statuts PA ne marquent jamais une facture payée, et les commissions (s18) n'en dépendent pas.
- Réutiliser l'historique des envois et la tâche planifiée existants ; horloge injectable pour les tests.
