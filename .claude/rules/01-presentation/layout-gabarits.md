---
paths:
  - "**/src/app/**/*.tsx"
  - "**/src/shared/ui/layout/**"
---
# layout-gabarits — toute page dans le layout, chaque page dans son gabarit

- Tout écran connecté vit dans `src/app/(app)/` et s'affiche dans son `AppShell`. Aucune page ne refait sa barre ou son menu.
- Une page suit le gabarit de son type : `ListPage`, `DetailPage` ou `FormPage` (`src/shared/ui/layout/page-templates.tsx`). Zones décrites dans `docs/design-system.md`, « Layout and page templates ».
- Un écart de structure se corrige dans le gabarit, jamais dans la page.
- Un écran qui n'entre dans aucun gabarit, une recherche ou une pagination : demande avant de l'ajouter.

## Comment vérifier
Depuis la racine du dépôt, chaque commande sort vide.

```bash
# pages de (app) sans gabarit ; une page listée est juste si le composant de feature qu'elle rend utilise le gabarit
grep -rL 'layout/page-templates' 'src/app/(app)' --include='page.tsx'
# barre ou menu hors du layout
grep -rnE '<(nav|header|aside)\b|/(app-shell|active-nav|app-nav|user-menu)"' src --include='*.tsx' | grep -vE '^src/(shared/ui/|app/\(app\)/layout\.tsx)'
```

Anchor: src/app/(app)/invoices/page.tsx
