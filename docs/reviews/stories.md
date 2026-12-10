# Revue du découpage — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md`. Aucune intent liée. Chaque problème est classé critical, major ou minor.

**Sources relues :** `docs/prd.md` et `docs/stories.md` dans l'arbre de travail de `main`, avec des modifications non commitées par-dessus le commit `d5a590a`. Il n'existe pas de dossier `docs/intents/` et aucune story ne renvoie à une intent : le PRD est la seule source. J'ai aussi lu `docs/lots.md`, et cherché dans `docs/choix.md` les routes publiques et le webhook. Je n'ai compté comme problème aucune décision humaine listée dans l'en-tête de `docs/stories.md` (jusqu'au 2026-12-10).

Une revue précédente sur cette même série de modifications avait bloqué (1 major sur s23 : comptes existants et compte dépanneur exposés à la purge ; 6 minors). Ses findings ont été corrigés dans `docs/stories.md` et `docs/lots.md` avant cette revue.

## Couverture du périmètre

| Fonctionnalité du PRD | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01 | ✅ |
| Vérification de l'e-mail : lien, connexion refusée sans vérification, purge à 7 jours | s23 (AC1 à AC8) | ✅ |
| Mot de passe oublié | s08 | ✅ |
| Dépannage des comptes : recherche, blocage et déblocage, sessions, lien de réinitialisation, 2FA, pas d'usurpation, pas d'accès aux données métier | s22 | ✅ |
| Catalogue : vins, prix, stock | s02 | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel ; client d'un agent ou client direct | s03, s14 (AC2, AC7) | ✅ |
| Commandes : saisie par le vigneron ou l'agent, auteur gardé, appartenance via le client, décompte du stock | s04, s14 (AC3, AC4) | ✅ |
| Facture PDF : mentions, numérotation continue, envoi par e-mail, rebond « non délivré » | s06, s07 (AC5 à AC7) | ✅ |
| Suivi du paiement : échéance, marquer payée, annuler, en retard | s09 | ✅ |
| Relances automatiques, suspendues après un rebond jusqu'au changement de l'e-mail de facturation | s11 (AC8, AC9) | ✅ |
| Rappels de commande à fréquence réglable, désabonnement sans compte, réactivation par le restaurateur seul | s12, s14 AC2 | ✅ |
| Export des factures par le vigneron ou le comptable | s10, s15 AC2 | ✅ |
| Invitations : nouveau compte ou compte existant | s13, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'une invitation | s16, s13 AC6 | ✅ |
| Suppression de son compte, e-mail de l'agent figé, factures gardées 10 ans | s24, s14 AC8 | ✅ |
| Fermeture du domaine : export proposé avant, accès coupé, suppression sauf les factures | s25 | ✅ |
| Rôles par domaine : vigneron, agent, comptable ; vérification sur le domaine de l'objet | s01 (invariants), s14, s15, s17 AC4 | ✅ |
| Agent multi-domaines | s17 | ✅ |
| Commissions : taux à l'invitation puis modifiable, agent figé, due une fois payée, visibilité selon le rôle | s13 AC8, s18 | ✅ |
| Facturation électronique : raccordement, dépôt structuré, cycle de vie, encaissée, refus, adaptateur avec une seule PA | s19, s20, s21 | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liées : aucune, donc rien à vérifier côté tracker.

## Périmètre
- [x] Aucune exclusion du PRD n'est réintroduite. Les points proches restent dans les limites :
  - pas de changement d'e-mail par le dépanneur (s22 AC5) ;
  - pas de fiche client en lecture (s12, s15 AC4) ;
  - pas d'accès aux factures d'un domaine fermé (s25 AC5) ;
  - pas de versement aux agents (s18) ;
  - pas d'avoir (s04, s20) ;
  - une seule PA (s19).
- [x] Aucune story ne dépasse le périmètre. Le délai de relance réglable, le taux de TVA par vin et le contact du domaine viennent de décisions humaines datées.

## Qualité des stories
- [x] Chaque story livre une tranche de bout en bout. Aucune couche technique déguisée : l'adaptateur e-mail, l'adaptateur PA, le mécanisme de jeton et la tâche planifiée sont posés dans la story qui en a besoin.
- [x] Tous les critères d'acceptation peuvent devenir un test. Ceux qui dépendent de la research (s06 AC3, s20 AC2, s21 AC1) restent testables une fois la research faite. Une seule réserve, en minor : s22 AC8.
- [x] Les notes agentiques sont présentes et utiles partout.
- [x] Toutes les complexités sont notées, aucun 5 n'est laissé entier (la facturation électronique est découpée en s19, s20, s21), et chaque 4 annonce son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas : pas de cycle ni de référence en avant bloquante. J'ai vérifié chaque liste « Dependencies » contre l'ordre du fichier et contre `docs/lots.md`. Les renvois vers des stories plus tardives sont tous délégués explicitement à la story qui livre le critère :
  - s25 AC6 vers s20 AC9 et s21 AC10 ;
  - s25 vers s19 AC7 ;
  - s22 vers s17 AC7 ;
  - s12 AC9 vers s14 AC2.
- [x] Les ids sont bien formés, uniques et stables. Les numéros ne suivent pas l'ordre du fichier (s22 et s23 sont placées tôt, s24 et s25 avant s19), mais c'est voulu et sans effet.
- [x] Pas de chevauchement non maîtrisé. s23 AC1 remplace s01 AC1, et c'est écrit : le test gelé est remplacé dans le commit de tests d'acceptation de s23.

## Problèmes trouvés
1. **minor** — invariants transverses (en-tête de `docs/stories.md`). La phrase « Deux routes publiques seulement échappent aux rôles […] Toute autre route sans session est refusée » contredit d'autres stories :
   - les parcours sans session : inscription et connexion (s01), demande et lien de réinitialisation (s08), lien de vérification et renvoi (s23), acceptation d'une invitation (s13, s17) ;
   - la route entrante de la PA que s21 envisage dans ses notes (« Réception par appel entrant… selon la PA »), qui serait une troisième route publique.

   Prise à la lettre, la phrase interdit ces routes. Il faudrait la réécrire pour qu'elle ne vise que les routes métier, et citer la route PA de s21 comme exception possible, protégée par s21 AC3.
2. **minor** — s22 AC8, « avec son adresse marquée vérifiée ». La notion de vérification n'arrive qu'avec s23, livrée après. Dans s22, ce critère ne produit aucun comportement observable : son test se limiterait à vérifier la valeur d'un champ. De plus, s23 AC8 marque déjà le compte dépanneur comme vérifié. C'est à la fois une référence en avant et un doublon : à retirer de s22, ou à indiquer comme porté par s23 AC8.
3. **minor** — s14 AC2 s'appuie sur s12 AC9 (pas de réactivation des rappels d'un client désabonné), mais s12 ne figure pas dans les dépendances de s14. L'ordre réel reste bon (s12 au lot 2, s14 au lot 3), il manque seulement la mention explicite.
4. **minor** — s15 AC4 ne dit pas ce que le comptable voit sur la page de modification d'un client en lecture seule. s12 (AC4, AC9) y affiche l'historique des rappels et l'état « désabonné des rappels ». Le critère exclut l'historique des commandes mais rien sur l'historique des rappels. Il faut trancher, pour que cette page ne devienne pas la fiche client en lecture avec l'historique des rappels, exclue du PRD.

Remarque, pas un défaut : s22 est lourde pour un 4. Elle a 11 critères et deux mécanismes de sécurité : le rôle global à permissions restreintes, et la 2FA obligatoire avec codes de secours et verrouillage. Son risque est bien écrit, mais il faudra surveiller le budget de tests (25) au plan.

## Verdict
Max severity: minor
Stories ready: yes
