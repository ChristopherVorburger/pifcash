# Stories Review — PifCash

> Revue à froid de `docs/stories.md` par rapport à `docs/prd.md`. Aucune intent n'est liée. Chaque problème est classé critical, major ou minor.

Sources relues :
- `docs/prd.md` et `docs/stories.md` sur `main`, commit `972413d`.
- Aucune intent liée : chaque story a pour Source `docs/prd.md`, aucun tracker n'est concerné.
- Décisions humaines du 2026-12-03 et du 2026-12-04 : elles figurent dans l'en-tête de `docs/stories.md`, et le PRD les reprend (mot de passe oublié, gestion des membres, exclusion de la fiche client en lecture, taux obligatoire à l'invitation).
- `docs/brief.md` : contexte seulement, il n'est pas une source de périmètre.

## Couverture du périmètre
| Fonctionnalité du PRD | Couverte par | OK ? |
|---|---|---|
| Inscription du vigneron, création du domaine, connexion | s01-signup-domain | ✅ |
| Mot de passe oublié (lien par e-mail) | s08-password-reset | ✅ |
| Catalogue : vins, prix, stock | s02-catalog (+ lecture agent s14) | ✅ |
| Clients : coordonnées, e-mail de facturation, fréquence de rappel | s03-clients (+ agent s14) | ✅ |
| Commandes : saisie vigneron ou agent, attribution, décompte du stock | s04-orders, s14-agent-role AC3 | ✅ |
| Facture PDF (mentions, numérotation continue) envoyée par e-mail | s05-domain-legal-info, s06-issue-invoice, s07-send-invoice-email | ✅ |
| Suivi du paiement : échéance, payée, annulation du marquage, retard | s09-payment-tracking (+ comptable s15) | ✅ |
| Relances automatiques des impayés | s11-overdue-reminders | ✅ |
| Rappels de commande automatiques selon la fréquence | s12-order-reminders | ✅ |
| Export des factures (vigneron ou comptable) | s10-invoice-export, s15-accountant-role AC2 | ✅ |
| Invitations (nouveau compte ou compte existant) | s13-invite-member, s17-multi-domain AC1 | ✅ |
| Gestion des membres : liste, retrait, révocation d'invitation | s16-members-list, s13 AC6 | ✅ |
| Rôles par domaine (vigneron, agent, comptable) | s01 (invariants), s14, s15 | ✅ |
| Agent multi-domaines | s17-multi-domain | ✅ |
| Commissions (taux à l'invitation puis modifiable, dues au paiement) | s13 AC8, s18-commissions | ✅ |

- [x] Chaque fonctionnalité du tableau « In scope (core loop) » est livrée par au moins une story (15/15).
- [x] Aucune intent liée, donc rien à vérifier côté tracker.

## Périmètre
- [x] Aucune exclusion du PRD n'est réintroduite. Paiement partiel, avoir, versement aux agents, taux variable, compte restaurateur et modèles d'e-mail éditables restent tous hors des stories.
- [x] Aucune story ne déborde du périmètre. Le contact du domaine (s05 AC5) et l'intervalle de relance réglable (s11 AC2) découlent de décisions humaines tracées et de la règle du PRD « fréquences et échéances se règlent ».
- Point de frontière, en minor : l'historique des rappels affiché sur la page de modification du client (s12 AC4) touche l'exclusion « fiche client en lecture avec l'historique des rappels et des commandes ». La décision n'est explicite que dans l'en-tête des stories.

## Qualité des stories
- [x] Chaque story est une tranche livrable de bout en bout, pas une couche technique. s13 laisse le membre invité sans droit métier jusqu'à s14/s15. C'est assumé et documenté, donc acceptable.
- [ ] Chaque critère d'acceptation peut devenir un test. s02 AC4 renvoie à des stories ultérieures (voir Constats).
- [x] Les notes agentiques sont présentes et utiles dans les 18 stories.
- [x] Une complexité est notée partout. Aucun 5. Chaque 4 (s07, s11, s12, s13, s14, s17) indique son risque.

## La liste dans son ensemble
- [x] L'ordre des dépendances est exécutable de haut en bas, sans cycle. s12 ne cite pas s04, mais s04 vient avant par transitivité (s11 → s09 → s06 → s04).
- [ ] Pas de référence en avant. Exception : s02 AC4 (voir Constats).
- [x] Les ids s01 à s18 sont bien formés, uniques et stables.
- [x] Pas de chevauchement entre stories. Les frontières sont nettes : s13 et s16 (invitations ou membres), s13 AC8 et s18 AC1 (taux fixé à la création ou modifié), s09 et s15 (même action, rôle étendu).

## Constats
- **major — s02-catalog** — AC4 : « il disparaît du catalogue proposé à la commande mais reste lisible dans les commandes et factures existantes ». Ce critère suppose les commandes (s04) et les factures (s06), qui sont planifiées plus tard. On ne peut pas l'écrire en test au moment de s02, alors qu'un test jugé faux arrête l'implémentation. Il faut le ramener à ce que s02 livre : un vin archivé quitte la liste active et reste lisible par son id, sans suppression physique. La partie « vin non archivé » est déjà dans s04 AC1, l'immuabilité de la facture dans s06 AC4.
- **major — s06-issue-invoice** — La règle « une commande facturée n'est plus annulable » n'a aucun critère. Elle est écrite seulement dans une note de s04. Or s04 AC4 ne peut pas la tester, puisque le statut « facturée » n'existe pas encore. Sans test, une commande facturée pourrait être annulée : le stock serait restitué et la commande sortirait du calcul des rappels (s12), ce qui revient à annuler une facture, exclusion du PRD. Il faut un critère dans s06 : l'annulation d'une commande « facturée » est refusée et le stock ne bouge pas.
- **minor — s02 / s05 / s06** — Aucun critère ne dit d'où vient le taux de TVA utilisé par s06 AC3 (totaux HT/TVA/TTC). La note de s02 dit de le stocker par vin ou par domaine, mais rien ne le fixe. Rien ne relie non plus la « mention d'exonération » de s05 AC1 au calcul de TVA de la facture.
- **minor — s05 / s06** — Le délai de paiement n'a pas de valeur par défaut, et rien ne dit s'il est obligatoire pour l'émission (s05 AC4). Pourtant s06 AC1 calcule l'échéance avec lui.
- **minor — s11-overdue-reminders** — Une relance en échec (AC6) compte-t-elle comme « relancée » pour AC1 et AC2 ? Selon la réponse, la tâche réessaie le lendemain ou attend N jours. Cela touche directement le critère de succès « chaque facture en retard a reçu au moins une relance ».
- **minor — s12-order-reminders** — Plusieurs cas ne sont pas précisés :
  - un rappel en échec : rien d'équivalent à s11 AC6, et on ne sait pas s'il compte comme « dernier rappel » ;
  - le sens de « chaque mois » : mois calendaire ou 30 jours ;
  - le contenu du rappel quand le contact du domaine, facultatif selon la note de s05, n'est pas saisi.
- **minor — s12-order-reminders (périmètre)** — L'historique des rappels sur la page de modification (AC4) n'est validé que dans l'en-tête de `docs/stories.md`. Le PRD ne l'écrit qu'en creux, dans l'exclusion. Pour fermer la frontière, l'inscrire dans la ligne « Rappels de commande » du PRD.
- **minor — s18-commissions** — La note « pas de cas taux absent » ne tient pas pour les factures d'agent émises entre la livraison de s14 et celle de s18. Elles n'ont pas de taux figé à l'émission. Si l'agent a été retiré entre-temps (s16 supprime l'appartenance qui porte le taux), son taux est perdu. Il faut dire comment ces factures sont traitées.
- **minor — s13-invite-member** — Trois comportements manquent :
  - une nouvelle invitation pour une adresse déjà en attente ou déjà membre ;
  - le traitement provisoire d'une adresse qui a déjà un compte, laissé au plan sans critère (« refuser proprement ou renvoyer vers la connexion ») ;
  - un échec d'envoi de l'e-mail d'invitation.
- **minor — s16 / s17** — On ne sait pas ce qui se passe à la connexion d'un compte qui n'a plus aucun domaine, après retrait de son seul domaine.

## Verdict
Le périmètre est entièrement couvert, rien ne déborde, et l'ordre des dépendances est sain. Il reste deux défauts major, chacun corrigeable en une ligne de markdown. s02 est la deuxième story à exécuter, et son critère AC4, tel qu'il est écrit, arrêterait l'implémentation. Il faut les corriger avant la `/ztp-research` des stories concernées. Les minors peuvent être tranchés en research ou en plan.

Max severity: major
Stories ready: no
