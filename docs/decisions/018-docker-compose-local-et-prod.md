# ADR 018 — Docker Compose en local et sur le VPS

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Le développement local a besoin d'un PostgreSQL et d'un serveur SMTP de test ; la production doit lancer un conteneur de migration avant l'application (ADR 007), sans exposer la base (ADR 004).

## Decision
En local : `docker-compose.yml` lance PostgreSQL et Mailpit. En production : Docker Compose sur le VPS lance PostgreSQL (sans port publié), un conteneur de migration puis l'application. Le déclenchement du déploiement et le retour arrière sont des points ouverts de docs/deployment.md.

## Considered options
- PostgreSQL installé directement sur la machine de développement — rejeté : version et état propres à chaque poste, pas de base isolée par worktree.
- Application lancée par systemd sur le VPS, sans conteneur — rejeté : le conteneur de migration prévu par ADR 007 et l'image versionnée facilitent le retour arrière.

## Consequences
Même PostgreSQL partout. Docker est requis en local et sur le VPS.
