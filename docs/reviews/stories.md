# Revue du découpage — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md`. Aucune intent liée. Chaque problème est classé critical, major ou minor.

**Sources relues :**
- `docs/stories.md` : arbre de travail de `main`, avec des modifications non commitées par-dessus le commit `713c9f1`.
- `docs/prd.md` : version de `713c9f1`, non modifiée dans l'arbre de travail.
- `docs/intents/` n'existe pas et aucune story ne renvoie à une intent. Le PRD est donc la seule source du périmètre.
- Fichiers de contexte lus : `docs/lots.md` et le rapport précédent `docs/reviews/stories.md`.
- Je n'ai compté comme problème aucune décision humaine listée dans l'en-tête de `docs/stories.md` (jusqu'au 2026-12-10).

Une revue intermédiaire avait bloqué sur 1 major (un compte dépanneur créé après s23 n'aurait pas été vérifié) ; il est corrigé par s23 AC8, et le refus de suppression d'un compte par le dépanneur est porté par s24 AC8.

**Les 4 minors de la revue précédente sont corrigés :**
1. L'en-tête liste maintenant les parcours sans session et les routes publiques, dont la route entrante de la PA (s21 AC3).
2. La vérification du compte dépanneur est retirée de s22 AC8. Une note la confie à s23 AC8.
3. s12 figure dans les dépendances de s14.
4. s15 AC4 précise ce que voit le comptable : il ne voit ni l'historique des rappels ni l'état « désabonné ». Il voit les relances d'impayés sur la page de la facture.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01 | ✅ |
| Vérification de l'e-mail : lien, connexion refusée sans vérification, purge à 7 jours, pas d'énumération | s23 (AC1 à AC8) | ✅ |
| Mot de passe oublié | s08 | ✅ |
| Dépannage des comptes : recherche, blocage et déblocage, sessions, lien de réinitialisation, 2FA, pas d'usurpation, pas de données métier | s22 | ✅ |
| Catalogue : vins, prix, stock | s02 | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel ; client d'un agent ou client direct | s03, s14 (AC2, AC7, AC9) | ✅ |
| Commandes : saisie par le vigneron ou l'agent, auteur gardé, appartenance via le client, décompte du stock | s04, s14 (AC3, AC4) | ✅ |
| Facture PDF : mentions, numérotation continue, envoi par e-mail, rebond « non délivré » visible | s06, s07 (AC5 à AC7) | ✅ |
| Suivi du paiement : échéance, marquer payée, annuler, en retard | s09 | ✅ |
| Relances automatiques, suspendues après un rebond jusqu'au changement de l'e-mail de facturation | s11 (AC8, AC9) | ✅ |
| Rappels de commande à fréquence réglable, désabonnement sans compte, réactivation par le restaurateur seul | s12 (AC7 à AC11), s14 AC2 | ✅ |
| Export des factures par le vigneron ou le comptable | s10, s15 AC2 | ✅ |
| Invitations : nouveau compte ou compte existant | s13, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'une invitation | s16, s13 AC6 | ✅ |
| Suppression de son compte, e-mail de l'agent figé, factures gardées 10 ans | s24, s14 AC8 | ✅ |
| Fermeture du domaine : export proposé avant, accès coupé, données supprimées sauf les factures | s25, s19 AC7 | ✅ |
| Rôles par domaine, vérification sur le domaine de l'objet | invariants (s01), s14, s15, s17 AC4 | ✅ |
| Agent multi-domaines | s17 | ✅ |
| Commissions : taux obligatoire à l'invitation puis modifiable, agent figé, due une fois payée, visibilité selon le rôle | s13 AC8, s14 AC8, s18 | ✅ |
| Facturation électronique : raccordement, dépôt structuré, cycle de vie, « encaissée », refus, une seule PA derrière un adaptateur | s19, s20, s21 | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Intents liées : aucune, donc rien à vérifier côté tracker.

## Périmètre
- [x] Aucune exclusion du PRD n'est réintroduite. J'ai vérifié les points proches :
  - pas de changement d'e-mail par le dépanneur (s22 AC5) ;
  - pas de fiche client en lecture (s12, s15 AC4, s22 AC6) ;
  - pas d'accès aux factures d'un domaine fermé (s25 AC5) ;
  - pas de versement aux agents (s18) ;
  - pas d'avoir ni d'annulation d'une facture émise (s06 AC8) ;
  - une seule PA (s19) ;
  - textes d'e-mail fixes partout ;
  - pas de réouverture d'un domaine fermé ni de récupération d'un compte supprimé.
- [x] Aucune story ne dépasse le périmètre. Les ajouts restent dans le cadre de la fonctionnalité concernée :
  - codes de secours de la 2FA (s22 AC10) ;
  - renvoi du lien de vérification (s23 AC5) ;
  - e-mail de confirmation de suppression (s24 AC1) ;
  - purge des factures à 10 ans (s25 AC5).

## Qualité des stories
- [x] Chaque story livre une tranche de bout en bout. Aucune couche technique déguisée : l'adaptateur e-mail, l'adaptateur PA, le webhook, le jeton et la tâche planifiée sont posés dans la story qui en a besoin.
- [x] Tous les critères peuvent devenir un test. s06 AC3, s20 AC2 et s21 AC1 se testent une fois la research faite. Deux réserves, en minor : finding 1 (s24 AC9) et finding 2 (compte sans domaine).
- [x] Les notes agentiques sont présentes et utiles partout.
- [x] Toutes les complexités sont notées. Aucun 5 n'est laissé entier : la facturation électronique est découpée en s19, s20 et s21. Chaque 4 annonce son risque (s01, s06, s07, s08, s11, s12, s13, s14, s17, s19 à s25).

## La liste dans son ensemble
- [x] L'ordre des dépendances s'exécute de haut en bas, sans cycle. L'ordre du fichier est s01 à s09, s22, s10, s11, s23, s12 à s18, s24, s25, s19, s20, s21. J'ai vérifié chaque liste « Dependencies » contre cet ordre : aucune dépendance ne vise une story plus tardive.
  - Les renvois en avant à l'intérieur des critères sont tous délégués à la story qui livre le critère : s12 AC9 vers s14 AC2, s22 vers s17 AC7 et s23 AC8, s24 AC7 vers s25 AC7, s25 vers s19 AC7, s20 AC9 et s21 AC10.
  - Les rôles et retraits pas encore livrés sont simulés en fixture : s14 AC9, s16 AC6, s22 AC8.
- [x] Les ids s01 à s25 sont bien formés, uniques et stables.
- [x] Pas de chevauchement non maîtrisé. s23 AC1 remplace s01 AC1, et c'est écrit. s24 AC3 reprend les effets de s16 par renvoi explicite, sans les redéfinir.

## Problèmes trouvés
1. **minor** — s24 et s22 : la suppression du compte dépanneur n'est livrée par aucun critère.
   - La note de s24 dit « Le compte dépanneur se supprime par une commande sur le serveur, comme il se crée (s22 AC8) ». Mais s22 AC8 ne couvre que la création, et aucune story ne livre cette commande.
   - Conséquence : la clause de s24 AC9 « ni ses données de double authentification » ne peut être exercée que par un compte qui a la 2FA. En V1, seul le dépanneur l'a, et s24 AC8 lui interdit de se supprimer depuis l'application. La clause ne se teste donc qu'en fixture.
   - Correction : ajouter la commande de suppression en critère (s22 ou s24), ou dire explicitement que la clause sur la 2FA se teste en fixture.
2. **minor** — compte sans aucun domaine. Ce cas arrive :
   - au vigneron après la fermeture de son domaine (s25), s'il n'a pas d'autre appartenance ;
   - à un agent ou un comptable retiré de tous ses domaines (s16).

   Aucun critère ne dit ce que ce compte voit à la connexion. s17 AC2 ne traite que le choix entre plusieurs domaines. Or s24 AC1 suppose que la page « ses paramètres » reste accessible, et c'est le parcours que le PRD promet au vigneron après la fermeture. s25 AC7 le teste côté serveur, pas le chemin à l'écran. Il faut préciser le comportement (accès aux paramètres du compte seulement, par exemple) dans s25 ou s17.
3. **minor** — `docs/lots.md`, hors `docs/stories.md`. La phrase sur s23 cite ses dépendances « (s01, s07, s08, s11) » et oublie s22, que `docs/stories.md` liste. Sans effet sur l'ordre, car s22 est aussi dans le lot initial.

Remarques, pas des défauts du découpage :
- **Fenêtre d'exposition.** Si chaque story part en production à son `/ztp-ship`, s01 tourne en production avec une inscription ouverte et sans vérification jusqu'à la livraison de s23. C'est le risque même qui justifie s23 dans `docs/lots.md`. Il faudrait trancher au niveau des lots ou du déploiement : livraison du lot initial d'un bloc, ou inscription fermée tant que s23 n'est pas livrée. Ce n'est pas un défaut des stories.
- **s21 AC3.** Le contrôle d'origine ne s'applique que si la PA notifie par appel entrant (l'en-tête le dit). En mode interrogation périodique, seule la seconde moitié du critère (facture inconnue) se teste. À noter au plan de s21.
- **Volume.** s14 (9 critères) et s22 (11 critères) sont lourdes pour un 4. Leur risque est bien écrit, mais il faudra surveiller le budget de tests (25) au plan.

## Verdict
Max severity: minor
Stories ready: yes
