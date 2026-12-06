# Revue des stories — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md` et aux intents acceptées liées. Il n'y en a aucune. Chaque problème est classé critical, major ou minor.

Sources revues :
- `docs/prd.md`, `docs/stories.md` et `templates/stories-review-checklist.md`, au commit `e145a96` sur `main` (working tree propre, identique au HEAD).
- `docs/lots.md` au même commit. Le PRD y renvoie pour l'ordre de livraison (prd.md:36).
- Les réglages de livraison de `AGENTS.local.md` (`Merge mode: pr`, `Ship confirmation: human`). Je les ai lus pour juger si la livraison « d'un bloc » du lot 3 est faisable.
- Aucune intent liée : `docs/intents/` n'existe pas et chaque story a pour source `docs/prd.md`. Aucune source ne manque et il n'y a aucune source tracker à vérifier.
- `docs/reviews/stories.md` (revue du commit `22bcd3d`) a servi uniquement à suivre l'état de ses constats. J'ai jugé l'état actuel des fichiers indépendamment.

## Couverture du périmètre

| Fonctionnalité du PRD (In scope, 16 lignes) | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | ✅ |
| Mot de passe oublié (lien par e-mail) | s08-password-reset | ✅ |
| Catalogue : vins, prix, stock | s02-catalog | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients, s14 AC2 (agent) | ✅ |
| Commandes par le vigneron ou un agent, attribuées à l'auteur, décompte du stock | s04-orders, s14 AC3 | ✅ |
| Facture PDF (mentions, numérotation continue) envoyée par e-mail | s05, s06-issue-invoice, s07-send-invoice-email | ✅ |
| Suivi du paiement : échéance, marquer payée, annulation du marquage, en retard | s09-payment-tracking, s15 AC3, s21 AC7 | ✅ |
| Relances automatiques des impayés | s11-overdue-reminders, s21 AC8 | ✅ |
| Rappels de commande, fréquence réglable par client | s03 AC3, s12-order-reminders | ✅ |
| Export des factures (vigneron, comptable) | s10-invoice-export, s15 AC2 | ✅ |
| Invitations par e-mail (nouveau compte ou compte existant) | s13-invite-member, s17 AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'invitation | s16-members-list, s13 AC6 | ✅ |
| Rôles par domaine appliqués côté serveur | s01 (refus par défaut), s14, s15 | ✅ |
| Agent multi-domaines, domaine actif vérifié | s17-multi-domain | ✅ |
| Commissions : taux unique, obligatoire à l'invitation, modifiable, dû au paiement | s13 AC8, s18-commissions | ✅ |
| Facturation électronique (une seule PA, statuts, « encaissée », plus de relance d'une facture refusée, annulation sur la PA) | s19-connect-pa, s20-transmit-e-invoice, s21-e-invoice-lifecycle | ✅ |

Autres promesses du PRD, couvertes aussi :
- Le restaurateur reçoit sa facture par sa PA : s20 AC1.
- L'e-mail devient une copie pour information : s20 AC7.
- L'agent voit ses commandes et ses commissions : s14 AC4, s18 AC6.
- Le critère de succès « historique des envois » : s07 AC2/AC4, s11 AC5.
- Le lot initial (s01 à s09 et s11) est fermé par ses dépendances.

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story.
- [x] Sans objet : aucune intent n'est liée.

## Périmètre
- [x] Modification d'une exclusion : la facturation électronique est entrée dans le périmètre par décision humaine du 2026-12-06. Elle est tracée dans le PRD (tableau, contraintes, exclusion reformulée prd.md:65) et dans l'en-tête de `docs/stories.md`. Le cadrage est en cours, donc éditer le PRD directement est légitime.
- [x] Aucune story ne dépasse le périmètre. Vérifié :
  - une seule PA ;
  - pas de compte PA créé par PifCash ;
  - pas d'avoir ;
  - pas de versement aux agents ;
  - pas de paiement partiel ou en ligne ;
  - pas de compte restaurateur ;
  - pas d'import ;
  - pas de SMS ;
  - textes d'e-mail fixes.

  Seul point limite, toujours ouvert : l'historique des rappels du client (minor, ci-dessous).

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout. Aucune couche technique déguisée : l'adaptateur e-mail naît dans s07 et l'adaptateur PA dans s19, chacun avec un comportement testable.
- [x] Chaque critère peut devenir un test : adaptateurs factices, horloge injectable, validateur officiel pour s20 AC2.
- [x] Les notes agentiques sont présentes et utiles : pièges, sécurité, frontières entre stories.
- [x] Complexité : aucune story à 5. La ligne 5 du PRD est découpée en s19, s20 et s21, notées 4. Chaque 4 énonce son risque : s01, s06, s07, s08, s11, s13, s14, s17, s19, s20, s21.

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable de haut en bas, sans cycle ni référence vers l'avant. Il est cohérent avec `docs/lots.md`. Quelques dépendances réelles ne sont pas déclarées, mais elles visent toutes des stories antérieures (constats).
- [x] Les ids s01 à s21 sont bien formés et uniques.
- [x] Pas de chevauchement. Les frontières sont explicites :
  - s07 l'e-mail, s20 le dépôt ;
  - s20 le rejet au dépôt, s21 le cycle de vie et « encaissée » ;
  - s13 les invitations, s16 les membres actifs.

## Suivi des constats de la revue précédente
- **Résolus :**
  - la note de s18 sur les factures d'agent émises avant s18 est réécrite (stories.md:507) ;
  - la décision du 2026-12-04 est remplacée (stories.md:21), et le lot 3 part « d'un bloc » (lots.md:24). La contradiction avec `docs/lots.md` disparaît. Le nouveau constat sur la livraison d'un bloc est plus bas.
- **Partiellement résolu :** la livraison en décalé. Elle reste ouverte pour s19, s20 et s21, car le lot 4 n'est pas livré d'un bloc (lots.md:26-28).
- **Toujours ouverts :**
  - s21 : la règle AC6/AC7 n'est écrite que dans une note ;
  - s21 : la dépendance à s18 n'est pas déclarée ;
  - s14 : les dépendances à s09 et s10 ne sont pas déclarées ;
  - s21 AC8 face au statut « rejetée » ;
  - s12 : contact du domaine absent ;
  - s12 AC4 face à l'exclusion du PRD ;
  - s11/s07 : destinataire ambigu ;
  - s02 : taux de TVA ;
  - s13 : adresse déjà inscrite ;
  - s06 : ordre des critères ;
  - s06/s07 : accès à « la page de la facture ».

## Constats
- **minor — lot 3, livraison « d'un bloc » (s14 → s18). Nouveau.**
  - Ce qui coince : la justification de s18 (stories.md:507, lots.md:24) suppose que s13 à s18 partent ensemble en production. Mais s15, s16 et s17 se branchent depuis `main` après s14, donc s14 doit être mergée avant eux. La méthode déploie à chaque `/ztp-ship`. Avec `Merge mode: pr` et `Ship confirmation: human`, tenir le bloc veut dire ne pas relancer `/ztp-ship` après les merges de s13 à s17. Il faut aussi qu'aucun autre déploiement de `main` (ticket, chore) ne parte entre-temps.
  - Ce qui est en jeu : si s14 arrive en production avant s18, une facture issue d'une commande d'agent peut être émise sans commission. Aucun critère de s18 ne couvre ce cas.
  - À trancher : soit consigner la retenue des déploiements comme règle de livraison du lot 3, soit ajouter à s18 un critère pour les factures d'agent déjà émises.
- **minor — livraison en décalé de s19, s20 et s21 (lot 4 non livré d'un bloc).**
  - Une facture émise par un domaine raccordé (s19 livrée) avant la livraison de s20 n'est jamais déposée. s20 AC1 joue « à l'émission », et AC8 ne couvre que les factures émises avant le raccordement.
  - Une facture déposée puis marquée payée avant s21 n'enverra jamais « encaissée ».
  - À trancher : livrer le lot 4 d'un bloc, comme le lot 3, ou n'ouvrir le raccordement qu'avec s20.
- **minor — s21-e-invoice-lifecycle (AC6, AC7).** La règle « tant que la transmission est en échec, l'annulation reste possible et plus aucune tentative ne doit partir ensuite » n'existe que dans une note (stories.md:602).
  - Sans critère, la nouvelle tentative de AC6 peut transmettre « encaissée » pour une facture redevenue impayée.
  - À faire : en tirer un critère testable.
- **minor — s21-e-invoice-lifecycle (dépendances).** AC7 affirme que « sa commission (s18) ne change pas », mais s18 n'est déclarée ni directement ni par transitivité (stories.md:598). L'ordre tient, puisque s18 précède s21.
- **minor — s21 (AC8).** Seul le statut « refusée » arrête les relances. Une facture « rejetée » (cycle de vie) ou au dépôt rejeté (s20 AC6) reste relancée implicitement. Ce n'est pas écrit.
- **minor — s14-agent-role (AC5).** Le critère teste des refus sur l'export (s10), la consultation et le marquage payé des factures (s09). Ni s09 ni s10 n'est déclarée en dépendance (stories.md:396). L'ordre tient.
- **minor — s12-order-reminders (AC1).** Le contact du domaine est facultatif (s05 AC5, stories.md:156). Aucun critère ne dit ce que contient le rappel quand il manque.
- **minor — s12 AC4 face au périmètre.** L'historique des rappels est affiché sur la page de modification du client. Or le PRD (prd.md:73) exclut « la fiche client en lecture avec l'historique des rappels ». La distinction n'est tracée que dans `docs/stories.md` (décision du 2026-12-04), pas dans le PRD.
- **minor — s11 AC1 et s07 AC3.** Le destinataire d'une relance ou d'un renvoi reste ambigu : l'e-mail de facturation actuel du client, ou celui figé dans la facture (s06 AC4) ?
- **minor — s02-catalog.**
  - AC2 ne valide pas le taux de TVA.
  - AC3 ne dit pas si le taux reste modifiable après la création.
  - AC4 ne dit pas où se consulte un vin archivé.
- **minor — s13-invite-member.** Entre s13 et s17, le comportement pour une adresse déjà inscrite est laissé au plan, sans critère (stories.md:374).
- **minor — s06-issue-invoice.** Les critères sont dans le désordre : AC1 à AC5, puis AC7, AC8, AC6. C'est cosmétique ; garder les numéros.
- **minor — s06 / s07.** « La page de la facture » sert d'appui pour le téléchargement, le renvoi et l'historique, avant que la liste des factures n'arrive en s09. Aucun critère ne dit comment on y accède avant s09.

Aucun critical ni major :
- le périmètre est entièrement couvert ;
- aucune exclusion n'est réintroduite sans décision tracée ;
- l'ordre est exécutable ;
- ids, complexités et risques sont conformes.

Priorités avant la `/ztp-research` des stories concernées :
- la règle de livraison du lot 3, avant s14 ;
- s20 et s21.

## Verdict
Max severity: minor
Stories ready: yes
