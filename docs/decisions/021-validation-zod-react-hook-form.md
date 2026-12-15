# ADR 021 — Validation avec Zod, formulaires avec React Hook Form

- Status: accepted
- Date: 2026-12-15
- Scope: framing

## Context
Chaque feature reçoit des saisies (formulaires) et des appels externes (webhook, cron). Il faut décrire la forme des données une seule fois, la vérifier côté serveur, et afficher les erreurs dans le formulaire.

## Decision
Zod 4 décrit les données d'entrée de chaque feature, dans `src/features/<feature>/validation.ts`. Le service revalide toujours avec ce schéma : c'est lui qui fait foi. React Hook Form gère les formulaires côté client, branché sur le même schéma par `zodResolver` (`@hookform/resolvers`), pour afficher les erreurs sans aller-retour. Les trois paquets sont ajoutés par la première story qui a un formulaire.

## Considered options
- Validation à la main dans le service — rejetée : du code répétitif, et aucun type déduit des règles.
- Validation seulement côté client — rejetée : une action serveur peut être appelée sans le formulaire (ADR 010).

## Consequences
Un seul schéma pour le client et le serveur. `validation.ts` n'importe que Zod, puisqu'il est aussi chargé dans le navigateur. La story qui ajoute ces paquets passe en voie full (ajout de dépendance).
