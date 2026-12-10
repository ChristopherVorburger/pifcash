# User Stories — PifCash

> One story = one shippable slice, written to be executed by an agent.
> Id format: `s<number>-<short-slug>` — reused in every pipeline file and in the branch name.

Ordre = ordre de dépendance. Stack et hébergement : décidés par `/ztp-architect`, rien ici ne les présuppose, sauf quand une note renvoie explicitement à une décision d'architecture déjà prise (docs/choix.md).

Invariants transverses, posés par s01 (le quatrième par s22) et respectés par chaque story suivante (pas de story dédiée) :
- **Isolation par domaine** : toute donnée métier appartient à un domaine. Une requête qui désigne un objet par son identifiant (lecture ou écriture) n'est servie que si le serveur a lu le domaine de cet objet, qui doit être le domaine actif, dont le compte doit être membre ; l'identifiant seul ne suffit jamais. Une liste se filtre par le domaine actif, après vérification de l'appartenance du compte. Contrôle côté serveur à chaque requête.
- **Autorisation refusée par défaut** : chaque action serveur déclare les rôles autorisés ; un rôle non listé est refusé (403), même si l'écran ne propose pas l'action. Jusqu'à s14/s15, seul le rôle vigneron est autorisé sur les actions métier ; les actions de dépannage des comptes (s22) sont réservées au rôle global dépanneur. Toute action sur une donnée métier exige une session. Hors des parcours de compte sans session (inscription et connexion, s01 ; réinitialisation, s08 ; vérification de l'adresse, s23 ; acceptation d'une invitation, s13 et s17), seules des routes publiques protégées autrement qu'à la session y touchent : le webhook de Resend (s07 AC6, signature vérifiée), la page de désabonnement (s12 AC8 à AC11, jeton propre au client) et, si la PA retenue notifie par appel entrant, la réception des statuts (s21 AC3, origine authentifiée). Toute autre route métier sans session est refusée.
- **Français et euro uniquement**, montants stockés en centimes (entiers), jamais en flottant.
- **Dépanneur sans accès métier** (posé par s22) : le rôle global dépanneur n'est membre d'aucun domaine ; toute lecture ou écriture de donnée métier lui est refusée, y compris dans les stories livrées après s22.

Décisions humaines du 2026-12-03 (revue des stories) : fréquences de rappel fermées ; marquage payé annulable et tracé ; l'agent modifie les clients ; le comptable marque payé et annule ce marquage ; commission sur le HT au taux de l'émission ; rappel de commande compté depuis la dernière commande, le dernier rappel ou la création du client ; retrait d'un membre et révocation d'invitation ajoutés ; mot de passe oublié ajouté au PRD avant la mise en production.

Décisions humaines du 2026-12-04 (seconde revue) : retrait d'un membre et révocation d'invitation inscrits au PRD ; e-mail et téléphone de contact du domaine ; une commande annulée ne compte pas pour le rappel de commande ; historique des rappels sur la page de modification du client (fiche client en lecture : future intent, hors V1) ; taux de commission obligatoire à l'invitation d'un agent, modifiable ensuite ; commissions d'un agent retiré toujours visibles du vigneron ; intervalle de relance entre 1 et 30 jours.

Décisions humaines du 2026-12-04 (troisième revue) : taux de TVA par vin, 20 % par défaut, TVA à 0 avec la mention d'exonération du domaine si elle est renseignée ; délai de paiement à 30 jours par défaut ; une relance ou un rappel en échec ne compte pas comme envoyé et est retenté au passage suivant ; « chaque mois » = même jour du mois suivant ; annuler une commande facturée est interdit ; les factures d'agent émises avant s18 prennent le taux actuel de l'agent.

Décision humaine du 2026-12-06 : la facturation électronique (obligation d'émission des PME au 1er septembre 2027) entre dans le périmètre, hors lot initial. Le domaine se raccorde, avec son propre compte, à une plateforme agréée (PA) existante, derrière un adaptateur ; une seule PA branchée en V1, choisie en research (s19 à s21). s07 est conservé : après septembre 2027, l'e-mail est une copie pour information.

Décisions humaines du 2026-12-06 (revue des stories) : une fois « encaissée » transmis à la PA, l'annulation du marquage payé est refusée dans PifCash, la correction se fait directement sur la PA ; une facture marquée payée une seule fois n'envoie « encaissée » qu'une fois ; une facture refusée par le client n'est plus relancée automatiquement et son statut « refusée » est visible dans la liste des factures, le vigneron traite le litige lui-même ; une facture émise avant le raccordement à la PA n'est pas transmise (obligation à partir du 1er septembre 2027 seulement) ; « la PA de son choix » se lit « la PA retenue en V1 » ; un rejet au dépôt (s20) n'est pas le statut de cycle de vie « rejetée » (s21) ; les dépendances de s19 sont réduites à s05 et s13 : le refus par défaut posé par s01 couvre les autres rôles, s13 fournit les membres à refuser (AC6) ; la décision du 2026-12-04 sur le taux des factures d'agent émises avant s18 est remplacée : ce cas ne doit pas arriver, s18 étant livrée en production avec s13 et s14 (lot 3 d'un bloc) ; s18 AC2 le couvre quand même par sécurité (précision du 2026-12-09).

Décision humaine du 2026-12-09 : un rôle global « dépanneur » (s22), hors domaines, dépanne les comptes sans lire de donnée métier (RGPD) ; usurpation d'identité désactivée ; double authentification exigée ; changement de l'e-mail d'un compte exclu en V1 ; diagnostic des bugs par le suivi d'erreurs (docs/choix.md, Autorisation).

Décision humaine du 2026-12-09 (droits par rôle, docs/choix.md fait foi, le PRD est aligné) : un client est rattaché à un agent ou est un client direct du domaine, visible seulement du vigneron et du comptable ; un client créé par un agent lui est rattaché ; le vigneron rattache, détache ou réaffecte un client ; un agent ne voit et ne modifie que ses clients, et ne voit que les commandes et factures de ses clients, quel que soit l'auteur de la saisie ; un agent émet la facture des commandes de ses clients ; la commission suit le client : l'agent rattaché au client à l'émission est figé sur la facture avec son taux, un changement de rattachement ne modifie pas les factures émises ; le comptable voit clients, commandes et factures du domaine sans les modifier, marque payé, annule ce marquage et exporte, sans accès au catalogue ; toute vérification porte sur le domaine de l'objet, qui doit être le domaine actif. Remplace la décision du 2026-12-03 « l'agent modifie les clients » (tous les clients du domaine).

Décisions humaines du 2026-12-10 (e-mails, RGPD ; docs/choix.md, E-mails) : vérification de l'adresse à l'inscription (s23, lot initial), compte non vérifié purgé à 7 jours ; suppression de compte (s24) refusée au vigneron tant que son domaine est ouvert, fermeture du domaine par une story dédiée (s25) ; factures conservées 10 ans, même après la suppression d'un compte ou la fermeture du domaine ; l'e-mail de l'agent est figé sur la facture et la commission, « compte supprimé » remplace l'auteur ailleurs ; après la fermeture, le vigneron récupère ses factures par l'export proposé avant, plus dans l'application ; sauvegardes conservées 30 jours ; le restaurateur peut se désabonner des rappels de commande (et seulement d'eux), aucun rôle ne peut les réactiver à sa place ; un rebond signalé par Resend passe l'envoi en « non délivré » et suspend les relances de la facture jusqu'à la modification de l'e-mail de facturation du client ; le comptable ne voit ni l'historique des rappels de commande ni l'état « désabonné » sur la page client, mais voit les relances d'impayés sur la page de la facture ; s23 remplace le test gelé de s01 AC1 (ouverture de session après l'inscription).

Décisions humaines du 2026-12-10 (troisième revue) : le compte dépanneur se supprime par une commande serveur (s22 AC12) ; un compte sans domaine n'accède qu'à une page « aucun domaine » et à ses paramètres (s17 AC8) ; le lot initial est ouvert aux utilisateurs d'un bloc (docs/lots.md) ; la fréquence d'un client désabonné reste modifiable et s'applique s'il se réabonne ; l'e-mail de contact du domaine est obligatoire ; un rappel « non délivré » suspend les rappels du client jusqu'au changement de son e-mail de facturation, comme s11 ; l'inscription avec une adresse déjà prise donne la même réponse qu'une inscription valide et prévient le titulaire par e-mail (s23 AC9, qui remplace s01 AC2).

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
- s23 (vérification de l'adresse) remplace l'ouverture de session de AC1 par l'envoi d'un lien de vérification, et le refus visible de AC2 par une réponse identique à une inscription valide (s23 AC9) ; s01 livre AC1 et AC2 tels quels. Le lot initial n'est ouvert aux utilisateurs qu'une fois s23 livrée (docs/lots.md).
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
- Préparer le futur rôle agent (s14) : il lira ce catalogue sans pouvoir modifier prix ni stock. Le comptable n'y aura aucun accès (s15).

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
- Un client appartient au domaine. Le rattachement à un agent arrive avec s14 ; sans agent, c'est un client direct du domaine, visible du vigneron et du comptable seulement (décision du 2026-12-09).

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
- L'auteur (compte) est stocké sur la commande, pour l'affichage. Une commande appartient à l'agent rattaché à son client, pas à son auteur : c'est le client qui donne l'accès (s14) et la commission (s18).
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
- [ ] AC5 — L'e-mail de contact du domaine est obligatoire : il vaut l'e-mail du compte du vigneron à la création du domaine ; le vigneron le modifie, mais un e-mail vide ou invalide est refusé avec un message, sans rien persister. Le téléphone de contact est facultatif.

### Dependencies
s01-signup-domain

### Agentic notes
- La liste exacte des mentions obligatoires est à vérifier en research sur une source officielle (service-public.fr / entreprendre.service-public.fr, Code de commerce L441-9) — la liste ci-dessus est un point de départ, pas une vérité.
- Plafond 60 jours : limite légale B2B générale en France (à confirmer en research). Les « échéances se règlent » (PRD) : c'est ce réglage.
- L'indemnité forfaitaire de recouvrement (40 €) est une mention fixe, pas un réglage.
- Le contact du domaine (AC5) est repris dans les rappels de commande (s12), et son e-mail sert de `reply-to` aux e-mails envoyés au nom du domaine (docs/choix.md, E-mails). Ce n'est pas une mention légale. E-mail obligatoire (décision du 2026-12-10) : la valeur par défaut garantit qu'il existe toujours, sans bloquer l'émission de factures. Si s05 est livrée après la création de domaines, une migration les renseigne avec l'e-mail du vigneron.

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
- [ ] AC6 — Le PDF d'une facture se télécharge depuis la page de la facture, uniquement par un membre autorisé du domaine.
- [ ] AC7 — Les totaux de la facture appliquent le taux de TVA de chaque vin au moment de l'émission ; si le domaine a renseigné une mention d'exonération de TVA, la TVA de la facture vaut 0 et la mention figure sur le PDF.
- [ ] AC8 — L'annulation d'une commande « facturée » est refusée et le stock ne change pas.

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
- [ ] AC2 — Chaque envoi est inscrit dans l'historique des envois de la facture (type « facture », destinataire, date, statut accepté/échec/non délivré).
- [ ] AC3 — Un échec du service d'e-mail n'annule pas l'émission : la facture reste émise, l'envoi est marqué en échec et le vigneron peut renvoyer l'e-mail de facture depuis la page de la facture.
- [ ] AC4 — L'historique des envois est visible sur la page de la facture.
- [ ] AC5 — Quand Resend signale un rebond (`email.bounced`) sur un e-mail de facture, l'envoi passe de « accepté » à « non délivré », avec la date et la raison renvoyée, visibles sur la page de la facture.
- [ ] AC6 — Une notification de Resend à la signature absente ou invalide est refusée sans rien modifier ; une notification qui désigne un envoi inconnu ne modifie rien ; la même notification reçue deux fois ne change le statut qu'une fois.
- [ ] AC7 — Le vigneron renvoie l'e-mail d'un envoi « non délivré » depuis la page de la facture, comme après un échec (AC3).

### Dependencies
s06-issue-invoice

### Agentic notes
- Risque (4) : première intégration externe. Service d'e-mail transactionnel choisi par `/ztp-architect` (budget de quelques euros/mois, UE de préférence). Clé d'API uniquement en variable d'environnement, jamais versionnée.
- Délivrabilité : domaine d'envoi avec SPF, DKIM, DMARC — prérequis de déploiement (docs/deployment.md), pas du code. En test, adaptateur d'e-mail factice ; aucun envoi réel.
- L'historique des envois est la source du critère de succès « chaque facture en retard a reçu au moins une relance » : il sera réutilisé par s11 et s12, le concevoir générique (type d'envoi, cible).
- Envoi hors de la transaction d'émission (AC3) ; pas d'en-tête injectable depuis les données client.
- L'adaptateur d'e-mail est réutilisé par s08 (mot de passe oublié) et s13 (invitations).
- AC5, AC6 (décision du 2026-12-10, docs/choix.md, Rebonds) : la route du webhook est exposée sur Internet ; signature vérifiée sur le corps brut (en-têtes `svix-*`), secret en variable d'environnement. L'envoi est retrouvé par l'identifiant d'e-mail de Resend conservé à l'envoi, jamais par un domaine lu dans la notification. Pas de détail d'erreur renvoyé. Le même webhook sert s11 et s12.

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
- s23 AC6 ajoute un effet : une réinitialisation réussie vaut vérification de l'adresse.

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

## Story s22-support-role — Dépannage des comptes sans accès aux données
Source: docs/prd.md

**As a** dépanneur (éditeur de PifCash) **I want** retrouver un compte, le bloquer ou le débloquer, couper ses sessions et lui renvoyer un lien de réinitialisation **so that** je dépanne un utilisateur en production sans lire ses données.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Le dépanneur retrouve un compte par son adresse e-mail exacte et ne voit que : e-mail, date de création, état (actif ou bloqué), nombre de sessions ouvertes, domaines dont il est membre avec son rôle. Aucune liste de tous les comptes n'est proposée.
- [ ] AC2 — Le dépanneur bloque un compte : ses sessions ouvertes sont invalidées (une requête avec une ancienne session est rejetée) et la connexion est ensuite refusée, même avec le bon mot de passe.
- [ ] AC3 — Le dépanneur débloque un compte bloqué : la connexion avec ses identifiants redevient possible.
- [ ] AC4 — Le dépanneur coupe toutes les sessions d'un compte sans le bloquer : les anciennes sessions sont rejetées, une nouvelle connexion réussit.
- [ ] AC5 — Le dépanneur déclenche l'envoi d'un lien de réinitialisation (s08) à l'adresse du compte ; il ne voit ni le lien ni le jeton, et ne peut ni fixer le mot de passe ni modifier l'e-mail du compte (requêtes refusées côté serveur).
- [ ] AC6 — Toute lecture de donnée métier par le dépanneur est refusée côté serveur (403), dans n'importe quel domaine : liste des clients, des commandes et des factures ; page existante de modification d'un client (s03, aucune fiche en lecture : hors PRD) et page d'une facture avec son PDF (s06, s07), demandées directement par l'identifiant de l'objet. Une écriture représentative (création d'un client dans un domaine existant) est refusée de même et ne persiste rien.
- [ ] AC7 — L'usurpation d'identité est refusée : une demande d'ouverture de session au nom d'un autre compte, faite par le dépanneur, est refusée côté serveur et n'ouvre aucune session.
- [ ] AC8 — Le compte dépanneur est créé par une commande sur le serveur, sans domaine ni appartenance ; la commande refuse un compte déjà membre d'un domaine, et aucune action de l'application n'attribue le rôle dépanneur. Les actions du dépanneur sont refusées côté serveur à tout autre compte : vigneron, et agent ou comptable (appartenances créées en fixture, ces rôles n'existant dans le produit qu'à partir de s13).
- [ ] AC9 — Chaque action du dépanneur (recherche, blocage, déblocage, coupure des sessions, envoi du lien) est inscrite dans un journal : action, auteur, compte visé, date ; le journal ne contient aucune donnée métier.
- [ ] AC10 — À sa première connexion, le dépanneur est conduit à activer la double authentification (enrôlement TOTP, codes de secours remis une fois) ; tant qu'elle n'est pas active, toutes ses actions de dépannage sont refusées côté serveur. Une fois active, sa connexion exige le second facteur en plus du mot de passe, et une connexion sans second facteur valide n'ouvre aucune session.
- [ ] AC11 — Un dépanneur ne peut agir ni sur son propre compte ni sur un autre compte dépanneur : blocage, déblocage, coupure des sessions et envoi du lien sont refusés côté serveur.
- [ ] AC12 — Un compte dépanneur est supprimé par une commande sur le serveur : ses sessions sont invalidées, et la base ne contient plus son e-mail, le hachage de son mot de passe ni ses données de double authentification ; le journal (AC9) garde ses actions, sans son e-mail. La commande refuse un compte qui n'est pas dépanneur.

### Dependencies
s01-signup-domain, s03-clients, s04-orders, s06-issue-invoice, s08-password-reset, s09-payment-tracking

### Agentic notes
- Risque (4) : rôle avec des privilèges sur tous les comptes, exposé sur Internet. Une permission de trop donne la prise de contrôle d'un compte ou les données de tous les domaines.
- Mise en œuvre décidée dans docs/choix.md (Autorisation) : rôle global du plugin admin de Better Auth, porté par le compte, avec des rôles personnalisés. Le dépanneur reçoit seulement `user: list, get, ban` et `session: list, revoke` ; jamais `impersonate`, `impersonate-admins`, `set-password`, `set-email`, `set-phone`, `set-role`, `create`, `update`, `delete`. Vérifier la liste sur la doc du plugin à la version installée.
- Exception voulue à s01 (« rôle sur l'appartenance, pas sur le compte ») : le rôle global ne donne aucun droit métier. Le contrôle de la couche service (appartenance au domaine de l'objet) refuse le dépanneur sans code dédié ; AC6 vérifie que ça tient.
- AC5 : `set-password` et `set-email` sont exclus, car les deux reviennent à prendre le contrôle du compte, donc à une usurpation déguisée. Le changement d'e-mail d'un compte est hors V1 (décision du 2026-12-09).
- AC7 : tester l'endpoint d'usurpation lui-même, pas l'absence de bouton.
- Le compte dépanneur, existant ou créé ensuite par la commande de AC8, est vérifié d'office : critère porté par s23 AC8, livrée après.
- AC10 : plugin two-factor de Better Auth (TOTP). D'après sa doc actuelle, la 2FA est activée par l'utilisateur lui-même (`twoFactorEnabled`) et le plugin n'offre pas d'obligation par rôle : l'obligation se contrôle côté serveur, sur chaque action du dépanneur. Côté prudent, à fixer en plan : pas d'appareil de confiance pour le dépanneur (`trustDevice`, 30 jours par défaut), codes de secours stockés chiffrés, verrouillage après échecs du second facteur (`accountLockout`). Revérifier ces options à la version installée.
- « Débloquer » = lever un blocage posé par le dépanneur. Si s01 pose un verrouillage par compte après des échecs de connexion, vérifier en research s'il faut aussi le lever ici.
- AC1 : recherche par e-mail exact (minimisation RGPD).
- Diagnostic par Sentry (docs/choix.md) : aucune donnée métier dans les événements. C'est la configuration de la fondation, pas de cette story.
- L'acceptation d'une invitation par le compte dépanneur est refusée : critère porté par s17 AC7.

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
- [ ] AC7 — Une relance signalée comme rebond par Resend passe en « non délivré » dans l'historique de la facture (mécanisme de s07 AC5).
- [ ] AC8 — Après un rebond sur un envoi de la facture (e-mail de facture de s07 ou relance), les relances automatiques de cette facture sont suspendues : la tâche ne lui envoie plus rien, et la page de la facture affiche la suspension avec la date du rebond.
- [ ] AC9 — La suspension est levée quand l'e-mail de facturation du client est modifié (s03 AC4) après le rebond : si la facture est toujours en retard, la relance suivante part à la nouvelle adresse, au passage suivant de la tâche. Une modification du client qui ne change pas l'e-mail de facturation ne lève pas la suspension.

### Dependencies
s07-send-invoice-email, s09-payment-tracking

### Agentic notes
- Risque (4) : c'est l'hypothèse du produit. Mécanisme de tâche planifiée choisi par `/ztp-architect` (cron, worker, file) ; le concevoir réutilisable par s12.
- Idempotence (AC4) : décider à partir des envois acceptés de l'historique, pas d'un drapeau en mémoire ; seuls les envois acceptés comptent pour AC1 et AC2 (AC6). Horloge injectable pour les tests.
- Une facture dont le marquage payé a été annulé (s09 AC4) redevient « en retard » et reprend ses relances au rythme de AC2, calculé depuis sa dernière relance.
- La tâche parcourt tous les domaines mais chaque relance reste dans son domaine (pas de mélange d'expéditeur/données).
- Texte fixe, pas de modèle éditable (PRD hors périmètre).
- AC8, AC9 (décision du 2026-12-10) : suspension dérivée, pas stockée en double : un rebond plus récent que la dernière modification de l'e-mail de facturation du client. Conserver la date de cette modification. Une facture suspendue garde son statut de paiement (« en retard » possible) ; seul l'envoi s'arrête, comme pour une facture refusée (s21 AC8).

---

## Story s23-verify-email — Vérification de l'adresse e-mail à l'inscription
Source: docs/prd.md

**As a** vigneron **I want** confirmer mon adresse e-mail à l'inscription **so that** personne ne crée un compte avec une adresse qui n'est pas la sienne, et que les e-mails du compte (réinitialisation, notifications) arrivent au bon destinataire.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Une inscription valide (s01 AC1) crée le compte et le domaine, envoie un lien de vérification à l'adresse saisie et n'ouvre pas de session ; la page invite à consulter sa boîte. Ce comportement remplace l'ouverture de session de s01 AC1.
- [ ] AC2 — Tant que l'adresse n'est pas vérifiée, la connexion avec les bons identifiants est refusée avec un message qui propose de renvoyer le lien ; avec des identifiants invalides, le message reste celui de s01 AC4.
- [ ] AC3 — Un lien valide marque l'adresse comme vérifiée ; la connexion avec les identifiants du compte réussit ensuite.
- [ ] AC4 — Un lien déjà utilisé, expiré (au-delà de la durée de validité fixée en plan, 24 heures au plus) ou au jeton altéré est refusé avec un même message, qui propose de recevoir un nouveau lien.
- [ ] AC5 — Une demande de renvoi du lien affiche la même réponse que l'adresse soit inscrite ou non ; un lien ne part qu'à un compte inscrit et non vérifié.
- [ ] AC6 — Une réinitialisation de mot de passe réussie (s08 AC2) marque l'adresse du compte comme vérifiée.
- [ ] AC7 — Un compte dont l'adresse n'est pas vérifiée 7 jours après l'inscription est supprimé avec son domaine par la tâche quotidienne ; l'adresse est ensuite acceptée par une nouvelle inscription. La tâche ne supprime jamais un compte vérifié, un compte dépanneur, ni un compte membre d'un domaine qui a au moins une facture.
- [ ] AC8 — À la livraison de s23, les comptes existants (créés par s01 sans vérification, et le compte dépanneur) sont marqués vérifiés : ils se connectent comme avant et la purge (AC7) ne les touche pas. Après la livraison, la commande de création du compte dépanneur (s22 AC8) crée un compte vérifié : il se connecte sans lien de vérification.
- [ ] AC9 — Une inscription avec une adresse déjà utilisée par un compte affiche la même réponse qu'une inscription valide (AC1), ne crée ni compte ni domaine et ne modifie pas le compte existant ; un e-mail au texte fixe prévient le titulaire de l'adresse qu'une inscription a été tentée, sans lien qui agisse sur son compte. Ce comportement remplace le refus visible de s01 AC2.

### Dependencies
s01-signup-domain, s07-send-invoice-email, s08-password-reset, s11-overdue-reminders, s22-support-role

### Agentic notes
- Risque (4) : sécurité (jeton, énumération de comptes). Better Auth fournit la vérification (`emailVerification`, `emailAndPassword.requireEmailVerification`) : vérifier les options et leur comportement à la version installée, notamment la durée du jeton (`expiresIn`, 1 h par défaut d'après la doc actuelle) et l'envoi à la connexion (`sendOnSignIn`).
- AC2 : révéler « adresse non vérifiée » n'est acceptable qu'avec le bon mot de passe ; sans lui, rien ne distingue un compte non vérifié d'un compte inexistant.
- AC5 : pas d'énumération, y compris par le temps de réponse (envoi asynchrone ou temps homogène, comme s08 AC1). Limiter les demandes par adresse et par IP.
- AC6 : vérifier en research si Better Auth le fait déjà ; sinon, le poser dans le parcours de s08.
- AC7 (décision du 2026-12-10) : sans purge, une inscription jamais vérifiée bloquerait l'adresse de son vrai titulaire (s01 AC2) ; c'est aussi de la minimisation RGPD. Un compte non vérifié n'a jamais pu se connecter, donc son domaine n'a ni client ni facture : la suppression ne touche aucune donnée à archiver. Réutilise la tâche quotidienne de s11 ; horloge injectable pour les tests.
- Les comptes invités sont vérifiés d'office : s13 AC9.
- AC1 remplace le comportement de s01 AC1 après l'inscription (décision du 2026-12-10) : le test gelé de s01 AC1 sur l'ouverture de session est remplacé par celui de s23 AC1, dans le commit de tests d'acceptation de s23. s01 ne peut pas porter la vérification elle-même : le module e-mail n'arrive qu'avec s07.
- À voir en research (AC6, AC7, AC9) : si un tiers s'est inscrit avec l'adresse d'un autre sans la vérifier, le vrai titulaire reçoit l'avertissement de AC9 et peut passer par le mot de passe oublié ; AC6 vérifie alors l'adresse et lui donne le compte et le domaine créés par le tiers. Décider si c'est acceptable (domaine vide, puisqu'un compte non vérifié ne s'est jamais connecté) ou s'il faut autre chose, et adapter le texte de l'e-mail de AC9 pour orienter le titulaire.
- AC9 (décision du 2026-12-10) : pas d'énumération à l'inscription, y compris par le temps de réponse. Vérifier en research ce que Better Auth fait nativement quand une adresse existe déjà et que la vérification est exigée (réponse, e-mail éventuel, option dédiée) ; ne rien supposer. Le test gelé de s01 AC2 est remplacé, comme pour AC1. Limiter les tentatives par IP : sinon l'e-mail de AC9 devient un moyen d'inonder une boîte.
- AC8 : migration de données (une seule fois), pas une règle permanente. Prémisse de la note sur AC7 vraie seulement grâce à AC8 et aux exclusions de AC7.
- Texte d'e-mail fixe (PRD : pas de modèle éditable).

---

## Story s12-order-reminders — Rappels de commande automatiques
Source: docs/prd.md

**As a** vigneron **I want** que chaque restaurant reçoive un rappel de commande selon sa fréquence **so that** il recommande sans que j'aie à le solliciter.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Un client dont la fréquence n'est pas « aucune » reçoit un e-mail de rappel au texte fixe (nom du domaine, e-mail et téléphone de contact du domaine saisis en s05) dès que la période de sa fréquence est écoulée depuis la plus récente de ces dates : sa dernière commande non annulée, son dernier rappel, ou à défaut des deux sa date de création.
- [ ] AC2 — Un client à la fréquence « aucune » ne reçoit aucun rappel.
- [ ] AC3 — Deux exécutions de la tâche le même jour n'envoient pas deux fois le même rappel ; un rappel en échec est inscrit en échec, ne compte pas comme dernier rappel et est retenté au passage suivant.
- [ ] AC4 — Chaque rappel est inscrit dans l'historique des envois du client (type « rappel de commande »), visible sur sa page de modification.
- [ ] AC5 — Un changement de fréquence s'applique à partir du prochain passage de la tâche.
- [ ] AC6 — « Chaque mois » signifie le même jour du mois suivant (mois calendaire ; un jour absent du mois tombe sur son dernier jour).
- [ ] AC7 — Chaque rappel contient un lien de désabonnement propre au client et les en-têtes de désabonnement en un clic (`List-Unsubscribe`, `List-Unsubscribe-Post`, RFC 8058) ; les e-mails de facture (s07) et de relance (s11) n'en portent pas.
- [ ] AC8 — Depuis le lien, le restaurateur, sans compte, confirme le désabonnement sur une page : le client ne reçoit plus aucun rappel de commande, mais continue de recevoir factures et relances. Ouvrir le lien sans confirmer ne change rien ; la demande en un clic envoyée par la messagerie (POST) désabonne directement.
- [ ] AC9 — Le désabonnement est inscrit dans l'historique des envois du client avec sa date ; la page de modification du client affiche « désabonné des rappels », et la réactivation des rappels par le vigneron est refusée côté serveur (pour l'agent : s14 AC2). Modifier la fréquence d'un client désabonné reste permis : la nouvelle fréquence est enregistrée, aucun rappel ne part, et elle s'applique s'il se réabonne (AC10).
- [ ] AC10 — Depuis la même page de lien, le restaurateur annule son désabonnement : les rappels reprennent à la fréquence enregistrée, à partir du prochain passage de la tâche.
- [ ] AC11 — Un lien au jeton inconnu ou altéré affiche une page neutre : rien n'est modifié, ni le domaine ni le client ne sont révélés.
- [ ] AC12 — Un rappel signalé comme rebond par Resend passe en « non délivré » dans l'historique des envois du client (mécanisme de s07 AC5).
- [ ] AC13 — Après un rappel « non délivré », les rappels de ce client sont suspendus : la tâche ne lui envoie plus rien, et sa page de modification affiche la suspension avec la date du rebond. La suspension est levée quand l'e-mail de facturation du client est modifié après le rebond ; une modification qui ne change pas cet e-mail ne la lève pas.

### Dependencies
s03-clients, s05-domain-legal-info, s11-overdue-reminders

### Agentic notes
- Réutiliser le mécanisme de tâche planifiée et l'historique des envois de s11, pas un second système.
- AC1, exemple : client créé le 1er, fréquence hebdomadaire, sans commande → rappel le 8 ; s'il commande le 5, prochain rappel le 12. Une commande annulée (s04 AC4) ne compte pas.
- Pas de fiche client en lecture : l'historique s'affiche sur la page de modification existante (s03). La fiche client avec historique des rappels et des commandes est une future intent, hors V1.
- Désabonnement décidé le 2026-12-10 (docs/choix.md, E-mails) : le rappel reste un e-mail transactionnel, mais le restaurateur peut l'arrêter, et lui seul peut le réactiver (AC9, AC10). Jeton aléatoire cryptographique par client, stocké haché, sans expiration ; la page publique ne révèle rien sans jeton valide et ne modifie rien sur un simple GET (les antivirus de messagerie suivent les liens).
- Risque (4) : page publique sans authentification, protégée par un jeton (décision du 2026-12-10 : 3 → 4).
- Le désabonnement porte sur le client dans son domaine, pas sur l'adresse : un même e-mail chez un autre client ou un autre domaine n'est pas touché.
- AC13 (décision du 2026-12-10) : même logique que s11 AC8, AC9 ; suspension dérivée (rebond plus récent que la dernière modification de l'e-mail de facturation), pas stockée en double. Une fois levée, le rappel suivant suit AC1.
- Volume : 13 critères pour un 4. Surveiller le budget de tests (25) au plan ; si le plan dépasse, découper le désabonnement (AC7 à AC11) en story à part plutôt que tasser les tests.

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
- [ ] AC9 — Un compte créé depuis une invitation (AC2) a son adresse vérifiée d'office (s23) : il se connecte ensuite sans lien de vérification.

### Dependencies
s01-signup-domain, s08-password-reset, s23-verify-email

### Agentic notes
- AC9 : l'invitation, envoyée à cette adresse, a prouvé l'accès à la boîte.
- Risque (4) : sécurité. Réutiliser le mécanisme de jeton de s08 (aléatoire cryptographique, stocké haché, usage unique, expiration, comparaison en temps constant). Ne jamais logger le jeton.
- Cette story livre l'écran des invitations (liste en attente + révocation) ; la liste des membres actifs et leur retrait arrivent avec s16.
- Le membre rejoint avec son rôle, mais tant que s14/s15 ne sont pas livrées, le refus par défaut lui interdit toute action métier : c'est attendu, pas un bug.
- Invitation d'une adresse ayant déjà un compte : traitée par s17, pas ici (ici, refuser proprement ou renvoyer vers la connexion, selon le plan).
- Réutilise l'adaptateur d'e-mail de s07.
- AC8 : le taux appartient à l'appartenance agent ↔ domaine (un agent multicartes a un taux par domaine), pas au compte. Il est utilisé par s18 pour calculer les commissions et modifiable par le vigneron en s18. Il n'est pas exposé à l'agent avant s18.

---

## Story s14-agent-role — Droits de l'agent commercial et rattachement des clients
Source: docs/prd.md

**As a** agent commercial **I want** consulter le catalogue, gérer mes clients, saisir leurs commandes et émettre leurs factures **so that** je vends pour le domaine sans voir ni toucher ce qui ne me revient pas.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Un agent consulte le catalogue du domaine (vins, prix, stock) mais toute modification de prix, de stock ou de vin est refusée côté serveur.
- [ ] AC2 — Un client créé par un agent lui est rattaché. Un agent voit et modifie uniquement les clients qui lui sont rattachés (coordonnées, e-mail de facturation, fréquence de rappel) ; la lecture ou la modification d'un client direct du domaine ou du client d'un autre agent est refusée côté serveur, y compris par requête directe. Comme pour le vigneron (s12 AC9), un agent ne peut pas réactiver les rappels d'un de ses clients désabonné, mais peut en modifier la fréquence.
- [ ] AC3 — Un agent crée une commande pour un de ses clients ; le stock est décompté comme pour le vigneron. Une commande pour un client qui ne lui est pas rattaché est refusée.
- [ ] AC4 — Une commande appartient à l'agent rattaché à son client, quel que soit l'auteur de la saisie : la liste des commandes de l'agent contient celles de ses clients, y compris celles saisies par le vigneron, et aucune autre ; l'émission de la facture d'une autre commande, désignée par son identifiant, est refusée côté serveur.
- [ ] AC5 — Un agent émet la facture d'une commande de ses clients (mêmes règles que s06) et consulte les factures de ses clients avec leur PDF ; la page ou le PDF de toute autre facture, demandés par son identifiant, sont refusés côté serveur.
- [ ] AC6 — Un agent ne peut ni marquer une facture payée ni annuler ce marquage, ni exporter, ni gérer les invitations, les rattachements ou les informations du domaine.
- [ ] AC7 — Le vigneron rattache un client direct à un agent du domaine, le détache (il redevient client direct) ou le passe à un autre agent du domaine ; dès sa requête suivante, l'agent précédent n'a plus accès au client, à ses commandes ni à ses factures, et le nouvel agent y a accès.
- [ ] AC8 — Chaque facture fige à son émission l'agent rattaché au client, son e-mail et son taux de commission dans le domaine (aucun pour un client direct), et affiche l'agent sur sa page ; un changement de rattachement ultérieur (AC7) ne modifie ni l'agent ni le taux des factures déjà émises.
- [ ] AC9 — Le rattachement d'un client (AC7) est refusé côté serveur si le compte visé n'est pas membre du domaine avec le rôle agent : comptable du domaine, agent d'un autre domaine ou agent retiré (appartenance supprimée en fixture, le retrait arrivant avec s16) ; le client garde son rattachement précédent.

### Dependencies
s04-orders, s06-issue-invoice, s09-payment-tracking, s10-invoice-export, s12-order-reminders, s13-invite-member

### Agentic notes
- Risque (4) : faille d'autorisation. Les droits se testent sur les actions serveur (requête directe), pas sur la présence d'un bouton. Un test par critère, chacun sur une action représentative, plus la revue du tableau des droits.
- Écrire la matrice rôle × action une seule fois (un endroit), consultée par chaque action. Vérifications dans l'ordre de docs/choix.md (Autorisation) : domaine de l'objet = domaine actif et appartenance, rôle, puis rattachement de l'objet à l'agent.
- Décision du 2026-12-09 : l'appartenance d'une commande ou d'une facture à un agent passe par le client, jamais par l'auteur de la saisie. L'accès suit le rattachement actuel du client (AC7) ; l'agent figé sur la facture (AC8) sert à la commission (s18), pas à l'accès.
- Conserver l'auteur de la dernière modification d'un client est recommandé (un e-mail de facturation modifié change la destination des factures), sans en faire un critère.
- Annulation d'une commande par l'agent : non prévue (refusée par défaut).
- Un client n'est rattaché qu'à un agent membre du domaine : au retrait d'un agent, ses clients redeviennent clients directs (s16 AC6).
- AC8 : l'e-mail de l'agent est figé (décision du 2026-12-10) pour que le vigneron sache à qui il doit une commission même après la suppression du compte de l'agent (s24 AC5).

---

## Story s15-accountant-role — Droits du comptable
Source: docs/prd.md

**As a** comptable **I want** consulter les clients, commandes et factures du domaine, exporter les factures et en suivre le paiement **so that** je tiens la facturation sans toucher aux ventes.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Un comptable consulte la liste des factures du domaine et télécharge leurs PDF.
- [ ] AC2 — Un comptable exporte les factures d'une période, avec le même contenu que l'export du vigneron.
- [ ] AC3 — Un comptable marque une facture payée et annule un marquage payé, avec les mêmes règles et le même historique que le vigneron (s09).
- [ ] AC4 — Un comptable consulte la liste des clients, la page existante de modification d'un client (s03), en lecture seule, sans historique des commandes ni fiche en lecture (hors PRD), et sans historique des rappels de commande, ni état « désabonné des rappels », ni suspension des rappels (s12 AC9, AC13), et la liste des commandes du domaine, clients directs et clients d'agents compris ; la création ou la modification d'un client, la création d'une commande et l'annulation d'une commande désignée par son identifiant sont refusées côté serveur. Sur la page d'une facture, il voit l'historique des envois, relances d'impayés comprises (s07, s11).
- [ ] AC5 — Un comptable n'a aucun accès au catalogue des vins : lecture comme écriture sont refusées côté serveur.
- [ ] AC6 — Un comptable ne peut ni émettre une facture, ni gérer les invitations, les rattachements de clients ou les informations du domaine.

### Dependencies
s10-invoice-export, s11-overdue-reminders, s12-order-reminders, s13-invite-member, s14-agent-role

### Agentic notes
- Étend la matrice rôle × action posée par s14 ; aucun nouveau mécanisme.
- AC5 : l'export et les factures lisent les lignes figées de la facture, et la commande affiche ses propres lignes : ni l'un ni l'autre ne lit le catalogue (docs/choix.md).
- L'historique de paiement (s09 AC5) indique l'auteur : vigneron ou comptable.
- AC4 (décision du 2026-12-10) : le suivi des rappels de commande et du désabonnement relève de la vente, pas de la comptabilité ; les relances d'impayés, elles, sont visibles sur la facture. Ne pas transmettre ces données au comptable dans la réponse serveur, pas seulement les masquer à l'écran.

---

## Story s16-members-list — Membres du domaine
Source: docs/prd.md

**As a** vigneron **I want** voir les membres de mon domaine et retirer l'accès de l'un d'eux **so that** je contrôle qui travaille sur mon domaine.

### Complexity
3

### Acceptance criteria
- [ ] AC1 — Le vigneron voit la liste des membres actifs du domaine (e-mail, rôle).
- [ ] AC2 — Le vigneron retire un agent : l'agent, qui pouvait créer une commande avant le retrait, voit ses requêtes suivantes sur ce domaine refusées ; les commandes qu'il a saisies gardent leur auteur.
- [ ] AC3 — Le vigneron retire un comptable : le comptable, qui pouvait consulter les factures avant le retrait, voit ses requêtes suivantes sur ce domaine refusées.
- [ ] AC4 — Le vigneron ne peut pas être retiré du domaine.
- [ ] AC5 — Seul un vigneron du domaine peut voir la liste des membres ou retirer un membre.
- [ ] AC6 — Au retrait d'un agent, ses clients redeviennent clients directs du domaine : une facture émise ensuite pour l'un d'eux ne porte aucun agent figé, et l'agent réinvité plus tard (appartenance recréée en fixture) ne retrouve aucun de ces clients ; les factures déjà émises gardent l'agent et le taux figés (s14 AC8).

### Dependencies
s13-invite-member, s14-agent-role, s15-accountant-role

### Agentic notes
- Le retrait supprime l'appartenance, pas le compte (l'agent peut avoir d'autres domaines, s17).
- AC6 (décision du 2026-12-09) : le détachement se fait dans la même transaction que la suppression de l'appartenance, pour qu'aucune facture ne fige un agent qui n'est plus membre.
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
- [ ] AC7 — Un compte dépanneur (s22) qui ouvre un lien d'invitation valide ne peut pas l'accepter : la demande est refusée côté serveur et aucune appartenance n'est créée.
- [ ] AC8 — Un compte connecté sans aucune appartenance (retiré de tous ses domaines par s16, ou plus tard vigneron d'un domaine fermé par s25), hors compte dépanneur, arrive sur une page « aucun domaine » qui ne propose que la déconnexion, puis, à partir de s24, l'accès aux paramètres de son compte (suppression du compte, s24 AC1) ; toute requête métier est refusée côté serveur.

### Dependencies
s13-invite-member, s14-agent-role, s16-members-list, s22-support-role

### Agentic notes
- Risque (4) : isolation multi-tenant pour un utilisateur légitime de plusieurs domaines. Le domaine actif est vérifié côté serveur à chaque requête contre les appartenances du compte ; ne jamais faire confiance à un identifiant de domaine envoyé par le client sans ce contrôle.
- AC4 : pour un objet désigné par son identifiant, le serveur lit le domaine de l'objet et le compare au domaine actif (docs/choix.md, Vérifications n° 1) ; les listes, elles, se filtrent par le domaine actif.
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
- [ ] AC2 — Chaque facture dont le client est rattaché à un agent à l'émission porte une commission pour cet agent (l'agent figé, s14 AC8) = total HT × taux figé sur la facture (s14 AC8), arrondie au centime, quel que soit l'auteur de la commande (vigneron ou agent). Par sécurité, une facture d'agent émise avant la livraison de s18 (cas qui ne doit pas arriver, le lot 3 étant livré d'un bloc) reçoit aussi sa commission, calculée sur l'agent et le taux figés par s14 AC8.
- [ ] AC3 — La commission est « en attente » tant que la facture n'est pas payée et devient « due » quand elle est marquée payée.
- [ ] AC4 — L'annulation du marquage payé d'une facture repasse sa commission « en attente ».
- [ ] AC5 — Un changement de taux ne modifie pas les commissions des factures déjà émises.
- [ ] AC6 — Un agent voit uniquement ses commissions du domaine actif, celles des factures où il est l'agent figé (numéro, montants, statut, total dû) ; le vigneron voit celles de tous les agents de son domaine.
- [ ] AC7 — Une facture d'un client direct (sans agent rattaché à l'émission) ne génère aucune commission, même si la commande a été saisie par un agent ; un changement de rattachement du client après l'émission ne déplace pas la commission.
- [ ] AC8 — Les commissions d'un agent retiré du domaine (s16) restent visibles du vigneron, avec leur statut et leur total dû.
- [ ] AC9 — Un agent qui n'a plus un client (détaché ou réaffecté, s14 AC7) voit toujours ses commissions sur les factures de ce client émises avant : numéro de facture, montant HT, taux, statut payé ; l'accès au détail de ces factures et aux données du client lui est refusé côté serveur.

### Dependencies
s09-payment-tracking, s13-invite-member, s14-agent-role, s16-members-list, s17-multi-domain

### Agentic notes
- Assiette HT et taux figé à l'émission (AC2, AC5) : décisions humaines du 2026-12-03. La commission suit le client, pas l'auteur de la saisie (décision du 2026-12-09).
- Pas d'agent sans taux (s13 AC8, décision du 2026-12-04).
- Factures d'agent émises avant s18 : cas qui ne doit pas arriver, s18 étant livrée en production avec s13 et s14 (lot 3 d'un bloc, voir docs/lots.md). AC2 le couvre quand même par sécurité : ces factures portent déjà l'agent et le taux figés (s14 AC8), s18 leur calcule leur commission comme aux autres, sans relire l'appartenance.
- AC8 : le retrait supprime l'appartenance ; le taux figé et la commission sont donc portés par la facture, pas relus sur l'appartenance.
- Statut de la commission dérivé du statut de paiement de la facture (AC3, AC4), pas stocké en double.
- Calcul en centimes, arrondi explicite (demi au supérieur, à fixer en plan) ; jamais de flottant.
- L'outil ne verse rien (PRD hors périmètre) : pas de statut « versée ».
- AC9 (décision du 2026-12-09) : la vue des commissions lit les données figées sur la facture (numéro, HT, taux, statut), jamais la facture complète ni le client ; l'accès aux factures suit le rattachement actuel du client (s14).

---

## Story s24-delete-account — Suppression de son compte (droit à l'effacement)
Source: docs/prd.md

**As a** utilisateur (agent, comptable, ou vigneron dont le domaine est fermé) **I want** supprimer mon compte **so that** mes données personnelles sont effacées (RGPD, droit à l'effacement).

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Un utilisateur connecté supprime son compte depuis ses paramètres en ressaisissant son mot de passe : le compte est supprimé, toutes ses sessions sont invalidées (une requête avec une ancienne session est rejetée) et un e-mail de confirmation au texte fixe part à son adresse. Avec un mot de passe faux, la demande est refusée et rien n'est supprimé.
- [ ] AC2 — Après la suppression, la connexion avec les anciens identifiants est refusée avec le message de s01 AC4 ; l'adresse est ensuite acceptée par une nouvelle inscription (s01) ou une invitation (s13).
- [ ] AC3 — Les appartenances du compte sont supprimées dans tous ses domaines, avec les effets d'un retrait (s16 AC2, AC3, AC6) : ses clients redeviennent clients directs, les factures déjà émises gardent l'agent et le taux figés.
- [ ] AC4 — Les factures émises restent intactes (données figées, PDF, historique des envois) et visibles des membres qui y ont droit.
- [ ] AC5 — Les commissions d'un agent supprimé restent visibles du vigneron (s18 AC8), avec leur statut et leur total dû ; l'agent y est désigné par l'e-mail figé sur la facture à l'émission (s14 AC8).
- [ ] AC6 — Partout où le compte supprimé apparaissait comme auteur (commande, s04 ; marquage payé et annulation, s09 AC5), il est désigné par « compte supprimé ».
- [ ] AC7 — Un vigneron ne peut pas supprimer son compte tant que son domaine est ouvert : la demande est refusée côté serveur avec un message indiquant que le domaine doit d'abord être fermé, et rien n'est supprimé.
- [ ] AC8 — Un compte dépanneur (s22) ne peut pas se supprimer depuis l'application : la demande est refusée côté serveur. Une demande de suppression d'un autre compte faite par le dépanneur est refusée côté serveur et ne supprime rien.
- [ ] AC9 — Après la suppression, la base ne contient plus l'e-mail du compte (hors l'e-mail figé de AC5), ni le hachage de son mot de passe, ni ses sessions, ni ses données de double authentification.

### Dependencies
s13-invite-member, s16-members-list, s17-multi-domain, s18-commissions, s22-support-role

### Agentic notes
- Risque (4) : RGPD et sécurité. Une suppression partielle laisse des données personnelles ; une suppression trop large détruit des factures que le domaine doit conserver 10 ans (obligation comptable, décision du 2026-12-10).
- Better Auth fournit `deleteUser` (ressaisie du mot de passe, ou confirmation par e-mail) : vérifier ses options et ses hooks à la version installée. AC3, AC6 et AC7 se font dans la même transaction que la suppression, ou dans un hook qui peut l'empêcher.
- AC5, AC6 (décision du 2026-12-10) : l'e-mail figé de l'agent est conservé parce que le vigneron peut encore lui devoir une commission ; ailleurs, l'auteur est anonymisé. Aucune clé étrangère ne doit bloquer la suppression ni effacer en cascade une facture.
- Le journal du dépanneur (s22 AC9) garde l'identifiant du compte visé, sans son e-mail : à confirmer en plan.
- Les sauvegardes chiffrées gardent les données jusqu'à leur rotation, 30 jours (docs/choix.md, Sauvegardes).
- Le compte dépanneur se supprime par une commande sur le serveur (s22 AC12).
- Un compte sans domaine atteint ses paramètres depuis la page « aucun domaine » (s17 AC8).

---

## Story s25-close-domain — Fermeture du domaine par le vigneron
Source: docs/prd.md

**As a** vigneron **I want** fermer mon domaine **so that** ses données sont effacées, hors les factures que la loi m'oblige à conserver, et que je puisse ensuite supprimer mon compte.

### Complexity
4

### Acceptance criteria
- [ ] AC1 — Avant la confirmation, la page de fermeture propose l'export des factures (s10) sur toute la durée du domaine et indique que les factures ne seront plus accessibles dans l'application après la fermeture.
- [ ] AC2 — Le vigneron ferme son domaine en ressaisissant son mot de passe et le nom exact du domaine ; un mot de passe faux ou un nom différent est refusé et rien ne change.
- [ ] AC3 — Après la fermeture, toute requête sur ce domaine est refusée côté serveur à tous ses anciens membres (vigneron, agents, comptables), y compris sur une session déjà ouverte ; le domaine n'est plus proposé au choix du domaine actif (s17) ; les invitations en attente sont révoquées et leur lien est refusé.
- [ ] AC4 — Le catalogue, les clients et l'historique de leurs envois (rappels, désabonnements), les commandes, les informations du domaine (s05), les appartenances, les invitations (en attente ou révoquées) et les jetons de désabonnement (s12) du domaine sont supprimés.
- [ ] AC5 — Les factures du domaine (données figées, PDF, historique des envois, commissions) sont conservées, inaccessibles dans l'application à tout rôle, dépanneur compris ; la tâche quotidienne supprime chacune 10 ans après sa date d'émission.
- [ ] AC6 — Après la fermeture, plus aucun e-mail ne part pour ce domaine : ni relance (s11), ni rappel de commande (s12). Les envois vers la PA d'un domaine fermé sont couverts par s20 AC9 et s21 AC10, livrées après.
- [ ] AC7 — Après la fermeture, le vigneron sans autre domaine arrive sur la page « aucun domaine » (s17 AC8) et peut supprimer son compte depuis ses paramètres (s24 AC7 ne le bloque plus) ; ses appartenances dans d'autres domaines (s17) ne changent pas.
- [ ] AC8 — Seul le vigneron du domaine peut le fermer : la demande d'un agent, d'un comptable ou du dépanneur est refusée côté serveur.

### Dependencies
s10-invoice-export, s12-order-reminders, s16-members-list, s17-multi-domain, s24-delete-account

### Agentic notes
- Risque (4) : suppression massive et irréversible, RGPD et obligation comptable. Une erreur efface des factures à conserver, ou laisse des données personnelles de restaurateurs.
- AC5 (décisions du 2026-12-10) : factures conservées 10 ans ; le vigneron les récupère par l'export de AC1, pas dans l'application, et l'archive ne sert qu'en cas de contrôle. Les données du client nécessaires à la facture sont celles figées à l'émission (s06), pas la fiche client supprimée.
- AC3 : l'état « fermé » est relu à chaque requête, comme le rôle (s16).
- AC5 : horloge injectable pour tester la purge à 10 ans ; réutilise la tâche quotidienne de s11. Point de départ des 10 ans (date d'émission ou clôture de l'exercice) non vérifié : à confirmer en research sur une source officielle (Code de commerce, impots.gouv.fr), et à corriger dans AC5 si besoin, côté prudent.
- L'accès à la PA est effacé à la fermeture : critère porté par s19 AC7, livrée après.
- Rouvrir un domaine fermé ou en créer un nouveau avec le même compte : hors périmètre (PRD).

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
- [ ] AC7 — La fermeture du domaine (s25) efface l'accès à la PA : après la fermeture, il n'est plus en base, ni chiffré ni en clair.

### Dependencies
s05-domain-legal-info, s13-invite-member, s25-close-domain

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
- [ ] AC9 — Pour un domaine fermé (s25), aucun dépôt ni aucune nouvelle tentative de dépôt ne part.

### Dependencies
s06-issue-invoice, s07-send-invoice-email, s11-overdue-reminders, s19-connect-pa, s25-close-domain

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
- [ ] AC10 — Pour un domaine fermé (s25), aucune transmission ni aucune nouvelle tentative de « encaissée » ne part.

### Dependencies
s09-payment-tracking, s13-invite-member, s14-agent-role, s15-accountant-role, s18-commissions, s20-transmit-e-invoice, s25-close-domain

### Agentic notes
- Risque (4) : service externe et idempotence dans les deux sens (statuts reçus, statut émis). Réception par appel entrant ou par interrogation périodique selon la PA (research) ; un appel entrant est une surface exposée sur Internet : authentification de la PA, contrôle du domaine, pas de détail d'erreur renvoyé.
- AC7 (décision du 2026-12-06) : modifie s09 AC4 et s15 AC3 pour les factures dont « encaissée » est parti. Tant que la transmission est en échec, l'annulation reste possible et plus aucune tentative ne doit partir ensuite. Le cas d'une transmission dont la réponse est perdue (issue inconnue) se fixe en plan, du côté prudent.
- AC8 (décision du 2026-12-06) : modifie le comportement de s11. La facture garde son statut de paiement (« en retard » possible) ; seul l'envoi de relances s'arrête. Le vigneron traite le litige lui-même.
- Frontière avec s20 : un rejet au dépôt est la réponse de la PA au dépôt (s20 AC6, historique des envois) ; « rejetée » ici est un statut de cycle de vie reçu après un dépôt accepté. AC9 les montre tous deux dans la liste.
- À vérifier en research : les statuts obligatoires pour une vente de biens (le caractère obligatoire de « encaissée » pourrait dépendre du régime de TVA : non vérifié).
- Le statut de paiement reste celui de s09 : les statuts PA ne marquent jamais une facture payée, et les commissions (s18) n'en dépendent pas.
- Réutiliser l'historique des envois et la tâche planifiée existants ; horloge injectable pour les tests.
