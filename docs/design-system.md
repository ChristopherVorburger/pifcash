# Design system — PifCash

## Direction
Direction A « Registre », choisie par le porteur du projet (DS-02) : un outil de gestion sobre,
lisible au premier coup d'œil, lie-de-vin comme seule couleur de marque, chiffres tabulaires.
Vitrines : `docs/design/` (`design-system.html`, `blocks.html`, `app.html`, styles dans
`showcase.css`) — des références, régénérées quand ce fichier change ; jamais la source.

## Technos de style

| Sujet | Choix |
| --- | --- |
| Écriture du style | Tailwind CSS 4, branché sur les tokens (jamais de couleur en dur) — [ADR 024](decisions/024-style-tailwind-shadcn.md) |
| Bibliothèque de composants | shadcn/ui, style `radix-nova`, primitives Radix, thémée avec les tokens |
| Icônes | Lucide (`lucide-react`) |
| Thème clair et sombre | next-themes, classe `.dark` sur `<html>`, préférence système par défaut |
| Police | Hanken Grotesk (400 à 700), auto-hébergée par `next/font/google` |

## Tokens
Noms shadcn, valeurs reprises telles quelles de `docs/design/showcase.css`.

- Couleurs (clair / sombre) :

| Token | Clair | Sombre | Usage |
|---|---|---|---|
| `background` | #f6f7f8 | #12161b | fond de page |
| `foreground` | #1a1f26 | #e8ecf0 | texte |
| `card` / `popover` / `secondary` | #ffffff | #1a2027 | surfaces (listes, tableaux, champs, modales) |
| `muted` / `skeleton` | #eceef1 | #252c35 | fonds neutres, squelettes de chargement |
| `muted-foreground` | #5d6673 | #9aa5b2 | texte secondaire |
| `primary` / `ring` | #5b1f36 | #e0a3bb | marque lie-de-vin, action principale, focus |
| `primary-foreground` | #fbf6f8 | #2a0f1a | texte sur `primary` |
| `accent` | #f6f7f8 | #12161b | survol |
| `border` | #e3e6ea | #2a323c | filets des listes, tableaux, cartes |
| `input` | #878f9b | #646f7c | contour des champs (3:1, voir Contrastes) |
| `destructive` | #b4232d | #ff8a8f | erreur, en retard, action destructive |
| `destructive-subtle` | #fbeaeb | #3a1c20 | fond d'une alerte ou d'une ligne en retard |
| `warning` | #7a5a00 | #e2c169 | à payer, échéance proche |
| `success` | #2f6b46 | #7fc79a | payée, enregistré |
| `overlay` | rgb(0 0 0 / 0.4) | idem | fond derrière une modale |
| `sidebar-*` | | | reprennent surface, texte secondaire et `primary` |

- Typographie : Hanken Grotesk ; `text-xs` 12 px, `text-sm` 13 px, `text-md` 15 px (corps),
  `text-lg` 20 px (titre de page), interligne 1,4 ; graisses 400, 500, 600, 700 ; chiffres
  tabulaires sur tout le `body`.
- Espacement / rayon : l'échelle Tailwind par 4 px (`1` = 4 px … `8` = 32 px), celle de la
  vitrine ; rayon `--radius` 6 px (`rounded-lg`). Point de rupture `desk` à 900 px.

Défini dans : `src/app/globals.css` (`:root`, `.dark`, `@theme`, `@theme inline`).

## Available components

| Composant | Source | Usage |
|---|---|---|
| `Button` | shadcn, `src/shared/ui/button.tsx` | `default` = action principale, `outline` = action secondaire, `destructive` = texte rouge sur surface, `ghost` = icône |
| `Toggle`, `ToggleGroup` | shadcn | variante `chip` : pilules de filtre |
| `Table` | shadcn | base de `ResourceTable` |
| `Input`, `Select`, `Label`, `Field` | shadcn | champs de formulaire ; `FieldError`, `FieldDescription` |
| `Dialog` | shadcn | confirmation ; sans flou, fond `overlay` |
| `Skeleton` | shadcn | chargement |
| `Badge` | shadcn | variantes `late`, `due`, `paid` : statut en texte coloré |
| `Alert` | shadcn | `destructive` = erreur, `success` = confirmation enregistrée |
| `Separator` | shadcn (dépendance) | — |
| `ThemeProvider`, `ThemeToggle` | ici, `src/shared/ui/` | thème clair / sombre |

Blocs (`src/shared/ui/blocks/`), neutres : ils reçoivent leurs données et leur état par props.

| Bloc | Variantes et états |
|---|---|
| `StatusFilter` | pilules à choix unique, toujours une active, compteur facultatif |
| `ResourceList` | liste mobile ; `status` `loading` / `error` / `ready` (vide si aucun élément) ; ligne `tone` `default` / `danger` ; ligne cliquable si `href` |
| `ResourceTable` | tableau bureau ; mêmes états ; colonnes `align` `start` / `end` ; défilement horizontal sous 680 px |
| `FormShell`, `FormField` | `status` `idle` / `submitting` / `saved` ; erreur de saisie par champ |
| `ConfirmDialog` | ouverte, ou avec une erreur de champ ; reçoit une action serveur |
| `AppNav` | `bottom` (barre du bas, mobile) / `side` (menu de gauche, bureau) |
| `EmptyState`, `ErrorState` | vide et erreur, communs aux listes et tableaux |

## Layout and page templates
- Layout : `src/shared/ui/layout/app-shell.tsx` — `AppShell` : menu de gauche de 220 px fixe
  au-delà de 900 px, barre du bas en dessous ; zone principale de 980 px au plus.
  `PageHeader` (titre, contexte = domaine actif, actions, retour) fait la barre du haut.
- Gabarits (`src/shared/ui/layout/page-templates.tsx`) : liste → `ListPage` (en-tête, barre
  d'outils, liste) · détail → `DetailPage` (en-tête avec retour, `FactList`, `ActionsBar`,
  `PageSection`) · formulaire → `FormPage` (en-tête, formulaire de 420 px au plus).

Le layout se branche dans `src/app/(app)/layout.tsx` avec la première story qui crée un écran
connecté. L'écran d'une story part d'un de ces gabarits ; un écran qui n'entre dans aucun est un
manque du design system, à signaler.

## Contrastes
Mesurés une fois, sur le rendu réel (`pnpm dev`, feuille `globals.css`), le 2026-12-22, en clair / sombre.
Tous les textes passent AA (4,5:1).

| Texte / surface | Clair | Sombre |
|---|---|---|
| `foreground` / `background`, `card`, `muted`, `destructive-subtle` | 15,44 · 16,56 · 14,25 · 14,25 | 15,30 · 13,82 · 11,87 · 12,94 |
| `muted-foreground` / `background`, `card`, `muted`, `destructive-subtle` | 5,42 · 5,81 · 5,00 · 5,00 | 7,26 · 6,56 · 5,64 · 6,14 |
| `primary-foreground` / `primary` | 11,59 | 8,57 |
| `primary` / `background`, `card` | 11,56 · 12,40 | 8,76 · 7,91 |
| `destructive` / `card`, `background`, `destructive-subtle` | 6,52 · 6,08 · 5,61 | 7,25 · 8,03 · 6,79 |
| `warning` / `card`, `background` | 6,38 · 5,95 | 9,43 · 10,43 |
| `success` / `card`, `background` | 6,34 · 5,91 | 8,23 · 9,11 |
| `sidebar-foreground` / `sidebar` | 5,81 | 6,56 |

Contour de champ (WCAG 1.4.11, 3:1) : `input` / `card`, `background` = 3,26 · 3,04 en clair,
3,21 · 3,55 en sombre. Corrigé ici : la vitrine avait #e3e6ea / #2a323c (1,25:1) ;
`showcase.css` porte désormais `--line-input`. Les textes désactivés (`opacity-50`) sont
exemptés par WCAG.

## Themes and form factors
Clair et sombre, sur téléphone (barre du bas) et sur bureau (menu de gauche, tableau au lieu de
la liste). Chaque écran tient les quatre combinaisons.

## UI patterns
- Formulaires : `FormShell` + `FormField` ; libellé au-dessus, aide en 12 px, l'erreur
  remplace l'aide et colore la bordure ; pendant l'envoi tout est désactivé et le bouton dit
  « Enregistrement… ».
- États : chaque liste ou tableau a ses quatre états — rempli, vide (`EmptyState`, avec
  l'action qui en sort), chargement (squelettes), erreur (`ErrorState`, avec « Réessayer »).
- Retours : enregistré → `Alert` `success` à la place du formulaire ; action risquée →
  `ConfirmDialog` ; statuts par `Badge` (`late`, `due`, `paid`) ; une ligne en retard prend
  `tone="danger"`.

## Do / Don't
- ✅ Couleurs, tailles et rayons par les classes Tailwind des tokens (`bg-card`, `text-muted-foreground`).
- ✅ Montants alignés à droite, en gras, chiffres tabulaires.
- ✅ Un écran part d'un gabarit et des blocs ; un besoin non couvert se signale.
- ❌ Aucune couleur en dur (`#…`, `bg-black/10`), aucune classe `dark:` qui contourne un token.
- ❌ Pas de deuxième couleur de marque, pas d'ombre portée, pas de flou.
- ❌ Pas d'import de `@/shared/ui` qui tire des données : il reste de la présentation.
