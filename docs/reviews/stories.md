# Revue des stories : PifCash

> Revue à froid de `docs/stories.md` au regard de `docs/prd.md`. Chaque problème est classé critical, major ou minor.

Sources relues : `docs/prd.md` au commit 7c7867d (main) et `docs/stories.md` au commit 75c8b6f (main). Aucune intent n'est liée : les 17 stories ont toutes `Source: docs/prd.md`. `docs/brief.md` a servi de contexte seulement, le PRD prime sur lui.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | ✅ |
| Catalogue : vins, prix, stock | s02-catalog | ✅ |
| Clients restaurants : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients | ✅ |
| Commandes saisies par le vigneron ou l'agent, attribuées à leur auteur, décompte du stock | s04-orders (vigneron), s14-agent-role AC3 (agent) | ✅ |
| Facture PDF (mentions légales, numérotation continue) envoyée par e-mail | s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email | ✅ |
| Suivi du paiement : échéance, marquer payée, en retard | s08-payment-tracking (échéance posée par s05/s06) | ✅ |
| Relances automatiques des impayés | s10-overdue-reminders | ✅ |
| Rappels de commande automatiques, fréquence réglable par client | s03 (réglage), s11-order-reminders | ✅ |
| Export des factures par le vigneron ou le comptable | s09-invoice-export, s15-accountant-role AC2 | ✅ |
| Invitations par e-mail (nouveau compte ou compte existant), jeton à usage unique et durée limitée | s12-invite-member (nouveau compte), s16-multi-domain AC1 (compte existant) | ✅ |
| Rôles par domaine : vigneron, agent, comptable, appliqués côté serveur | invariant posé par s01, s14-agent-role, s15-accountant-role | ✅ |
| Agent multi-domaines, domaine actif vérifié, données séparées | s16-multi-domain | ✅ |
| Commissions : taux unique par agent, dues une fois la facture payée, visibles par l'agent et le vigneron | s17-commissions | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » du PRD est livrée par au moins une story (13 sur 13).
- [x] Chaque intent liée est acceptée et son résultat couvert : sans objet, aucune intent n'est liée.

## Périmètre
- [x] Aucune exclusion du PRD n'est rouverte. Restent bien exclus : réinitialisation du mot de passe, avoirs et annulation de facture, paiements partiels, taux de commission variable, versement aux agents, modèles d'e-mail éditables, factures structurées, SMS, autres langues ou devises.
- [~] Aucune story ne sort du périmètre : à confirmer. s13 (retrait d'un membre) et s12 AC6 (révocation d'une invitation) ajoutent des capacités absentes du tableau du PRD. Elles ne rouvrent aucune exclusion et se défendent par « vigneron (administre tout, invite) » et par la sécurité d'un espace partagé, mais c'est à l'humain de valider (voir les findings).

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, pas une couche technique. s05 est une story de réglages qui sert de prérequis, mais elle apporte une valeur visible : saisie, réaffichage, signal de blocage.
- [~] Chaque critère d'acceptation peut devenir un test : quelques exceptions (s13 AC2, s16 AC3, s12 AC1, s11 AC1), voir les findings.
- [x] Les notes agentiques sont présentes et utiles partout : pièges, invariants, sécurité.
- [x] La complexité est notée, aucun 5. Chaque 4 (s07, s10, s11, s12, s14, s16) énonce son risque. La ligne PDF + e-mail, notée 4 dans le PRD, est bien découpée en s06 (3) et s07 (4).

## La liste dans son ensemble
- [~] Ordre de dépendances exécutable : aucun cycle, mais trois références en avant (s12 vers s13, s13 vers s14/s15, s16 vers s17).
- [x] Ids bien formés (`s01-signup-domain` … `s17-commissions`), uniques, stables.
- [~] Pas de chevauchement : un seul, s12 AC1 et s13 AC1 sur la liste des membres et des invitations en attente.

## Findings
- **major — s13-members-list — référence en avant / critère qui ne peut pas échouer.** s13 ne dépend que de s12. Or, avant s14 et s15, le refus par défaut interdit déjà toute action métier à un agent ou un comptable (le document le dit dans ses invariants et dans la note de s12). AC2, « ses requêtes suivantes sur ce domaine sont refusées », passerait donc au vert même si la règle de retrait était supprimée. Et « ses commandes passées restent attribuées à son nom » suppose qu'un agent puisse créer une commande, ce qui n'arrive qu'avec s14. Il faut placer s13 après s14 (et s15), ou retirer ces clauses d'AC2.
- **major — s16-multi-domain — référence en avant vers s17.** AC3 compte les « commissions » parmi les données filtrées par domaine actif, alors que les commissions n'existent qu'avec s17, qui dépend de s16. Ce morceau d'AC3 ne peut pas être testé quand s16 est livrée. Il faut le retirer d'AC3 : s17 AC5 couvre déjà les commissions du domaine actif.
- **major — s12-invite-member / s13-members-list — référence en avant et chevauchement.** s12 AC1 affiche l'invitation « en attente » dans « la liste des membres », écran que s13 livre ensuite. s13 AC1 refait la même chose (les invitations en attente dans la liste). s12 AC6 (révoquer une invitation) suppose lui aussi cet écran. Il faut décider qui possède la liste : soit s12 crée une liste minimale des invitations et s13 n'ajoute que les membres et le retrait, soit l'affichage passe entièrement dans s13 et s12 AC1 vérifie l'invitation autrement.
- **minor — s13-members-list — ajout au périmètre à valider par l'humain.** Le retrait d'un membre n'apparaît pas dans le PRD. La story le signale elle-même. Ce n'est pas une exclusion rouverte, mais un ajout qui demande une décision explicite (même remarque pour s12 AC6, la révocation).
- **minor — s13-members-list — AC3 incohérent.** « Ne peut pas se retirer lui-même s'il est le seul vigneron » : aucune story ne permet d'avoir un deuxième vigneron, puisque les invitations ne visent que agent ou comptable. Dans les faits, le vigneron n'est jamais retirable. Il vaut mieux l'écrire ainsi.
- **minor — s11-order-reminders — AC1 incomplet.** Un client sans aucune commande ni aucun rappel n'a pas de point de départ défini (création du client ? premier passage de la tâche ?). Le cas le plus fréquent juste après la saisie d'un client n'est pas testable tel quel.
- **minor — s01-signup-domain — AC3 vague.** La « politique minimale » du mot de passe n'est pas définie. C'est acceptable si le plan la fixe, mais le critère ne sera testable qu'à ce moment-là.
- **minor — hypothèses de cadrage à trancher par l'humain** (déjà signalées « à confirmer en stories-review » dans les stories ; ce ne sont pas des défauts de découpage, aucune ne contredit le PRD) :
  - la liste des fréquences de rappel (s03 AC3) ;
  - pas de retour à « non payée » (s08 AC4) ;
  - un agent ne peut pas modifier un client (s14 AC2). Le PRD dit seulement « ajoute des clients » ;
  - le comptable ne peut pas marquer une facture payée (s15) ;
  - commission sur le HT, taux figé à l'émission (s17 AC2/AC4) ;
  - la règle « dernière commande ou dernier rappel » (s11 AC1).

## Verdict
Aucune fonctionnalité du périmètre n'est oubliée et aucune exclusion n'est rouverte. En revanche, trois défauts d'ordre et de chevauchement (s12/s13, s13 vers s14, s16 vers s17) bloqueraient l'écriture des tests d'acceptance avant le code : ils produiraient soit des tests qui ne peuvent pas échouer, soit du travail tiré en avance d'une story suivante. Les corriger ne demande qu'une modification de `docs/stories.md`.

Max severity: major
Stories ready: no
