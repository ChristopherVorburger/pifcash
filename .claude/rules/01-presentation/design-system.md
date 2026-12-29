---
paths:
  - "**/src/**/*.tsx"
  - "**/src/app/globals.css"
---
# design-system — les tokens, les blocs, et quoi faire face à un écart

- Lis `docs/design-system.md` avant de créer ou de modifier un écran : ses tokens, ses composants et ses blocs font foi.
- Couleurs, tailles de texte et rayons viennent des tokens. Aucune couleur en dur, aucune ombre portée, aucun flou, même si on te le demande : cite cette rule et propose le token ou la variante qui existe.
- Pas de classe `dark:` hors des composants de base (`src/shared/ui/*.tsx`) : le token porte déjà les deux thèmes.
- Un écran compose les blocs de `src/shared/ui/blocks/`. Une variante étend le bloc existant, jamais une copie sous un autre nom.
- Un besoin non couvert est un écart : arrête-toi et demande. Note-le dans « Design system gaps » du `design.md` de la story, s'il existe. Ne le comble jamais de toi-même.
- Un token ou un bloc ajouté met à jour `docs/design-system.md` et les vitrines de `docs/design/` dans le même commit.

## Comment vérifier
Depuis la racine du dépôt, chaque commande sort vide.

```bash
# couleurs en dur
grep -rnE '#[0-9a-fA-F]{3,8}\b|(rgb|hsl|oklch)a?\(|-(black|white|(red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone)-[0-9]+)\b' src --include='*.tsx'
# ombres portées et flou
grep -rnE '\b(shadow-(2xs|xs|sm|md|lg|xl|2xl)|(backdrop-)?blur(-[a-z0-9]+)?)\b' src --include='*.tsx'
# dark: hors des composants de base
grep -rnE '\bdark:' src --include='*.tsx' | grep -vE '^src/shared/ui/[^/]+\.tsx:'
```

Anchor: src/shared/ui/blocks/resource-list.tsx
