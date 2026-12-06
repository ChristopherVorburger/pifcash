# Revue des stories — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md` et aux intents acceptées liées (il n'y en a aucune). Chaque problème est classé : critical / major / minor.

Sources revues :
- `docs/prd.md` : état du working tree, avec des modifications non commitées par-dessus le HEAD `c7593b0` (main). La ligne « Facturation électronique » du tableau porte maintenant les décisions du 2026-12-06 : une PA « existante » sans « de son choix », « encaissée » au marquage payé, annulation sur la PA une fois « encaissée » transmis, plus de relance d'une facture refusée.
- `docs/stories.md` : état du working tree par-dessus `c7593b0`. Il inclut le nouvel en-tête « Décisions humaines du 2026-12-06 (revue des stories) », s20 AC8, s21 AC7 à AC9, ainsi que les dépendances complétées de s19, s20 et s21.
- `templates/stories-review-checklist.md`.
- Aucune intent : chaque story a pour source `docs/prd.md`, et `docs/intents/` n'existe pas. Le cadrage n'est pas terminé (ni `docs/architecture.md` ni story livrée), donc modifier directement le PRD reste légitime. Aucune source ne manque.
- La revue précédente (non commitée) n'a servi qu'à repérer les constats ouverts. Pas de diff git (pas d'outil shell) : l'état présent des fichiers a été jugé.

## Couverture du périmètre
| Fonctionnalité du PRD (In scope, 16 lignes) | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | ✅ |
| Mot de passe oublié (lien par e-mail) | s08-password-reset | ✅ |
| Catalogue : vins, prix, stock | s02-catalog | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients, s14 AC2 (agent) | ✅ |
| Commandes saisies par le vigneron ou un agent, attribuées à l'auteur, décompte du stock | s04-orders, s14 AC3 | ✅ |
| Facture PDF (mentions légales, numérotation continue) envoyée par e-mail | s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email | ✅ |
| Suivi du paiement : échéance, payée, annulation du marquage, en retard | s09-payment-tracking, s15 AC3 (comptable), s21 AC7 (limite après « encaissée ») | ✅ |
| Relances automatiques des impayés | s11-overdue-reminders, s21 AC8 (arrêt sur « refusée ») | ✅ |
| Rappels de commande automatiques, fréquence par client | s03 AC3, s12-order-reminders | ✅ |
| Export des factures par le vigneron ou le comptable | s10-invoice-export, s15 AC2 | ✅ |
| Invitations par e-mail (nouveau compte ou compte existant) | s13-invite-member, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'une invitation | s16-members-list, s13 AC6 | ✅ |
| Rôles par domaine, appliqués côté serveur | s01 (refus par défaut), s14-agent-role, s15-accountant-role | ✅ |
| Agent multi-domaines, domaine actif vérifié | s17-multi-domain | ✅ |
| Commissions : taux unique, obligatoire à l'invitation, modifiable, dues au paiement | s13 AC8, s18-commissions | ✅ |
| Facturation électronique (hors lot initial) : raccordement à une PA, transmission au format structuré, cycle de vie, « encaissée » au marquage payé, annulation sur la PA ensuite, plus de relance d'une facture refusée | s19-connect-pa, s20-transmit-e-invoice, s21-e-invoice-lifecycle (AC4, AC7, AC8) | ✅ |

D'autres promesses du PRD sont aussi couvertes :
- La facture reçue par le restaurateur via sa propre PA (Target users) : s20 AC1.
- La facture PDF par e-mail conservée comme copie pour information : s20 AC7.
- Le critère de succès « chaque facture en retard a reçu au moins une relance » : s07 AC2/AC4 et s11 AC5. L'exception d'une facture « refusée » (s21 AC8) est une décision humaine tracée dans le PRD.
- « 15 fonctionnalités du lot initial » : 16 lignes moins la facturation électronique, hors lot. C'est cohérent.

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » du PRD est livrée par au moins une story.
- [x] Sans objet : aucune intent n'est liée, donc aucune source tracker à vérifier.

## Périmètre
- [x] Modification d'une exclusion : l'exclusion de la facture électronique est remplacée par « Être soi-même plateforme agréée, ou brancher plus d'une PA en V1 ». La décision humaine du 2026-12-06 est tracée dans le PRD (ligne du tableau, contrainte réglementaire) et dans l'en-tête de `docs/stories.md`. Le cadrage est en cours, l'édition du PRD est donc légitime.
- [x] Aucune story ne dépasse le périmètre. Vérifié :
  - une seule PA en V1 (s19) ;
  - pas de compte PA créé par PifCash ;
  - pas d'avoir : la correction d'une facture refusée et celle d'un « encaissée » se font hors PifCash (s20, s21 AC7) ;
  - les statuts PA ne marquent jamais une facture payée ;
  - textes d'e-mail fixes ;
  - aucun versement, paiement en ligne, paiement partiel, compte restaurateur, import ni SMS.

  Le point limite sur l'historique des rappels (page de modification du client) reste en minor.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout. s19 livre un écran de raccordement vérifié et testable, sur le même schéma que s05. L'adaptateur PA naît dans s19 et grandit dans s20 et s21 : ce n'est pas une story « couche technique ».
- [x] Chaque critère peut devenir un test : adaptateur PA factice, validateur officiel du format pour s20 AC2, horloge injectable. Les nouveaux critères le sont aussi :
  - s20 AC8 (facture antérieure au raccordement) ;
  - s21 AC5 (un seul « encaissée » par marquage) ;
  - s21 AC7 (annulation refusée, sans effet sur la date, le statut et la commission) ;
  - s21 AC8 (plus de relance d'une facture « refusée ») ;
  - s21 AC9 (statuts visibles dans la liste).
- [x] Les notes agentiques sont présentes et utiles. La frontière entre s20 et s21 (rejet au dépôt ou statut de cycle de vie) est explicitée, et les modifications de s09, s11 et s15 par s21 sont nommées.
- [ ] Complexité :
  - Aucune story n'est notée 5, et la ligne 5 du PRD est découpée en s19, s20 et s21, notées 4.
  - Chaque 4 énonce son risque, sauf s01 (minor, toujours ouvert).

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable de haut en bas, sans cycle ni référence vers l'avant.
  - s19 dépend de s05 et s13.
  - s20 dépend de s06, s07, s11 et s19.
  - s21 dépend de s09, s13, s14, s15 et s20.
  - Quelques dépendances réelles restent non déclarées (voir les constats). Elles visent toutes des stories antérieures, donc l'ordre tient.
- [x] Les ids s01 à s21 sont bien formés (`s<number>-<slug>`) et uniques.
- [x] Pas de chevauchement. Les frontières sont explicites :
  - le dépôt et le rejet au dépôt dans s20, les statuts de cycle de vie et « encaissée » dans s21 ;
  - l'e-mail dans s07, le dépôt PA dans s20 ;
  - le raccordement dans s19.

## Suivi des constats de la revue précédente
- **Résolu — major s21 / s09 AC4** (annulation après « encaissée »). Tranché par la décision du 2026-12-06 : s21 AC7 refuse l'annulation une fois « encaissée » transmis, et s21 AC5 limite l'envoi à un seul « encaissée » par marquage. La règle est reprise dans le PRD.
- **Résolu — minor s19 / PRD** (« PA de son choix »). Le PRD dit maintenant « une plateforme agréée (PA) existante ». La note de s19 couvre le cas d'un compte ouvert chez une autre PA.
- **Résolu — minor dépendances s19 / s21 aux rôles.** s13, s14 et s15 sont déclarées pour s21 ; pour s19, seule s13 est gardée (décision humaine du 2026-12-06 : le refus par défaut de s01 suffit à AC6, s13 fournit les membres à refuser).
- **Résolu — minor dépendances s20 à s07 / s11.** Les deux sont déclarées.
- **Résolu en partie — minor s20, factures antérieures.** s20 AC8 couvre la facture émise avant le raccordement. Le cas d'une livraison en décalé reste ouvert (voir les constats).
- **Résolu — minor s20 AC6 / s21 « rejetée ».** La frontière est posée dans s20 AC6 et dans la note de s21, et AC9 affiche les deux.
- **Résolu — minor s21, relance d'une facture refusée.** s21 AC8.
- **Résolu en partie — minor s11 / s07, destinataire.** Le SIREN déposé par s20 est désormais celui figé à l'émission. La question de l'e-mail destinataire reste ouverte.
- **Toujours ouverts :**
  - s01 noté 4 sans ligne de risque ;
  - s01 « deux invariants » ;
  - s12, contact absent ;
  - s12 AC4, frontière avec l'exclusion ;
  - s02, taux de TVA ;
  - s13, adresse déjà inscrite ;
  - s06, ordre des critères ;
  - s06 / s07, page de la facture ;
  - process, modifications non commitées.

## Constats
- minor — s21-e-invoice-lifecycle (AC6, AC7) : la règle qui empêche l'incohérence tranchée le 2026-12-06 n'est écrite que dans une note : « tant que la transmission est en échec, l'annulation reste possible et plus aucune tentative ne doit partir ensuite ». Sans critère, une nouvelle tentative de AC6 pourrait transmettre « encaissée » pour une facture redevenue impayée. Il faut en faire un critère : annulation après un échec, puis aucune transmission au passage suivant. Il faut aussi rappeler que l'issue inconnue (réponse perdue) se fixe en plan.
- minor — s21-e-invoice-lifecycle : AC7 affirme que « sa commission (s18) ne change pas », mais s18-commissions n'est pas déclarée, ni directement ni par transitivité. Rien ne bloque, puisque s18 est antérieure, mais la liste des dépendances est incomplète.
- minor — s14-agent-role (AC5) : le critère teste le refus d'exporter (s10) et de marquer payée (s09) pour un agent, mais ni s09 ni s10 n'est dans les dépendances de s14. L'ordre de la liste tient (s09 et s10 précèdent s14), mais la dépendance réelle n'est pas déclarée.
- minor — s20 / s21, livraison en décalé : la facturation électronique est hors lot initial, donc le vigneron utilisera le produit pendant que s19, s20 puis s21 sortent. Deux cas ne sont couverts par aucun critère :
  - une facture émise par un domaine déjà raccordé (s19 livrée) avant la livraison de s20 ne sera jamais déposée, car AC1 ne joue qu'« à l'émission » et AC8 ne couvre que l'avant-raccordement ;
  - une facture déposée puis marquée payée avant la livraison de s21 n'enverra jamais « encaissée ».

  Il faut trancher : livrer s19 et s20 ensemble, n'ouvrir le raccordement qu'après s20, ou poser une note du type s18 « sans effet réel ».
- minor — s21 (AC8) : seul le statut « refusée » arrête les relances. Une facture au statut de cycle de vie « rejetée », ou dont le dépôt a été rejeté (s20 AC6), continue implicitement d'être relancée par s11. C'est sans doute voulu (l'e-mail est parti), mais ce n'est pas écrit. Une ligne suffit pour le confirmer.
- minor — s01-signup-domain : notée 4 (3 dans le PRD), sans ligne « Risque (4) » explicite dans les notes. Toujours ouvert.
- minor — s01-signup-domain : la note dit qu'elle pose « les deux invariants transverses », alors que l'en-tête en liste trois (le troisième : français, euro, centimes). Toujours ouvert.
- minor — s12-order-reminders (AC1) : le contact du domaine (s05 AC5) est facultatif, et aucun critère ne dit ce que contient le rappel quand il manque. Toujours ouvert.
- minor — s12 AC4 / périmètre : l'historique des rappels est affiché sur la page de modification du client, alors que le PRD exclut « la fiche client en lecture avec l'historique des rappels ». La distinction n'est tracée que dans `docs/stories.md` (décision du 2026-12-04), pas dans le PRD. Toujours ouvert.
- minor — s11 AC1 et s07 AC3 : le destinataire d'une relance ou d'un renvoi reste ambigu (e-mail de facturation actuel du client, ou celui figé dans la facture). Toujours ouvert. La partie SIREN est résolue par la note de s20.
- minor — s02-catalog : AC2 ne valide pas le taux de TVA. AC3 ne dit pas si le taux reste modifiable après la création, et AC4 ne dit pas où se consulte un vin archivé. Toujours ouvert.
- minor — s13-invite-member : entre s13 et s17, le comportement pour une adresse déjà inscrite est laissé au plan. Toujours ouvert.
- minor — s06-issue-invoice : les critères sont dans le désordre (AC1–AC5, AC7, AC8, AC6). Cosmétique ; garder les numéros. Toujours ouvert.
- minor — s06 / s07 : « la page de la facture » sert d'appui avant que la liste des factures n'arrive en s09. Toujours ouvert.
- minor — process : les modifications de `docs/prd.md`, `docs/stories.md` et `docs/reviews/stories.md` ne sont pas commitées. Elles doivent l'être sur `main` en fin de phase pour que les décisions du 2026-12-06 soient tracées dans git.

Aucun critical : le périmètre est couvert, aucune exclusion n'est réintroduite sans décision tracée, et l'ordre est exécutable. L'ancien major sur s21 est tranché et inscrit en critères. Les constats restants sont des précisions à apporter de préférence avant la `/ztp-research` des stories concernées (s20 et s21 surtout).

## Verdict
Max severity: minor
Stories ready: yes
