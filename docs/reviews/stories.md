# Revue du découpage — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md`. Aucune intent n'est liée. Chaque problème est classé critical, major ou minor.

**Sources relues :**
- `docs/stories.md` : arbre de travail de `main`, avec des modifications non commitées par-dessus le commit `63a2df4`.
- `docs/lots.md` : arbre de travail de `main`, avec des modifications non commitées par-dessus `63a2df4`.
- `docs/prd.md` : révision `63a2df4`, non modifiée dans l'arbre de travail.
- `docs/intents/` n'existe pas et aucune story ne renvoie à une intent. Le PRD est la seule source du périmètre, donc aucun tracker n'est à vérifier.
- Fichiers de contexte lus : `docs/lots.md` et le rapport précédent `docs/reviews/stories.md`. J'ai consulté `docs/choix.md` par une recherche ciblée (rebonds, désabonnement), et ce qu'il dit concorde avec s11, s12 et s15.
- Je n'ai compté comme problème aucune décision humaine listée dans l'en-tête de `docs/stories.md`, jusqu'au 2026-12-10 inclus, « troisième revue » comprise.

**Les 3 minors de la revue précédente sont corrigés :**
1. s15 AC4 exclut maintenant aussi la suspension des rappels : « ni suspension des rappels (s12 AC9, AC13) ».
2. s17 AC8 dit maintenant ce que propose la page « aucun domaine » : la déconnexion seule, puis les paramètres du compte à partir de s24. Le critère se teste à la livraison de s17.
3. La ligne du lot 3 dans `docs/lots.md` cite maintenant s14 → s10, s12, ainsi que s15 → s10, s12 et s15 → s11.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01 | ✅ |
| Vérification de l'e-mail : lien, connexion refusée sans vérification, purge à 7 jours, adresse déjà prise sans la révéler et avec un e-mail au titulaire | s23 (AC1 à AC9) | ✅ |
| Mot de passe oublié | s08 | ✅ |
| Dépannage des comptes : recherche, blocage et déblocage, sessions, lien de réinitialisation, 2FA, pas d'usurpation, pas de données métier | s22 (AC1 à AC12) | ✅ |
| Catalogue : vins, prix, stock | s02 | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence ; client d'un agent ou client direct | s03, s14 (AC2, AC7, AC9) | ✅ |
| Commandes : saisie par le vigneron ou l'agent, auteur gardé, appartenance via le client, décompte du stock | s04, s14 (AC3, AC4) | ✅ |
| Facture PDF (mentions, numérotation continue), envoi par e-mail, rebond « non délivré » visible | s06, s07 (AC5 à AC7) | ✅ |
| Suivi du paiement : échéance, marquer payée, annuler, en retard | s09 | ✅ |
| Relances automatiques, suspendues après un rebond jusqu'au changement de l'e-mail de facturation | s11 (AC8, AC9) | ✅ |
| Rappels de commande : fréquence réglable, désabonnement sans compte, réactivation par le restaurateur seul, suspension après un rebond | s12 (AC7 à AC13), s14 AC2 | ✅ |
| Export des factures par le vigneron ou le comptable | s10, s15 AC2 | ✅ |
| Invitations : nouveau compte ou compte existant | s13, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'une invitation | s16, s13 AC6 | ✅ |
| Suppression de son compte ; compte sans domaine limité à ses paramètres ; factures gardées 10 ans ; e-mail de l'agent figé | s24, s17 AC8, s14 AC8 | ✅ |
| Fermeture du domaine : export proposé avant, accès coupé, données supprimées sauf les factures | s25, s19 AC7, s20 AC9, s21 AC10 | ✅ |
| Rôles par domaine, vérification sur le domaine de l'objet | invariants (s01), s14, s15, s17 AC4 | ✅ |
| Agent multi-domaines | s17 | ✅ |
| Commissions : taux obligatoire à l'invitation puis modifiable, agent figé, due une fois la facture payée, visibilité selon le rôle | s13 AC8, s14 AC8, s18 | ✅ |
| Facturation électronique : raccordement, dépôt structuré, cycle de vie, « encaissée », refus, une seule PA derrière un adaptateur | s19, s20, s21 | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liées : aucune, donc rien à vérifier côté tracker.

## Périmètre
- [x] Aucune exclusion du PRD n'est réintroduite. J'ai vérifié les points proches :
  - pas de changement d'e-mail par le dépanneur (s22 AC5) ;
  - pas de fiche client en lecture (s12 AC4, s15 AC4, s22 AC6) ;
  - pas de second domaine avec le même compte (s17 AC8, s23 AC9). La réinscription après suppression (s24 AC2) crée un nouveau compte, pas le même ;
  - pas d'accès aux factures d'un domaine fermé (s25 AC5) ;
  - pas de versement aux agents (s18) ;
  - pas d'avoir (s06 AC8) ;
  - pas de paiement partiel (s09) ;
  - une seule PA (s19) ;
  - textes d'e-mail fixes partout.
- [x] Aucune story ne dépasse le périmètre.

## Qualité des stories
- [x] Chaque story livre une tranche de bout en bout. Aucune couche technique déguisée.
- [x] Tous les critères peuvent devenir un test. Ceux qui dépendent de la research ont un point fixe : s06 AC3, s19 AC1, s20 AC2, s21 AC1 et s25 AC5 avec sa note de correction.
- [x] Les notes agentiques sont présentes et utiles partout.
- [x] Toutes les complexités sont notées. Le seul 5, la facturation électronique, est découpé en s19, s20 et s21. Chaque 4 annonce son risque : s01, s06, s07, s08, s11, s12, s13, s14, s17, s19 à s25.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas, sans cycle. L'ordre du fichier est s01 à s09, s22, s10, s11, s23, s12 à s18, s24, s25, s19, s20, s21. J'ai vérifié chaque liste « Dependencies » contre cet ordre : aucune ne vise une story plus tardive.
  - Les renvois en avant dans les critères sont délégués à la story qui livre le critère : s01 AC1 et AC2 vers s23 ; s12 AC9 vers s14 AC2 ; s22 vers s17 AC7 et s23 AC8 ; s25 vers s19 AC7, s20 AC9 et s21 AC10 ; s17 AC8 vers s24.
  - Les rôles et retraits pas encore livrés sont simulés en fixture : s14 AC9, s16 AC6, s22 AC8.
- [x] Les ids s01 à s25 sont bien formés, uniques et stables.
- [x] Pas de chevauchement non maîtrisé. s23 AC1 et AC9 remplacent s01 AC1 et AC2, et c'est écrit des deux côtés. s24 AC3 reprend s16 par renvoi explicite. s21 AC7 et AC8 modifient s09 AC4, s15 AC3 et s11, et c'est dit dans ses notes.

## Problèmes trouvés
1. **minor** — `docs/lots.md`, hors `docs/stories.md`, lot 4. Deux imprécisions, sans effet sur l'ordre des stories :
   - La ligne de dépendances (« s19 → s13, s25 ; s21 → s13, s14, s15, s18 ») oublie s20 → s25 et s21 → s25.
   - La phrase sur l'échéance (« Les lots 2 et 3 passent donc avant cette date, au moins s10, s13, s14 et s15 ») sous-estime ce qui doit être livré avant le 1er septembre 2027. s19 dépend de s25, qui dépend de s24, s18, s17, s16 et s12. Il faut donc tout le lot 2 et tout le lot 3 en production avant le lot 4, et pas seulement ces quatre stories. Le risque concerne le planning de l'échéance réglementaire.
   - Correction : compléter la ligne de dépendances et écrire « les lots 2 et 3 entiers ».

Remarques, pas des défauts du découpage :
- **Volume.** s12 (13 critères), s22 (12) et s14 (9) sont lourdes pour un 4. Il faudra surveiller le budget de tests (25) au plan. La note de s12 prévoit déjà de la découper.
- **s23 AC6 et AC9 : adresse prise par un tiers non vérifié.** La note de s23 renvoie déjà la question à la research.
- **s21 AC3.** Le contrôle d'origine ne s'applique que si la PA notifie par appel entrant. À noter au plan de s21.
- **s25 AC4.** La liste des données supprimées ne cite pas le délai de relance du domaine (s11 AC2) ni le taux par agent porté par l'appartenance. Les deux sont couverts implicitement par « informations du domaine » et « appartenances ». À expliciter au plan si besoin.

## Verdict
Max severity: minor
Stories ready: yes
