---
validated: yes
track: chore
---
# Plan — Chore readme

Branch: `chore/readme`

## Goal
Écrire le `README.md` du livrable du jalon 04 : ce que fait le projet, comment l'installer, le
démarrer et lancer tous les tests.

## Done when
- Depuis un clone propre, les seules commandes du README, dans l'ordre, suffisent : `pnpm install`,
  configuration, `pnpm db:up`, `pnpm dev` (la page d'accueil répond 200), `pnpm db:test:reset`,
  `pnpm test:unit`, `pnpm test:integration`, `pnpm e2e` sortent à 0.
- Le README dit où est le CRUD de référence et comment lancer ses tests ; ces commandes sortent
  aussi à 0 dans le même clone.
- Il dit ce qui n'existe pas encore : ni authentification, ni donnée réelle, écrans d'exemple.
- Aucun mot de passe écrit dans le fichier ; tous les liens internes existent.
- 100 lignes au plus.

## Files
- `README.md` (nouveau)
- `docs/plans/readme.md`

## Contenu
1. **PifCash** : deux ou trois phrases tirées de `docs/prd.md`, et l'état du projet.
2. **Prérequis** : Node 26 et pnpm 12 (versions utilisées), Docker. `gitleaks` seulement pour commiter.
3. **Installer** : clone, `pnpm install`, puis `.env` et `.env.test.local` créés à partir de
   `.env.example`, avec un mot de passe tiré au hasard par `openssl rand -hex 16`. Où changer les
   ports si 5433, 1025 ou 8025 sont pris.
4. **Démarrer** : `pnpm db:up`, `pnpm dev`, adresse de l'application et de Mailpit.
5. **Tester** : reset, unitaire, intégration, un seul fichier, E2E et son navigateur à installer.
6. **CRUD de référence** : le catalogue de vins vit dans `sandbox/st04-crud`, volontairement hors de
   `main` ; pourquoi, et comment lancer ses tests.
7. **Décisions** : liens vers `docs/decisions/`, `docs/architecture.md`, `docs/design-system.md`,
   `.claude/rules/` et la stratégie de tests.

## Escalation check
- Code produit, migration, autorisation, contrat d'API, règle métier, dépendance : non,
  documentation seule.

## Verification
- Liens internes : chaque chemin cité existe.
- Clone propre dans un dossier temporaire, avec d'autres ports que ceux de la base du membre, qui
  reste intacte. L'agent lance les commandes du README ; le membre lance les resets.
- Ni lint, ni typecheck, ni build à part : aucun code ne change, et les hooks les relancent.

## Tasks (ordered)
1. [x] Écrire `README.md`.
2. [x] Vérifier les liens.
3. [x] Suivre le README dans un clone propre, sur `main` puis sur la branche du CRUD, et noter les
   codes de sortie.

## Résultat du clone propre (2026-12-29)
Ports 5434, 1026 et 8026, dossier `pifcash-clean`. Toutes les commandes du README sortent à 0.
- `main` (`d1b69ff`) : 6 pages en 200 ; 6 tests unitaires, 1 d'intégration, 1 E2E.
- `sandbox/st04-crud` (`4fcc15f`) : 9 tests unitaires, 2 d'intégration, 2 E2E.
- Non essayé : macOS, et une machine sans navigateur Playwright déjà installé.
