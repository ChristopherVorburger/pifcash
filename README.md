# PifCash

PifCash sera une application web pour les petits vignerons qui vendent aux restaurants : catalogue de vins, clients, commandes, factures et suivi des paiements. Son pari : des relances d'impayés envoyées automatiquement par e-mail font payer les restaurants plus vite. Le détail est dans [le PRD](docs/prd.md).

**État : projet en construction, pas encore en production.** Il n'y a ni connexion, ni compte, ni envoi d'e-mail, et aucune table en base. La page d'accueil n'affiche que le nom du produit ; les autres écrans sont vides ou montrent des données d'exemple écrites dans le code, et n'enregistrent rien.

## Prérequis

- Linux ou macOS, Git et `openssl`.
- Node.js 26 et [pnpm](https://pnpm.io/installation) 12 : les versions utilisées ici, aucune autre n'a été essayée.
- Docker avec Compose, démarré.
- [gitleaks](https://github.com/gitleaks/gitleaks), seulement pour commiter : le hook de pre-commit le lance, avec le lint, le typage et les tests.

## Installer

```bash
git clone https://github.com/ChristopherVorburger/pifcash.git
cd pifcash
pnpm install
```

Crée ensuite la configuration locale. Ce bloc tire un mot de passe au hasard et l'écrit dans `.env` (développement) et `.env.test.local` (base de test), deux fichiers ignorés par Git. Si l'un des deux existe déjà, il ne touche à rien.

```bash
if [ -e .env ] || [ -e .env.test.local ]; then
  echo "Configuration déjà présente, rien n'est modifié."
else
  DB_PASSWORD=$(openssl rand -hex 16)
  sed -e "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=$DB_PASSWORD|" -e "s|<POSTGRES_PASSWORD>|$DB_PASSWORD|" .env.example > .env
  sed -n "s|^DATABASE_URL=.*|&_test|p" .env > .env.test.local
fi
```

Si un port est déjà pris, change-le avant de démarrer :

- PostgreSQL (5433) : `POSTGRES_PORT` et `DATABASE_URL` dans `.env`, puis `DATABASE_URL` dans `.env.test.local`.
- Mailpit (1025 et 8025) : `MAILPIT_SMTP_PORT` et `MAILPIT_UI_PORT` dans `.env`.

## Démarrer

```bash
pnpm db:up
pnpm dev
```

- Application : <http://localhost:3000>. Écrans d'exemple : `/orders`, `/invoices`, `/customers`, `/wines`, `/organization`. Pour un autre port : `PORT=3001 pnpm dev`.
- Mailpit, la boîte mail locale : <http://localhost:8025>. Elle reste vide tant que l'application n'envoie rien.

`Ctrl+C` arrête l'application. `docker compose down` arrête PostgreSQL et Mailpit sans effacer les données.

## Tester

Arrête d'abord `pnpm dev` : Next.js refuse deux serveurs de développement dans le même dossier, et les tests E2E lancent le leur (port 3100). PostgreSQL doit tourner (`pnpm db:up`).

```bash
pnpm db:test:reset
pnpm test:unit
pnpm test:integration
pnpm exec playwright install chromium
pnpm e2e
```

- `pnpm db:test:reset` crée la base `pifcash_test` si elle manque et **vide toutes ses tables**. Le reset, les tests d'intégration et l'E2E refusent une base qui n'est pas locale ou dont le nom ne finit pas par `_test`.
- `playwright install` télécharge le navigateur, une seule fois. Sous Linux, s'il manque des bibliothèques système : `pnpm exec playwright install-deps chromium` (demande les droits administrateur).
- `pnpm test` lance les tests unitaires et d'intégration ensemble.
- Un seul fichier : `pnpm vitest run src/shared/lib/test-db-target.test.ts`.

## CRUD de référence

L'exemple complet, du formulaire à la base avec ses tests, est un catalogue de vins : ajouter un vin et lister les vins, sans modification ni suppression. Il vit sur la branche [`sandbox/st04-crud`](https://github.com/ChristopherVorburger/pifcash/tree/sandbox/st04-crud), dans `src/features/catalog/`.

Il reste volontairement hors de `main` : c'est un exemple jetable, sans connexion, où le domaine viticole est fixé dans le code. Le vrai catalogue sera la story `s02-catalog` ([stories](docs/stories.md)), après l'inscription et la connexion.

Pour lancer ses tests, fais d'abord toute la section « Tester » : sur cette branche, le reset ne crée pas la base de test. Garde aussi cette page ouverte, la branche n'a pas de README.

```bash
git switch sandbox/st04-crud
pnpm install
pnpm db:test:reset
pnpm test:unit
pnpm test:integration
pnpm e2e
```

Ici, le reset crée aussi la table `wines` et la remplit d'exemples, et l'E2E utilise le port 3104. Pour revenir : `git switch main`, puis `pnpm install`.

## Décisions et règles

- [Architecture](docs/architecture.md) et [décisions, une par fichier](docs/decisions/)
- [Design system](docs/design-system.md)
- [Règles de code par zone](.claude/rules/) et [stratégie de tests](.claude/rules/00-general/strategie-tests.md)
