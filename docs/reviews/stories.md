# Revue des stories — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md` et aux intents acceptées liées. Il n'y en a aucune. Chaque problème est classé critical, major ou minor.

Sources revues :
- `docs/prd.md`, `docs/stories.md` et `templates/stories-review-checklist.md`, au commit `22bcd3d` sur `main` (working tree propre, identique au HEAD).
- `docs/lots.md` au même commit, lu parce que le PRD y renvoie (« Le lot initial n'en livre qu'une partie »). Il sert à juger l'ordre de livraison réel.
- Aucune intent liée : `docs/intents/` n'existe pas et chaque story a pour source `docs/prd.md`. Aucune source ne manque et aucune source tracker n'est à vérifier.
- `docs/reviews/stories.md` (revue précédente) a servi uniquement à suivre l'état de ses constats. L'état présent des fichiers a été jugé indépendamment.

## Couverture du périmètre
| Fonctionnalité du PRD (In scope, 16 lignes) | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | ✅ |
| Mot de passe oublié (lien par e-mail) | s08-password-reset | ✅ |
| Catalogue : vins, prix, stock | s02-catalog | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients, s14 AC2 (agent) | ✅ |
| Commandes par le vigneron ou un agent, attribuées à l'auteur, décompte du stock | s04-orders, s14 AC3 | ✅ |
| Facture PDF (mentions, numérotation continue) envoyée par e-mail | s05, s06-issue-invoice, s07-send-invoice-email | ✅ |
| Suivi du paiement : échéance, payée, annulation du marquage, en retard | s09-payment-tracking, s15 AC3, s21 AC7 | ✅ |
| Relances automatiques des impayés | s11-overdue-reminders, s21 AC8 | ✅ |
| Rappels de commande, fréquence réglable par client | s03 AC3, s12-order-reminders | ✅ |
| Export des factures (vigneron, comptable) | s10-invoice-export, s15 AC2 | ✅ |
| Invitations par e-mail (nouveau compte ou compte existant) | s13-invite-member, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'invitation | s16-members-list, s13 AC6 | ✅ |
| Rôles par domaine appliqués côté serveur | s01 (refus par défaut), s14, s15 | ✅ |
| Agent multi-domaines, domaine actif vérifié | s17-multi-domain | ✅ |
| Commissions : taux unique, obligatoire à l'invitation, modifiable, dû au paiement | s13 AC8, s18-commissions | ✅ |
| Facturation électronique (hors lot initial, une seule PA, encaissée, plus de relance d'une facture refusée) | s19-connect-pa, s20-transmit-e-invoice, s21-e-invoice-lifecycle | ✅ |

Autres promesses du PRD, couvertes aussi :
- La facture reçue par le restaurateur via sa plateforme agréée : s20 AC1.
- L'e-mail conservé comme copie pour information : s20 AC7.
- Le critère de succès « historique des envois » : s07 AC2/AC4 et s11 AC5.
- Le lot initial de `docs/lots.md` (s01 à s09 et s11) est fermé par dépendances : s11 dépend de s07 et s09, qui remontent jusqu'à s01.

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Sans objet : aucune intent n'est liée.

## Périmètre
- [x] Modification d'une exclusion : la facturation électronique est dans le périmètre par décision humaine du 2026-12-06. Elle est tracée dans le PRD (ligne du tableau, contraintes, exclusion reformulée « être soi-même PA ou plus d'une PA en V1 ») et dans l'en-tête de `docs/stories.md`. Le cadrage est en cours, donc éditer directement le PRD est légitime.
- [x] Aucune story ne dépasse le périmètre. Vérifié :
  - une seule PA ;
  - pas de compte PA créé par PifCash ;
  - pas d'avoir ;
  - pas de versement, de paiement partiel ou en ligne ;
  - pas de compte restaurateur, d'import ni de SMS ;
  - textes d'e-mail fixes.

  Seul point limite : l'historique des rappels sur la page de modification du client (minor, ci-dessous).

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout. Aucune couche technique déguisée : l'adaptateur PA naît dans s19 avec un écran testable.
- [x] Chaque critère peut devenir un test (adaptateurs factices, horloge injectable, validateur officiel pour s20 AC2).
- [x] Les notes agentiques sont présentes et utiles.
- [x] Complexité :
  - aucune story à 5 ; la ligne 5 du PRD est découpée en s19, s20 et s21, notées 4 ;
  - chaque 4 énonce désormais son risque (s01 compris) ;
  - les notes concordent avec le PRD.

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable de haut en bas, sans cycle ni référence vers l'avant. Il est cohérent avec l'ordre des lots de `docs/lots.md`. Quelques dépendances réelles ne sont pas déclarées, mais elles visent toutes des stories antérieures (voir les constats).
- [x] Les ids s01 à s21 sont bien formés et uniques.
- [x] Pas de chevauchement. Les frontières sont explicites :
  - s07 l'e-mail, s20 le dépôt ;
  - s20 le rejet au dépôt, s21 le cycle de vie et « encaissée » ;
  - s13 les invitations, s16 les membres actifs.

## Suivi des constats de la revue précédente
- **Résolus :**
  - s01, ligne « Risque (4) » : présente (stories.md:45) ;
  - s01, « deux invariants » : devenu « trois invariants » (stories.md:46) ;
  - process : les modifications non commitées sont maintenant commitées (`22bcd3d`, arbre propre).
- **Toujours ouverts :**
  - s21, règle AC6/AC7 écrite seulement dans une note ;
  - s21, dépendance s18 non déclarée ;
  - s14, dépendances s09/s10 non déclarées ;
  - livraison en décalé s19/s20/s21 ;
  - s21 AC8 et « rejetée » ;
  - s12, contact absent ;
  - s12 AC4 face à l'exclusion ;
  - s11/s07, destinataire ;
  - s02, taux de TVA ;
  - s13, adresse déjà inscrite ;
  - s06, ordre des critères ;
  - s06/s07, « page de la facture ».

## Constats
- **minor — s21-e-invoice-lifecycle (AC6, AC7).** La règle « tant que la transmission est en échec, l'annulation reste possible et plus aucune tentative ne doit partir ensuite » n'existe que dans une note (stories.md:602).
  - Sans critère, la nouvelle tentative de AC6 peut transmettre « encaissée » pour une facture redevenue impayée.
  - À faire : en tirer un critère (annulation après un échec de transmission, puis aucune transmission au passage suivant).
- **minor — s21-e-invoice-lifecycle (dépendances).** AC7 affirme que « sa commission (s18) ne change pas », mais s18 n'est déclarée ni directement ni par transitivité. L'ordre tient (s18 précède s21) ; la liste est incomplète.
- **minor — s14-agent-role (AC5).** Le critère teste le refus d'exporter (s10), de marquer payée et de consulter les factures (s09) pour un agent. Ni s09 ni s10 n'est déclarée en dépendance. L'ordre tient.
- **minor — livraison en décalé (s18, s20, s21), désormais confirmée par `docs/lots.md`.** Le lot initial est en production et utilisé avant les lots 3 et 4, et chaque story est livrée en production séparément. Deux trous en découlent :
  - Facturation électronique, aucun critère ne couvre :
    - une facture émise par un domaine raccordé (s19 livrée) avant la livraison de s20 : elle n'est jamais déposée, car s20 AC1 joue « à l'émission » et AC8 ne couvre que l'avant-raccordement ;
    - une facture déposée puis marquée payée avant s21 : elle n'enverra jamais « encaissée ».
  - La note de s18 (« Cas sans effet réel : toutes les stories sont livrées avant l'usage par le vigneron », stories.md:507) contredit `docs/lots.md`. Des factures d'agent peuvent exister entre la livraison de s14 et celle de s18.

  À trancher : livrer s19 et s20 ensemble (ou n'ouvrir le raccordement qu'après s20), et corriger la justification de s18.
- **minor — s21 (AC8).** Seul le statut « refusée » arrête les relances. Une facture « rejetée » (cycle de vie) ou au dépôt rejeté (s20 AC6) reste relancée implicitement. C'est probablement voulu, mais ce n'est pas écrit.
- **minor — s12-order-reminders (AC1).** Le contact du domaine (s05 AC5) est facultatif, et aucun critère ne dit ce que contient le rappel quand il manque.
- **minor — s12 AC4 / périmètre.** L'historique des rappels est affiché sur la page de modification du client, alors que le PRD (prd.md:73) exclut « la fiche client en lecture avec l'historique des rappels ». La distinction n'est tracée que dans `docs/stories.md` (décision du 2026-12-04), pas dans le PRD.
- **minor — s11 AC1 et s07 AC3.** Le destinataire d'une relance ou d'un renvoi reste ambigu : e-mail de facturation actuel du client, ou celui figé dans la facture (s06 AC4).
- **minor — s02-catalog.**
  - AC2 ne valide pas le taux de TVA.
  - AC3 ne dit pas si le taux reste modifiable après la création.
  - AC4 ne dit pas où se consulte un vin archivé.
- **minor — s13-invite-member.** Entre s13 et s17, le comportement pour une adresse déjà inscrite est laissé au plan (« refuser proprement ou renvoyer vers la connexion »), sans critère.
- **minor — s06-issue-invoice.** Les critères sont dans le désordre (AC1 à AC5, AC7, AC8, AC6). Cosmétique ; garder les numéros.
- **minor — s06 / s07.** « La page de la facture » sert d'appui (téléchargement, renvoi, historique) avant que la liste des factures n'arrive en s09. Aucun critère ne dit comment on y accède avant s09.

Aucun critical ni major :
- le périmètre est entièrement couvert ;
- aucune exclusion n'est réintroduite sans décision tracée ;
- l'ordre est exécutable ;
- ids, complexités et risques sont conformes.

Les constats restants sont à traiter de préférence avant la `/ztp-research` des stories concernées : s20, s21 et s18 en priorité, à cause de la livraison par lots.

## Verdict
Max severity: minor
Stories ready: yes
