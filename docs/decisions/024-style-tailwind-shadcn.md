# ADR 024 — Style : Tailwind CSS et shadcn/ui (Radix)

- Status: accepted
- Date: 2026-12-22
- Scope: framing

## Context
L'ADR 002 laisse l'outillage de style à /ztp-design-system. La direction « Registre » (DS-02)
est validée ; il faut l'écrire dans le code avec des tokens uniques, clair et sombre, et des
composants accessibles (modale, liste déroulante, filtres) sans les réécrire.

## Decision
Tailwind CSS 4 (chargeur `@tailwindcss/turbopack`), dont les utilitaires lisent les variables
de `src/app/globals.css`. shadcn/ui, style `radix-nova`, primitives Radix, composants copiés
dans `src/shared/ui/` et thémés avec ces tokens. Icônes Lucide, thème par next-themes.
Une route peut importer `@/shared/ui` (règle `routes`, ESLint), jamais le reste de `src/shared/`.

## Considered options
- CSS Modules sans bibliothèque — rejeté : modale, liste déroulante et filtres accessibles à écrire à la main.
- shadcn/ui sur Base UI (défaut de la CLI) — rejeté : Radix, plus documenté et mieux connu des agents.
- Une bibliothèque empaquetée (MUI, Mantine) — rejeté : thème plus difficile à plier aux tokens de la vitrine, code hors du dépôt.

## Consequences
Le code des composants vit dans le dépôt : une mise à jour shadcn se relit à la main. Une couleur
en dur ou une classe `dark:` qui contourne un token est un défaut de revue. Dépendances ajoutées :
tailwindcss, @tailwindcss/turbopack, radix-ui, shadcn, cn, class-variance-authority, lucide-react,
next-themes, tw-animate-css.
