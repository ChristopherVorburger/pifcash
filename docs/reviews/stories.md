# Revue du découpage — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md`. Aucune intent liée. Chaque problème est classé critical, major ou minor.

**Sources relues :**
- `docs/stories.md` : arbre de travail de `main`, avec des modifications non commitées par-dessus le commit `3d8802d`.
- `docs/prd.md` : arbre de travail de `main`, avec des modifications non commitées par-dessus `3d8802d`.
- `docs/lots.md` : arbre de travail de `main`, avec des modifications non commitées par-dessus `3d8802d`.
- `docs/intents/` n'existe pas et aucune story ne renvoie à une intent. Le PRD est donc la seule source du périmètre.
- Fichiers de contexte lus : `docs/lots.md` et le rapport précédent `docs/reviews/stories.md`. J'ai aussi consulté `docs/choix.md` par une recherche ciblée (rebonds).
- Je n'ai compté comme problème aucune décision humaine listée dans l'en-tête de `docs/stories.md`, jusqu'au 2026-12-10 inclus, « troisième revue » comprise.

**Les 3 minors de la revue précédente sont corrigés :**
1. La suppression du compte dépanneur est maintenant un critère : s22 AC12. La note de s24 y renvoie.
2. Le compte sans domaine a maintenant un critère : s17 AC8 (page « aucun domaine »). s24 et s25 AC7 y renvoient.
3. `docs/lots.md` cite s22 parmi les dépendances de s23. La décision « ouverture d'un bloc » règle aussi la remarque sur la fenêtre d'exposition de s01.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01 | ✅ |
| Vérification de l'e-mail : lien, connexion refusée sans vérification, purge à 7 jours, adresse déjà prise sans révéler le compte et avec un e-mail au titulaire | s23 (AC1 à AC9) | ✅ |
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
| Commissions : taux obligatoire à l'invitation puis modifiable, agent figé, due une fois payée, visibilité selon le rôle | s13 AC8, s14 AC8, s18 | ✅ |
| Facturation électronique : raccordement, dépôt structuré, cycle de vie, « encaissée », refus, une seule PA derrière un adaptateur | s19, s20, s21 | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story. Les ajouts du PRD dans cette révision (adresse déjà prise, compte sans domaine) sont couverts par s23 AC9 et s17 AC8.
- [x] Intents liées : aucune, donc rien à vérifier côté tracker.

## Périmètre
- [x] Aucune exclusion du PRD n'est réintroduite. J'ai vérifié les points proches :
  - pas de changement d'e-mail par le dépanneur (s22 AC5) ;
  - pas de fiche client en lecture (s12 AC4, s15 AC4, s22 AC6) ;
  - pas de création d'un second domaine avec le même compte : s17 AC8 ne donne accès qu'aux paramètres, et s23 AC9 ne crée ni compte ni domaine ;
  - pas d'accès aux factures d'un domaine fermé (s25 AC5) ;
  - pas de versement aux agents (s18) ;
  - pas d'avoir (s06 AC8) ;
  - une seule PA (s19) ;
  - textes d'e-mail fixes partout.
- [x] Aucune story ne dépasse le périmètre.

## Qualité des stories
- [x] Chaque story livre une tranche de bout en bout. Aucune couche technique déguisée.
- [x] Tous les critères peuvent devenir un test, avec deux réserves en minor (findings 1 et 2).
- [x] Les notes agentiques sont présentes et utiles partout.
- [x] Toutes les complexités sont notées. Aucun 5 n'est laissé entier : la facturation électronique est découpée en s19, s20 et s21. Chaque 4 annonce son risque : s01, s06, s07, s08, s11, s12, s13, s14, s17, s19 à s25.

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas, sans cycle. L'ordre du fichier est s01 à s09, s22, s10, s11, s23, s12 à s18, s24, s25, s19, s20, s21. J'ai vérifié chaque liste « Dependencies » contre cet ordre : aucune ne vise une story plus tardive.
  - Les renvois en avant dans les critères sont délégués à la story qui livre le critère : s12 AC9 vers s14 AC2 ; s22 vers s17 AC7 et s23 AC8 ; s25 vers s19 AC7, s20 AC9 et s21 AC10.
  - Les rôles et retraits pas encore livrés sont simulés en fixture : s14 AC9, s16 AC6, s22 AC8.
- [x] Les ids s01 à s25 sont bien formés, uniques et stables.
- [x] Pas de chevauchement non maîtrisé. s23 AC1 et AC9 remplacent s01 AC1 et AC2, et c'est écrit des deux côtés. s24 AC3 reprend s16 par renvoi explicite.

## Problèmes trouvés
1. **minor** — s15 AC4, face à s12 AC13 (nouveau). s15 AC4 retire au comptable l'historique des rappels et l'état « désabonné » sur la page client. Mais il ne dit rien de l'affichage de suspension des rappels, ajouté par s12 AC13 (« rappels suspendus », date du rebond). Selon la décision du 2026-12-10, le suivi des rappels relève de la vente. Il reste donc à dire si le comptable voit cette suspension ; sinon le test de s15 AC4 ne la couvre pas. Correction : ajouter « ni la suspension des rappels (s12 AC13) » à s15 AC4, ou dire l'inverse.
2. **minor** — s17 AC8 renvoie à des « paramètres de son compte » que rien ne livre encore. Aucune story avant s24 ne livre de page de paramètres : s01, s08 et s22 n'en ont pas, et le seul contenu prévu est la suppression, en s24 AC1. À la livraison de s17, la phrase « ne donne accès qu'aux paramètres de son compte » ne vise donc rien de testable. Seuls la page « aucun domaine » et le refus des requêtes métier se testent. Correction : préciser dans s17 ce que contient la page de paramètres à ce stade (déconnexion seule, par exemple), ou dire que le lien vers les paramètres arrive avec s24.
3. **minor** — `docs/lots.md`, hors `docs/stories.md`. La ligne de dépendances du lot 3 (« s14, s15 → s10 ; s25 → s10, s12 ») oublie s14 → s12 et s15 → s11, s12. Sans effet sur l'ordre : s11 et s12 passent avant le lot 3.

Remarques, pas des défauts du découpage :
- **s24 AC9, 2FA.** Depuis s22 AC12, la clause « ni ses données de double authentification » ne vise en V1 qu'un compte non dépanneur qui aurait activé la 2FA. Si le plugin le permet à tout utilisateur, la clause est défensive et se teste en fixture. À noter au plan de s24.
- **s23 AC9 et les comptes non vérifiés.** Si l'adresse est déjà prise par un compte jamais vérifié, son vrai titulaire reçoit l'e-mail d'avertissement. Il ne s'inscrit qu'après la purge à 7 jours (AC7), sauf s'il passe par le mot de passe oublié, qui vérifie l'adresse (AC6) et lui donne le domaine créé par l'autre. À examiner en research : le texte de l'e-mail pourrait l'orienter.
- **Volume.** s22 (12 critères), s12 (13) et s14 (9) sont lourdes pour un 4. Il faudra surveiller le budget de tests (25) au plan. La note de s12 prévoit déjà de la découper.
- **s21 AC3.** Le contrôle d'origine ne s'applique que si la PA notifie par appel entrant. À noter au plan de s21.

## Verdict
Max severity: minor
Stories ready: yes
