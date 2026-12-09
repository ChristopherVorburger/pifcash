# Revue des stories — PifCash

> Relecture à froid de `docs/stories.md` contre `docs/prd.md`. Aucune intent n'est liée. Chaque problème est classé critical, major ou minor.

Sources relues : `main` au commit 25ef17c, avec les modifications non commitées de `docs/stories.md` et `docs/lots.md`, lues sur le disque :
- `docs/prd.md`
- `docs/stories.md`
- `docs/lots.md`
- `docs/choix.md` (fait foi pour l'autorisation)
- `docs/chiffrage.md`
- `docs/reviews/stories.md` (rapport précédent)

Aucune intent n'est liée, donc il n'y a aucune source tracker à vérifier.

Décisions humaines déjà prises, non comptées comme findings :
- le recalcul à l'aveugle reste tel quel, avec « avant s22 » ;
- s14 et s22 restent notées 4 ;
- il n'y a pas de page de détail d'une commande ;
- le lot 3 part d'un bloc, et s18 AC2 sert de filet.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK? |
|---|---|---|
| Inscription, création du domaine, connexion | s01 | ✅ |
| Mot de passe oublié | s08 | ✅ |
| Dépannage des comptes : rôle global, 2FA, recherche, blocage et déblocage, coupure des sessions, lien de réinitialisation, aucune lecture métier, usurpation impossible | s22 AC1-AC11, s17 AC7 | ✅ |
| Catalogue : vins, prix, stock | s02 | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence ; client d'un agent ou client direct | s03, s14 AC2/AC7 | ✅ |
| Commandes : auteur conservé, appartenance à l'agent du client, décompte du stock | s04, s14 AC3/AC4 | ✅ |
| Facture PDF (mentions, numérotation continue) envoyée par e-mail | s05, s06, s07 | ✅ |
| Suivi du paiement : échéance, marquer payée, annuler, en retard | s09 | ✅ |
| Relances automatiques des impayés | s11 | ✅ |
| Rappels de commande selon la fréquence | s12 | ✅ |
| Export par le vigneron ou le comptable | s10, s15 AC2 | ✅ |
| Invitations : nouveau compte ou compte existant | s13, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'invitation | s16, s13 AC6 | ✅ |
| Rôles par domaine : rattacher, détacher, réaffecter ; agent limité à ses clients quel que soit l'auteur ; comptable en lecture sans catalogue ; contrôle sur le domaine de l'objet | invariants de l'en-tête (s01), s14, s15, s17 AC4 | ✅ |
| Agent multi-domaines | s17 | ✅ |
| Commissions : taux obligatoire à l'invitation puis modifiable, agent et taux figés à l'émission, dues une fois payées, visibles par l'agent et par le vigneron | s13 AC8, s14 AC8, s18 | ✅ |
| Facturation électronique : raccordement, dépôt, cycle de vie, « encaissée », plus de relance d'une facture refusée, annulation sur la PA | s19, s20, s21 | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story : 17 lignes sur 17.
- [x] Intents liées acceptées et couvertes : sans objet, aucune intent.

## Périmètre
- [x] Aucune exclusion du PRD n'est levée :
  - rien n'est versé aux agents (s18) ;
  - aucun avoir (s06 AC8) ;
  - une seule PA (s19) ;
  - le dépanneur ne change pas l'e-mail d'un compte (s22 AC5) ;
  - pas de fiche client en lecture (s12 AC4), avec la réserve du finding 3 ;
  - les textes d'e-mail sont fixes ;
  - le restaurateur n'a pas de compte.
- [x] Aucune story ne sort du périmètre.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, pas une couche technique.
- [x] Chaque critère peut devenir un test. Les clauses qui touchent des rôles livrés plus tard passent explicitement par des fixtures : s16 AC6 et s22 AC8.
- [x] Les notes agentiques sont présentes et utiles.
- [x] La complexité est notée partout. Le 5 du PRD est découpé en s19, s20 et s21. Chaque 4 écrit son risque : s01, s06, s07, s08, s11, s13, s14, s17, s19, s20, s21, s22.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas, sans cycle. Chaque dépendance déclarée pointe vers une story placée plus haut. s22 est rangée entre s09 et s10, et s17 en dépend.
- [x] Les ids sont bien formés, uniques et stables : 22 ids, s01 à s22.
- [x] Aucune story n'en recoupe une autre.

## Suivi du rapport précédent
1. **s16 AC6, réinvitation qui dépendait de s17 : résolu.** Le critère dit maintenant « appartenance recréée en fixture ».
2. **« gérer les membres » dans s14 AC6 et s15 AC6, et s10 absente des dépendances de s14 : résolu.** Les membres sont retirés des deux AC, et s10 figure dans les dépendances de s14.
3. **Contradiction sur les factures d'agent émises avant s18 : résolu.** L'en-tête, la note de s18 et `docs/lots.md` disent la même chose : le lot 3 part d'un bloc et AC2 sert de filet. La ligne du lot 4 dans `docs/lots.md` inclut maintenant s18.
4. **Redondance entre s16 AC2 et s16 AC6 : résolu.** AC2 ne porte plus que la conservation de l'auteur des commandes.

## Findings
1. **minor — s14-agent-role AC7 : aucun critère ne refuse de rattacher un client à un compte qui n'est pas agent du domaine.**
   - Le cas vise un comptable, un agent d'un autre domaine ou un agent retiré.
   - La règle n'est écrite que dans une note de s14 : « un client n'est rattaché qu'à un agent membre du domaine ».
   - Sur une story notée 4 pour son risque d'autorisation, cette règle devrait être un critère testable. Sinon une facture peut figer un agent sans appartenance ni taux (s14 AC8, s18 AC2).
   - Il n'y a pas de fuite de données : l'invariant d'appartenance refuse l'accès à ce compte. D'où minor.
   - Correctif : ajouter à AC7 qu'un rattachement vers un compte qui n'est pas agent du domaine est refusé côté serveur.

2. **minor — `docs/lots.md`, lot 3 : la ligne des dépendances ne cite que « s15 → s10 ».**
   - Depuis la correction du finding 2 précédent, s14 dépend aussi de s10.
   - L'ordre n'en souffre pas, puisque le lot 2 passe avant le lot 3. Le texte est seulement incomplet.
   - Correctif : écrire « s14, s15 → s10 ».

3. **minor — s15-accountant-role AC4, et dans une moindre mesure s22 AC6 : « la page d'un client » n'est définie par aucune story.**
   - La seule page client qui existe est la page de modification : s03 AC4, qui porte l'historique des rappels (s12 AC4).
   - Pour un comptable en lecture seule, un agent de research ou de design pourrait en tirer une page en lecture distincte. Elle glisserait alors vers la « fiche client en lecture », exclue par le PRD.
   - Correctif : préciser qu'il s'agit de la page existante du client, sans action de modification et sans historique des commandes.

## Verdict
- Les 17 lignes du périmètre sont couvertes et rien ne sort du périmètre.
- Il n'y a ni cycle, ni référence en avant, ni id en double, ni 5 non découpé, et chaque 4 écrit son risque.
- Les 4 findings du rapport précédent sont résolus.
- Il reste 3 minors, tous sur le lot 3 ou sur `docs/lots.md`. Aucun ne touche le lot initial. Mieux vaut les corriger avant `/ztp-research` sur s14 et s15.

Max severity: minor
Stories ready: yes
