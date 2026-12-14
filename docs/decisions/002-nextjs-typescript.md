# ADR 002 — Next.js (App Router) en TypeScript strict

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Il faut un framework web full-stack pour le monolithe (ADR 001), utilisable depuis un ordinateur et le navigateur d'un téléphone. Le porteur du projet maîtrise React et Next.js ; les agents travaillent mieux sur une stack très répandue.

## Decision
Next.js 16, App Router, TypeScript en mode strict, généré par `create-next-app`. Le code vit sous `src/`, alias d'import `@/*`. Tailwind n'est pas installé par la fondation : l'outillage de style revient à /ztp-design-system.

## Considered options
- React Router v7 (ex-Remix) — rejeté : monolithe tout aussi viable, mais inconnu du porteur et moins connu des agents.
- SvelteKit — rejeté : changerait de langage de composants, sans gain pour ce périmètre.
- Tailwind dès la fondation — rejeté : c'est une décision de design system, prise à l'étape suivante.

## Consequences
Actions serveur et rendu serveur dans le même code. Les versions majeures de Next.js changent souvent des conventions : toute API se vérifie dans la doc de la version installée.
