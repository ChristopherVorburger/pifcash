# Revue des stories — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md` et aux intents acceptées liées (il n'y en a aucune). Chaque problème est classé : critical / major / minor.

Sources revues :
- `docs/prd.md` au HEAD `eaffb62` (main).
- `docs/stories.md` au HEAD `eaffb62` (main), décisions humaines des 2026-12-03 et 2026-12-04 comprises (trois revues).
- `templates/stories-review-checklist.md`.
- Aucune intent : chaque story a pour source `docs/prd.md` et le dossier `docs/intents/` n'existe pas. Aucune source ne manque.
- La revue précédente (`docs/reviews/stories.md`, au commit `cbbf715`) a seulement servi à repérer ce qui a changé depuis. Pas de diff git entre `cbbf715` et `eaffb62` (pas d'outil shell) : l'état présent des fichiers a été jugé.

## Couverture du périmètre
| Fonctionnalité du PRD (In scope, 15 lignes) | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | ✅ |
| Mot de passe oublié (lien par e-mail) | s08-password-reset | ✅ |
| Catalogue : vins, prix, stock | s02-catalog | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients, s14 AC2 (agent) | ✅ |
| Commandes saisies par le vigneron ou un agent, attribuées à l'auteur, décompte du stock | s04-orders, s14 AC3 | ✅ |
| Facture PDF (mentions légales, numérotation continue) envoyée par e-mail | s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email | ✅ |
| Suivi du paiement : échéance, payée, annulation du marquage, en retard | s09-payment-tracking, s15 AC3 (comptable) | ✅ |
| Relances automatiques des impayés | s11-overdue-reminders | ✅ |
| Rappels de commande automatiques, fréquence par client | s03 AC3, s12-order-reminders | ✅ |
| Export des factures par le vigneron ou le comptable | s10-invoice-export, s15 AC2 | ✅ |
| Invitations par e-mail (nouveau compte ou compte existant) | s13-invite-member, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'une invitation | s16-members-list, s13 AC6 | ✅ |
| Rôles par domaine, appliqués côté serveur | s01 (refus par défaut), s14-agent-role, s15-accountant-role | ✅ |
| Agent multi-domaines, domaine actif vérifié | s17-multi-domain | ✅ |
| Commissions : taux unique, obligatoire à l'invitation, modifiable, dues au paiement, visibles de l'agent et du vigneron | s13 AC8, s18-commissions | ✅ |

Le critère de succès « chaque facture en retard a reçu au moins une relance, vérifiable dans l'historique des envois » est couvert par s07 AC2 et AC4, et par s11 AC5.

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » du PRD est livrée par au moins une story.
- [x] Sans objet : aucune intent n'est liée, donc aucune source tracker à vérifier.

## Périmètre
- [x] Aucune exclusion du PRD n'est levée. Vérifié :
  - aucun versement aux agents, pas de statut « versée » ;
  - taux de commission unique par agent ;
  - pas de paiement en ligne ni de paiement partiel ;
  - pas d'avoir : s06 AC8 interdit d'annuler une commande facturée ;
  - pas de Factur-X ;
  - pas de compte restaurateur ;
  - textes d'e-mail fixes : seuls le délai de paiement (s05 AC3), l'intervalle de relance (s11 AC2) et la fréquence de rappel (s03 AC3) se règlent ;
  - pas d'import, pas de SMS ;
  - français et euro uniquement.
- [x] Aucune story ne dépasse le périmètre. Un point limite reste, classé minor : l'historique des rappels affiché sur la page de modification du client (s12 AC4).

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout. Le mécanisme de jeton, l'adaptateur d'e-mail et la tâche planifiée naissent dans la story qui en a besoin. s05 livre une page utile : informations légales et signal de blocage de l'émission.
- [x] Chaque critère d'acceptation peut devenir un test. Quelques ambiguïtés sont notées en minor.
- [x] Les notes agentiques sont présentes et utiles : concurrence du stock et de la numérotation, sécurité des jetons, injection CSV, horloge injectée, immuabilité, isolation.
- [ ] Complexité : chaque story est notée et aucune ne vaut 5. Mais deux stories notées 4 n'énoncent pas de risque explicite (s01, s15), et la note de s12 dit « Risque (4) » alors que s12 est notée 3. Tout est en minor.

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable de haut en bas, sans cycle. Chaque dépendance déclarée pointe vers une story antérieure. Les mentions de stories ultérieures (s08, s14, s17, s18) ne figurent que dans les notes, comme usages futurs, jamais comme prérequis. Les dépendances indirectes tiennent, par exemple s12 → s04 via s11 → s09 → s06 → s04.
- [x] Les ids s01 à s18 sont bien formés (`s<number>-<slug>`) et uniques.
- [x] Aucun chevauchement. Les découpages sont explicites :
  - révocation d'invitation dans s13 AC6, liste des membres et retrait dans s16 ;
  - annulation d'une commande non facturée dans s04 AC4, refus pour une commande facturée dans s06 AC8 ;
  - actions du vigneron dans s09 et s10, mêmes actions étendues au comptable dans s15.

## Constats
- minor — s15-accountant-role : notée 4, mais aucun risque n'est énoncé. La note dit même « aucun nouveau mécanisme ». Il faut soit énoncer le risque (faille d'autorisation sur les factures et les paiements), soit revoir la note.
- minor — s01-signup-domain : notée 4 (3 dans le PRD), sans ligne de risque explicite. Les notes décrivent bien les enjeux de sécurité, mais elles ne disent pas pourquoi c'est un 4.
- minor — s12-order-reminders : notée 3, mais la note commence par « Risque (4) ». C'est incohérent.
- minor — s12-order-reminders (AC1) : le texte du rappel reprend l'e-mail et le téléphone de contact du domaine (s05 AC5). Ces champs sont facultatifs : la note de s05 précise que leur absence ne bloque pas les factures. Aucun critère ne dit ce qui se passe quand ils manquent (rappel envoyé sans contact, ou rappel bloqué).
- minor — s12 AC4 / périmètre : l'historique des rappels apparaît sur la page de modification du client. Le PRD exclut « la fiche client en lecture avec l'historique des rappels et des commandes ». La distinction n'est tracée que dans l'en-tête de `docs/stories.md` (décision du 2026-12-04), pas dans le PRD. Déjà relevé par la revue précédente, toujours ouvert.
- minor — s11 AC1 et s07 AC3 : le destinataire d'une relance ou d'un renvoi est ambigu. Rien ne dit si c'est l'e-mail de facturation actuel du client ou celui figé dans la facture (s06 AC4). Toujours ouvert.
- minor — s02-catalog : AC2 ne valide pas le taux de TVA (négatif, supérieur à 100). AC3 ne dit pas si le taux reste modifiable après la création. Dans AC4, « reste consultable » ne précise pas où. Toujours ouvert.
- minor — s13-invite-member : entre la livraison de s13 et celle de s17, le comportement pour une adresse déjà inscrite est laissé au plan, sans critère. Toujours ouvert.
- minor — s06-issue-invoice : les critères sont dans le désordre (AC1–AC5, AC7, AC8, AC6). Cosmétique ; garder les numéros, car d'autres stories y renvoient.
- minor — s06 / s07 : « la page de la facture » sert d'appui (s06 AC6, s07 AC3 et AC4), mais la liste des factures n'arrive qu'en s09. Aucun critère ne dit comment on atteint cette page avant s09. Toujours ouvert.
- minor — s01-signup-domain : la note dit qu'elle pose « les deux invariants transverses », alors que l'en-tête en liste trois. Toujours ouvert.

## Verdict
Max severity: minor
Stories ready: yes
