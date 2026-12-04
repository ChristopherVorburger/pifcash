# Revue des stories — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md` et aux intents acceptés liés. Chaque problème est classé : critical / major / minor.

Sources revues : `docs/prd.md` et `docs/stories.md` au commit `1659149` sur `main`. Aucun intent lié : chaque story a pour Source `docs/prd.md`. `docs/brief.md` n'a servi que de contexte. Aucune source inaccessible.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | OK |
| Mot de passe oublié, lien par e-mail | s08-password-reset | OK |
| Catalogue : vins, prix, stock | s02-catalog (lecture agent : s14 AC1) | OK |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients (agent : s14 AC2) | OK |
| Commandes du vigneron ou d'un agent, attribuées à leur auteur, décompte du stock | s04-orders, s14 AC3 | OK |
| Facture PDF (mentions légales, numérotation continue) envoyée par e-mail | s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email | OK |
| Suivi du paiement : échéance, marquer payée, annuler le marquage, en retard | s09-payment-tracking (comptable : s15 AC3) | OK |
| Relances automatiques des impayés | s11-overdue-reminders | OK |
| Rappels de commande selon une fréquence par client | s12-order-reminders (fréquence : s03 AC3) | OK |
| Export des factures par le vigneron ou le comptable | s10-invoice-export, s15 AC2 | OK |
| Invitations par e-mail, compte créé ou compte existant | s13-invite-member (nouveau compte), s17 AC1 (compte existant) | OK |
| Rôles par domaine (vigneron / agent / comptable), appliqués côté serveur | invariant de s01, s14-agent-role, s15-accountant-role | OK |
| Agent multi-domaines, domaine actif vérifié, données séparées | s17-multi-domain | OK |
| Commissions : taux unique par agent, dues après paiement, visibles par l'agent et le vigneron | s18-commissions | OK |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story (14 sur 14)
- [x] Intents : aucun lié, rien à vérifier

## Périmètre
- [x] Aucune exclusion du PRD n'est réintroduite. Les points proches des exclusions restent bien en dehors :
  - annulation d'une commande non facturée (s04) : ce n'est pas une annulation de facture ;
  - annulation d'un marquage payé (s09) : ajoutée au PRD ;
  - pas de statut « versée » sur les commissions ;
  - textes d'e-mail fixes ;
  - pas de paiement partiel.
- [ ] Aucune story ne dépasse le périmètre : **non**. s16 (retrait d'un membre) et s13 AC6 (révocation d'une invitation) ne figurent pas dans le PRD (voir Constats).

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, pas une couche technique. Limite acceptée pour s13 : le membre invité n'a aucun droit métier avant s14/s15. C'est documenté et voulu.
- [x] Chaque critère d'acceptation peut devenir un test. Restent quelques imprécisions mineures (voir Constats).
- [x] Notes agentiques présentes et utiles : pièges de concurrence, jetons, injection CSV, horloge injectable, isolation.
- [x] Complexité notée partout. Aucun 5. Chaque 4 (s07, s11, s12, s13, s14, s17) énonce son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable de haut en bas : aucun cycle, aucune référence vers une story planifiée plus tard. Les mentions de stories ultérieures dans les notes (s01→s08, s03→s12, s09→s11) sont des préparations, pas des dépendances.
- [x] Ids `s01` à `s18` bien formés, uniques, courts
- [x] Pas de chevauchement. Les extensions par rôle (s14 sur s03/s04, s15 sur s09/s10) et le partage s13/s17 entre « compte neuf » et « compte existant » sont nets.

## Constats

### Major
- **s16-members-list et s13-invite-member (AC6) — ajout au périmètre que le PRD ne reflète pas.**
  - Ce qui manque : le retrait d'un membre et la révocation d'une invitation ne figurent ni dans le tableau « In scope » ni ailleurs dans `docs/prd.md` au commit `1659149`.
  - Ce qui le contredit : la note de s16 affirme « Ajout au PRD validé par l'humain le 2026-12-03 », et l'en-tête des stories liste « retrait d'un membre et révocation d'invitation ajoutés ».
  - Pourquoi ce n'est pas un hors-périmètre caractérisé : le même commit a modifié le PRD pour les quatre autres décisions (mot de passe oublié, annulation du marquage payé, agent qui modifie les clients, comptable qui marque payé), mais pas pour celle-ci. Comme ça ne réintroduit aucune exclusion et que ça découle raisonnablement de « le vigneron administre tout », je le classe major et pas critical.
  - Conséquences : la ligne « Source: docs/prd.md » de s16 est inexacte, et le critère de succès « les 14 fonctionnalités » ne compte pas cette tranche.
  - À trancher par l'humain : ajouter ces deux capacités au PRD (une ligne dans « In scope », critère de succès à ajuster), ou retirer s16 et s13 AC6.

### Minor
- **s12-order-reminders (AC1)** — « contact du domaine » n'est défini par aucune story. s05 ne saisit qu'une adresse postale, pas d'e-mail ni de téléphone de contact. À préciser : l'e-mail du compte vigneron, ou un champ à ajouter en s05.
- **s12-order-reminders (AC1)** — on ne sait pas si une commande annulée (s04 AC4) remet le compteur à zéro comme « dernière commande ».
- **s12-order-reminders (AC4)** — « visible sur sa fiche » suppose une fiche client. s03 ne livre qu'une liste et un formulaire de modification.
- **s18-commissions (AC1/AC2)** — rien ne dit ce qui se passe pour un agent sans taux fixé au moment de l'émission (pas de commission, taux 0, ou émission bloquée). Le résultat attendu de AC2 reste ouvert dans ce cas.
- **s18-commissions (AC6)** — la visibilité, côté vigneron, des commissions d'un agent retiré par s16 n'est pas précisée.
- **s11-overdue-reminders (AC2)** — l'intervalle N réglable n'a pas de bornes (N ≥ 1 au moins), contrairement au délai de paiement de s05 AC3.
- **s07-send-invoice-email (AC3)** — « le relancer » est ambigu, parce que « relance » désigne ailleurs les rappels d'impayés (s11). « Renvoyer l'e-mail de facture » serait plus clair.
- **s06-issue-invoice (AC3)** — le critère renvoie à la liste « retenue en research ». La liste entre parenthèses suffit à écrire le test, mais la cible définitive dépend d'une phase ultérieure.

## Verdict
Le découpage couvre tout le périmètre du PRD, sans exclusion réintroduite, avec un ordre de dépendances sain et des 4 justifiés. Le seul défaut bloquant est la traçabilité de s16 et de s13 AC6 vers le PRD. Il se corrige d'une ligne dans `docs/prd.md`, ou en retirant ces deux éléments. Les points mineurs peuvent être précisés dans `docs/stories.md` ou laissés à la research de chaque story.

Max severity: major
Stories ready: no
