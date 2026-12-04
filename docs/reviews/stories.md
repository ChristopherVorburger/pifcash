# Revue des stories — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md`. Aucune intent liée. Chaque problème est classé : critical / major / minor.

Sources revues :
- `docs/prd.md` au commit `cbbf715` (main).
- `docs/stories.md` au commit `cbbf715` (main), avec les décisions humaines du 2026-12-03 et du 2026-12-04 (seconde et troisième revue).

Aucune intent n'est liée : toutes les stories ont pour source `docs/prd.md`, et il ne manque aucune source. `docs/brief.md` n'a servi que de contexte et ne compte pas comme périmètre.

## Couverture du périmètre
| Fonctionnalité du PRD (In scope, 15 lignes) | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | ✅ |
| Mot de passe oublié (lien par e-mail) | s08-password-reset | ✅ |
| Catalogue : vins, prix, stock | s02-catalog | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients (et s14 AC2 pour l'agent) | ✅ |
| Commandes saisies par le vigneron ou un agent, attribuées à l'auteur, décompte du stock | s04-orders, s14 AC3 | ✅ |
| Facture PDF (mentions légales, numérotation continue) envoyée par e-mail | s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email | ✅ |
| Suivi du paiement : échéance, payée, annulation du marquage, en retard | s09-payment-tracking (et s15 AC3 pour le comptable) | ✅ |
| Relances automatiques des impayés | s11-overdue-reminders | ✅ |
| Rappels de commande automatiques, fréquence par client | s03 AC3, s12-order-reminders | ✅ |
| Export des factures par le vigneron ou le comptable | s10-invoice-export, s15 AC2 | ✅ |
| Invitations par e-mail (nouveau compte ou compte existant) | s13-invite-member, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'une invitation | s16-members-list, s13 AC6 | ✅ |
| Rôles par domaine (vigneron, agent, comptable) côté serveur | s01 (refus par défaut), s14-agent-role, s15-accountant-role | ✅ |
| Agent multi-domaines, domaine actif vérifié | s17-multi-domain | ✅ |
| Commissions : taux unique par agent, obligatoire à l'invitation, dues au paiement | s13 AC8, s18-commissions | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » du PRD est livrée par au moins une story.
- [x] Sans objet : aucune intent n'est liée, donc il n'y a aucune source tracker à vérifier.

## Périmètre
- [x] Aucune exclusion du PRD n'est levée. Il n'y a pas d'intent, mais aucune n'est nécessaire. Exclusions vérifiées :
  - aucun versement aux agents, et pas de statut « versée » (s18) ;
  - taux de commission unique par agent ;
  - pas de paiement en ligne ni de paiement partiel ;
  - pas d'avoir : s06 AC8 interdit d'annuler une commande facturée ;
  - pas de Factur-X ;
  - pas de compte restaurateur ;
  - textes d'e-mail fixes : seuls l'intervalle de relance et le délai de paiement se règlent ;
  - pas d'import ;
  - pas de SMS ;
  - français et euro uniquement.
- [x] Aucune story ne dépasse le périmètre. Un point limite est noté en minor : l'historique des rappels sur la page client (s12 AC4).

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout. Aucune n'est une couche technique : le mécanisme de jeton, l'adaptateur d'e-mail et la tâche planifiée sont livrés dans la story qui en a besoin.
- [x] Chaque critère d'acceptation peut devenir un test. Quelques ambiguïtés sont notées en minor.
- [x] Les notes agentiques sont présentes et utiles : pièges de concurrence, sécurité des jetons, injection CSV, horloge injectée, immuabilité.
- [x] Chaque story a une complexité, aucune ne vaut 5, et chaque 4 énonce son risque (s07, s11, s12, s13, s14, s17). La ligne facture du PRD, cotée 4, est découpée en s06 (3) et s07 (4).

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable de haut en bas, sans cycle ni référence vers une story plus tardive. Chaque dépendance déclarée pointe vers une story antérieure. Les références à des stories ultérieures (s14, s17, s18) n'apparaissent que dans les notes, comme usages futurs, jamais comme prérequis.
- [x] Les ids s01 à s18 sont bien formés (`s<number>-<slug>`) et uniques.
- [x] Aucun chevauchement. La ligne « Gestion des membres » est répartie explicitement : révocation d'invitation dans s13 AC6, liste et retrait dans s16. L'annulation de commande est aussi répartie : s04 AC4 annule une commande non facturée, s06 AC8 refuse une commande facturée.

## Constats
- minor — s12-order-reminders (AC4) / périmètre : l'historique des rappels est affiché sur la page de modification du client. Le PRD exclut la « fiche client en lecture avec l'historique des rappels et des commandes ». La décision humaine du 2026-12-04 trace bien la distinction, mais seulement dans l'en-tête de `docs/stories.md`. Le tableau In scope du PRD ne mentionne pas cet historique côté client, alors que le retrait d'un membre y a été inscrit. Il faudrait l'inscrire au PRD pour que la frontière avec l'exclusion soit lisible à la source.
- minor — s11-overdue-reminders (AC1) et s07 AC3 : le destinataire d'une relance ou d'un renvoi est ambigu. Rien ne dit si c'est l'e-mail de facturation actuel du client ou celui figé dans la facture à l'émission (s06 AC4, facture immuable). La note de s14 laisse penser que c'est l'adresse actuelle, sans le dire. C'est une décision produit (qui reçoit la relance) à trancher avant le test.
- minor — s02-catalog : trois imprécisions.
  - AC2 ne valide pas le taux de TVA (négatif, supérieur à 100, non numérique).
  - AC3 ne dit pas si le taux de TVA reste modifiable après la création, alors que AC1 le dit « modifiable ».
  - Dans AC4, « reste consultable » ne précise pas où : une vue des archivés, ou seulement les commandes et factures.
- minor — s13-invite-member : le cas d'une adresse déjà inscrite entre la livraison de s13 et celle de s17 est laissé au plan (« refuser proprement ou renvoyer vers la connexion »), sans critère. Le comportement de transition n'est donc pas figé par un test. s17 AC1 couvre le cas final.
- minor — s06-issue-invoice : les critères sont numérotés dans le désordre (AC1–AC5, AC7, AC8, AC6). C'est cosmétique. Garder les numéros tels quels, car d'autres stories y renvoient.
- minor — s06 / s07 : « la page de la facture » sert d'appui (s06 AC6, s07 AC3 et AC4), mais la liste des factures n'arrive qu'en s09. Aucun critère de s06 ne dit comment on atteint cette page avant s09, par exemple depuis la commande.
- minor — s01-signup-domain : la note dit qu'elle pose « les deux invariants transverses », alors que l'en-tête de `docs/stories.md` en liste trois (le troisième : français, euro, montants en centimes). C'est une incohérence de rédaction.

## Verdict
Max severity: minor
Stories ready: yes
