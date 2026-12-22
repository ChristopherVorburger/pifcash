# Stratégie de tests · pifcash

## Définition de fini

Une story est finie quand :

| Contrôle | Commande | Quand |
|---|---|---|
| Tests unitaires et d'intégration | `pnpm test` | à chaque commit (hook pre-commit) |
| Typage | `pnpm typecheck` | à chaque commit (hook pre-commit) |
| Lint | `pnpm lint` | à chaque commit (hook pre-commit) |
| Secrets | `gitleaks git --pre-commit --redact --staged` | à chaque commit (hook pre-commit) |
| Build de production | `pnpm build` | à chaque push (hook pre-push) |
| E2E de la story | `pnpm db:test:reset` puis `pnpm e2e` (base de test, port 3104, jamais un serveur existant) | à la livraison (`/ztp-ship`) |

Et quand :
- la revue `/ztp-review` ne laisse aucun défaut critique ouvert (`Ship allowed: yes`) ;
- l'écran a été regardé (contrôle visuel via Playwright chromium) : une capture par thème et par format déclarés (aujourd'hui thème clair seul, bureau et mobile), rangées dans `.ztp/evidence/<id>/<écran>/` avec la liste des défauts et leur sort ;
- le test humain est passé (voir « Test humain »).

## Règles à protéger

| Règle | Si elle casse | Niveau | Fichier de test | État |
|---|---|---|---|---|
| Matrice rôle × action : refus par défaut ; vigneron, agent, comptable ; dépanneur refusé partout | Faille d'autorisation, dépanneur qui lit les factures | Unitaire, politique d'accès (seul test de la matrice) | `src/shared/auth/policy.test.ts` (chemin posé par s01) | à écrire |
| Un objet d'un autre domaine répond « introuvable », en lecture comme en écriture | Fuite entre domaines | Intégration, repository | `repository.test.ts` de chaque feature, un par repository | à écrire |
| Un agent n'accède qu'aux clients, commandes et factures de ses clients | Fuite au sein d'un domaine | Unitaire, service | `service.test.ts` de `customers`, `orders`, `invoices`, un par service | à écrire |
| Un refus du service devient un 403 | Action ouverte malgré le refus | Unitaire, action (une seule fois, sur une action représentative) | `src/features/customers/actions.test.ts` | à écrire |
| Entrées invalides refusées (prix ≤ 0, stock non entier, mot de passe < 12 caractères, e-mail invalide) | Données corrompues, sécurité affaiblie | Unitaire, schéma Zod | `validation.test.ts` de chaque feature | à écrire |
| Totaux HT, TVA et TTC en centimes entiers, TVA par vin, exonération à 0 | Facture fausse | Unitaire, service | `src/features/invoices/service.test.ts` | à écrire |
| Numérotation continue, sans trou, par domaine, même en concurrence | Facture illégale | Intégration, repository (transaction) | `src/features/invoices/repository.test.ts` | à écrire |
| Une facture émise est immuable, même si le catalogue ou le client change | Facture légale modifiée après coup | Intégration, repository | `src/features/invoices/repository.test.ts` | à écrire |
| Le stock ne devient jamais négatif sous deux commandes simultanées (le refus simple est une règle de service, testée par l'acceptation de s04) | Survente | Intégration, repository (transaction) | `src/features/orders/repository.test.ts` | à écrire |
| « En retard » = échéance dépassée (Europe/Paris) ; le jour même, la facture est encore « à payer » | Relance envoyée trop tôt, ou impayé jamais relancé | Unitaire, service, horloge injectée | `src/features/invoices/service.test.ts` | à écrire |
| Relances : jamais deux fois la même relance le même jour | Spam au restaurateur | Unitaire, service | `src/features/reminders/service.test.ts` | à écrire |
| Relances : plus aucune relance une fois la facture payée | Client qui a payé relancé, relation commerciale abîmée | Unitaire, service | `src/features/reminders/service.test.ts` | à écrire |
| Relances : suspendues après un rebond, jusqu'au changement de l'e-mail de facturation | Envois vers une adresse morte, réputation d'envoi du domaine abîmée | Unitaire, service | `src/features/reminders/service.test.ts` | à écrire |
| Commission = HT × taux figé, arrondie au centime, « due » seulement une fois la facture payée | Argent dû à l'agent faux | Unitaire, service | à fixer par s18 | à écrire |
| Webhook Resend : une signature absente ou invalide ne modifie rien | Statuts falsifiés depuis Internet, relances coupées | Unitaire, adaptateur e-mail | à fixer par s07 | à écrire |
| Désabonnement : ouvrir le lien (GET) ne modifie rien | Restaurateurs désabonnés par les antivirus, rappels de commande coupés | Unitaire, route | route de désabonnement, à fixer par s12 | à écrire |
| Désabonnement : un jeton altéré ou inconnu affiche une page neutre | Domaines utilisateurs de pifcash révélés | Unitaire, route | route de désabonnement, à fixer par s12 | à écrire |
| Suppression d'un compte : les factures restent, l'e-mail de l'agent reste figé dessus | Factures à conserver 10 ans effacées en cascade | Intégration, repository | à fixer par s24 | à écrire |
| Fermeture d'un domaine : tout est supprimé sauf les factures | Factures à conserver 10 ans effacées | Intégration, repository | à fixer par s25 | à écrire |
| Export CSV : les cellules qui commencent par `=`, `+`, `-` ou `@` sont échappées | Formule exécutée chez le comptable | Unitaire, helper d'export | feature `invoices`, à fixer par s10 | à écrire |
| Smoke : sans session → redirection vers la connexion ; se connecter, créer une commande, émettre la facture, la voir dans la liste | Le vigneron ne peut plus facturer | E2E, 1 scénario, déclaré dans `E2E smoke` | `e2e/issue-invoice.spec.ts` | à écrire |
| Sandbox ST-05 : un vin ajouté au catalogue est toujours là après rechargement | Le formulaire n'enregistre plus rien sans qu'aucun test unitaire ne le voie | E2E, 1 scénario (exemple de la leçon, sandbox jetable) | `e2e/catalog-add-wine.spec.ts` | écrit, rouge vérifié |
| Statuts de facture lisibles (à payer, en retard, payée), écran utilisable sur téléphone | Erreur de lecture, outil inutilisable chez le client | Contrôle visuel, captures bureau et mobile | `.ztp/evidence/<id>/<écran>/` (ex. `st04-crud/catalogue/`) | fait sur le sandbox |

## Ce qu'on ne teste pas, et pourquoi

- Fonctionnement interne de Better Auth (hachage, cookies `HttpOnly`, expiration de ses jetons) : couvert par la bibliothèque ; notre configuration est vérifiée en revue.
- Délivrabilité réelle (SPF, DKIM, DMARC) : infrastructure, vérifiée au déploiement (`docs/deployment.md`) ; adaptateur e-mail factice en test.
- Le cron qui tourne chaque jour : surveillé par le heartbeat BetterStack (ADR 014), pas par la suite.
- Facturation électronique (s19 à s21) : hors lot initial, plateforme agréée et format non choisis ; à ajouter après leur research.
- Idempotence du webhook Resend : laissée au critère d'acceptation de s07 (AC6), sans ligne ici.

## Données de test

- Base de test : `<base>_test`, dédiée, dans le PostgreSQL 18 local lancé par `pnpm db:up` (port 5433) ; jamais la base de dev, jamais une base distante. `DATABASE_URL` de test dans `.env.test.local` (non versionné).
- Niveaux : `pnpm test:unit` (sans base), `pnpm test:integration` (vraie base, refuse un hôte non local ou une base sans suffixe `_test`). `pnpm test` lance les deux.
- Réinitialisation : `pnpm db:test:reset` — affiche l'hôte et la base, applique les migrations (`pnpm db:migrate`), vide les tables de `public`, puis lance le seed.
- Seed : déterministe, deux domaines fictifs (`seed-org-a`, `seed-org-b`), trois vins chacun (`scripts/test-db-seed.mts`). Les tests ne le lisent pas : chacun crée ses données.
- Comptes de test : — (pas encore d'authentification).

## Contrôles par neutralisation

Contrôle ponctuel : la règle est neutralisée à la main, seul son fichier de test est lancé, les rouges sont comptés, puis le code est restauré (`git diff --exit-code` sur le fichier, sortie 0).

| Date | Règle neutralisée | Neutralisation | Fichier lancé | Rouges | Restauré |
|---|---|---|---|---|---|
| 2026-12-22 | Prix ≤ 0 refusé à la création d'un vin | bloc `if` de `src/features/catalog/service.ts:19-21` commenté | `src/features/catalog/service.test.ts` | 1 sur 1 | oui, sortie 0 |
| 2026-12-22 | Un vin d'un autre domaine est introuvable | filtre `organizationId` retiré dans `findWine`, `src/features/catalog/repository.ts:27` | `src/features/catalog/repository.test.ts` | 1 sur 2 | oui, sortie 0 |

Couche action : pas de neutralisation, écart assumé. Le sandbox n'a ni session ni refus de droits (`src/features/catalog/actions.ts` fixe le domaine du seed), donc « un refus du service devient un 403 » n'a rien à protéger. Le contrôle sera fait sur `src/features/customers/actions.test.ts`, quand s01 posera la session.

## Points ouverts

- Arrondi de la TVA, par ligne ou sur le total : à fixer par la research de s06.
- « vin » et « commission » absents de `docs/glossary.md` : à ajouter avant de coder s02 et s18 (ADR 022).
- `E2E smoke` : à renseigner dans `AGENTS.local.md` quand `e2e/issue-invoice.spec.ts` existera.

## Test humain

Avant chaque livraison d'une story qui touche un écran (`/ztp-ship`), le membre fait lui-même le parcours de la story :
- Où : `pnpm dev` lancé dans le worktree de la story, d'abord en format téléphone (son téléphone ou le mode appareil des DevTools), puis sur bureau.
- Ce qu'il vérifie :
  - il comprend chaque champ et chaque bouton sans aide, et ne peut pas saisir dans le mauvais champ ;
  - les textes affichés sont justes, en français, avec les termes de `docs/glossary.md` ;
  - les montants et les statuts de facture (à payer, en retard, payée) se lisent d'un coup d'œil ;
  - le parcours s'enchaîne dans un ordre logique et l'action attendue est évidente ;
  - une saisie invalide affiche un message compréhensible, pas un écran d'erreur.
- Résultat : un défaut qui empêche de finir le parcours ou induit en erreur bloque la livraison ; les autres sont notés en issue.

## Le guide de décision

Pour chaque règle, réponds dans l'ordre :

1. Qu'est-ce qui casse si elle saute ? Données perdues, accès ouvert, argent, gêne visuelle.
2. Où vit-elle ? Service, accès aux données, politique d'accès, écran.
3. Quel est le test le plus simple qui la vérifie ? Unitaire avant intégration, intégration avant E2E.
4. Est-elle déjà testée ailleurs ? Si oui, pas de deuxième test.
5. Le risque vaut-il un test ? Si non, écris-la dans « Ce qu'on ne teste pas », avec la raison.
