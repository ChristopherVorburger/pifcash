# Revue des stories — PifCash

> Relecture à froid de `docs/stories.md` contre `docs/prd.md`. Aucune intent n'est liée. Chaque problème est classé critical, major ou minor.

Sources relues : le working tree de `main` au commit 7d2d915, avec les modifications non commitées de `docs/prd.md`, `docs/stories.md`, `docs/choix.md`, `docs/lots.md` et `docs/chiffrage.md`. Ces fichiers ont été lus tels qu'ils sont sur le disque, pas dans un commit figé. Aucune intent n'est liée, donc il n'y a aucune source tracker à vérifier.

Le rapport précédent `docs/reviews/stories.md` a été relu pour suivre ses findings. Les décisions humaines déjà prises ne sont pas comptées comme findings :
- le recalcul à l'aveugle n'est pas refait et garde la mention « avant s22 » ;
- s14 et s22 restent notées 4, sans découpage ;
- il n'y a pas de page de détail d'une commande.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK? |
|---|---|---|
| Inscription, création du domaine, connexion | s01 | ✅ |
| Mot de passe oublié | s08 | ✅ |
| Dépannage des comptes : rôle global, 2FA, recherche, blocage et déblocage, coupure des sessions, lien de réinitialisation, aucune lecture métier, usurpation impossible | s22 AC1-AC11 (et s17 AC7) | ✅ |
| Catalogue : vins, prix, stock | s02 | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence ; client rattaché à un agent ou client direct | s03, s14 AC2/AC7 | ✅ |
| Commandes : auteur conservé, appartenance à l'agent du client, décompte du stock | s04, s14 AC3/AC4 | ✅ |
| Facture PDF (mentions légales, numérotation continue) envoyée par e-mail | s05, s06, s07 | ✅ |
| Suivi du paiement : échéance, marquer payée, annuler le marquage, en retard | s09 | ✅ |
| Relances automatiques des impayés | s11 | ✅ |
| Rappels de commande selon la fréquence | s12 | ✅ |
| Export par le vigneron et par le comptable | s10, s15 AC2 | ✅ |
| Invitations : nouveau compte ou compte existant | s13, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'invitation | s16, s13 AC6 | ✅ |
| Rôles par domaine : rattacher, détacher, réaffecter ; agent limité à ses clients, quel que soit l'auteur de la saisie ; comptable en lecture sans catalogue ; vérification sur le domaine de l'objet | invariants (s01), s14, s15, s17 AC4 | ✅ |
| Agent multi-domaines | s17 | ✅ |
| Commissions : taux obligatoire à l'invitation puis modifiable, agent et taux figés à l'émission, due une fois payée, visibles par l'agent et par le vigneron | s13 AC8, s14 AC8, s18 | ✅ |
| Facturation électronique : raccordement, dépôt, cycle de vie, « encaissée », plus de relance d'une facture refusée, annulation sur la PA | s19, s20, s21 (AC4, AC7, AC8) | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » du PRD est livrée par au moins une story (17 lignes sur 17).
- [x] Intents liées acceptées et couvertes, sources tracker vérifiées : sans objet, aucune intent.

## Périmètre
- [x] Aucune exclusion du PRD n'est levée, donc aucune intent n'est nécessaire.
  - Rien n'est versé aux agents, il n'y a pas de statut « versée » (s18).
  - Pas d'avoir : s06 AC8 interdit d'annuler une commande facturée.
  - Une seule PA (s19).
  - Le dépanneur ne peut pas changer l'e-mail d'un compte (s22 AC5).
  - Pas de fiche client en lecture : l'historique s'affiche sur la page de modification (s12 AC4).
  - Les textes d'e-mail sont fixes.
- [x] Aucune story ne sort du périmètre.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, pas une couche technique.
- [x] Chaque critère d'acceptation peut devenir un test. Réserve : quelques clauses ne se testent qu'avec une fonction livrée plus tard (findings 1 et 2).
- [x] Les notes agentiques sont présentes et utiles.
- [x] La complexité est notée partout et aucun 5 ne reste entier : le 5 du PRD est découpé en s19, s20 et s21, notées 4. Chaque 4 écrit son risque (s01, s06, s07, s08, s11, s13, s14, s17, s19, s20, s21, s22).

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas. Il n'y a aucun cycle, et chaque dépendance déclarée pointe vers une story placée plus haut dans le fichier (s22 est rangée entre s09 et s10, s17 dépend de s22). Il reste deux références en avant dans des AC (findings 1 et 2).
- [x] Les ids sont bien formés, uniques et stables : 22 ids `s<number>-<slug>`, sans doublon.
- [x] Pas de recoupement entre stories. Il reste une redondance interne à s16 (finding 4).

## Suivi du rapport précédent
1. **(minor) Commissions des factures émises avant s18 : résolu.** s18 AC2 couvre maintenant ces factures à partir de l'agent et du taux figés (s14 AC8). La formulation qui reste incohérente est traitée au finding 3.
2. **(minor) s14 AC8 et s16 AC6 dépendaient de fonctions livrées plus tard : résolu.**
   - s14 AC8 se limite au changement de rattachement, livré par s14 AC7.
   - s16 AC6 écrit « ne porte aucun agent figé ».
3. **(minor) Détail d'une commande livré par aucune story : résolu.**
   - s22 AC6 vise maintenant les listes, la page d'un client et la page d'une facture avec son PDF.
   - s14 AC4 vise l'émission de la facture d'une commande désignée par son identifiant.
   - s15 AC4 vise l'annulation d'une commande désignée par son identifiant.
   - Ce sont des actions qui existent.
4. **(minor) s18 absente des dépendances de s21 : résolu.**
5. **(minor) s14 et s22, deux 4 chargés : tranché par décision humaine.** Ce n'est pas compté comme finding.
6. **(minor) Invariant d'isolation qui pouvait se lire comme une interdiction des listes : résolu.**
   - L'en-tête distingue l'objet désigné par son identifiant et la liste filtrée par le domaine actif.
   - La note de s17 sur AC4 est alignée.

## Findings
1. **minor — s16-members-list AC6 : « l'agent réinvité plus tard ne retrouve aucun de ces clients » se teste seulement avec une fonction de s17, qui vient après s16.**
   - Le retrait supprime l'appartenance, pas le compte (note de s16). Réinviter cet agent revient donc à inviter une adresse qui a déjà un compte.
   - Ce cas est livré par s17 AC1. La note de s13 le dit : « traitée par s17, pas ici ».
   - Or s17 dépend de s16. En s16, cette clause ne se teste qu'avec une appartenance créée en fixture.
   - Le fond de l'AC (les clients redeviennent clients directs, aucune facture ne fige l'agent) reste testable en s16.
   - Correctif au choix : préciser « appartenance recréée en fixture », comme le fait s22 AC8, ou déplacer la clause dans s17.

2. **minor — s14-agent-role AC6 et s15-accountant-role AC6 : « gérer les membres » renvoie à une fonction livrée plus tard.**
   - La liste des membres et le retrait arrivent avec s16, qui dépend de s14 et de s15. En s14 et s15, il n'y a aucune action « membres » à refuser.
   - Le refus est déjà porté au bon endroit par s16 AC5.
   - Point lié : s14 AC6 refuse l'export à l'agent, mais s10 n'est pas déclarée parmi ses dépendances. L'ordre reste bon (s10 vient avant s14), il manque seulement la déclaration.
   - Correctif : retirer « les membres » de ces deux AC, ou écrire que la clause est vérifiée par s16 AC5 ; ajouter s10 aux dépendances de s14.

3. **minor — En-tête, note de s18 et `docs/lots.md` : trois formulations se contredisent sur les factures d'agent émises avant s18.**

   | Source | Ce qu'elle dit |
   |---|---|
   | En-tête, décision du 2026-12-06 (revue des stories) | « ce cas n'existe plus, s18 étant livrée avec s13 et s14 » |
   | Note de s18 | « s13 à s17 peuvent partir en production avant s18 », et s18 AC2 traite ce cas |
   | `docs/lots.md` | le lot 3 « part en production d'un bloc » |

   - Sur le fond, c'est sans risque : s18 AC2 garantit la commission quel que soit l'ordre des déploiements.
   - Le texte, lui, est contradictoire, et un agent de research ou de plan peut le lire de deux façons.
   - `docs/lots.md` liste aussi les dépendances du lot 4 sans s18 (« s21 → s13, s14, s15 »). L'ordre n'en souffre pas, puisque s18 est dans le lot 3.
   - Correctif : aligner l'en-tête ou la note de s18 sur une seule version, et compléter la ligne du lot 4 dans `docs/lots.md`.

4. **minor — s16-members-list : AC2 et AC6 répètent la même clause.**
   - Les deux disent que les factures déjà émises gardent l'agent figé (s14 AC8).
   - Ce n'est qu'une redondance de formulation, mais elle risque d'entraîner deux tests pour une seule règle.
   - Correctif : garder cette clause dans AC6 seulement.

## Verdict
- Les 17 lignes du périmètre du PRD sont couvertes et rien ne sort du périmètre.
- Il n'y a ni cycle, ni id en double, ni 5 non découpé, et chaque 4 écrit son risque.
- Les 6 findings du rapport précédent sont résolus ou tranchés par l'humain.
- Il reste 4 minors : deux références en avant dans des AC, une incohérence de texte sur s18 et une redondance. Aucun ne touche le lot initial.
- Ils gagneraient à être corrigés avant `/ztp-research` sur s14, s15, s16 et s18.

Max severity: minor
Stories ready: yes
