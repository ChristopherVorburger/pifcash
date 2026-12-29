---
paths:
  - "**/src/**/*.tsx"
---
# implementation-ui — coder un écran avec les composants du projet

- Un composant de `src/shared/ui/` ne se recrée pas : ailleurs, ni balise native équivalente (`<button>`, `<input>`, `<table>`…), ni import direct de `radix-ui`.
- Une seule librairie d'icônes : `lucide-react`.
- Une liste passe ses vrais états au gabarit : `loading`, `error` et vide. Jamais `status="ready"` figé sur de vraies données.
- Un bouton qui lance une action est désactivé et change de libellé pendant l'envoi. `FormShell` le fait déjà.
- Un champ passe par `FormField` : label au-dessus, message d'erreur sous le champ.
- Jamais la bulle d'erreur du navigateur : `FormShell` la coupe (`noValidate`). Le message vient du schéma Zod de la feature et passe à `FormField` par `error`.
- Un écran se regarde sur téléphone et sur bureau, en clair et en sombre.

## Comment vérifier
Depuis la racine du dépôt, chaque commande sort vide.

```bash
# balises natives ou primitives Radix hors de src/shared/ui/
grep -rnE '<(button|input|select|textarea|table|form|dialog)\b|from "radix-ui"' src --include='*.tsx' | grep -v '^src/shared/ui/'
# autre librairie d'icônes
grep -nE '"(react-icons|@heroicons/|@tabler/icons|@phosphor-icons/|@radix-ui/react-icons|@fortawesome/|@mui/icons)' package.json
```

À l'œil, sur l'écran de la story : les états vide, chargement et erreur de chaque liste, puis les quatre combinaisons téléphone / bureau × clair / sombre.

Anchor: src/app/(app)/organization/page.tsx
