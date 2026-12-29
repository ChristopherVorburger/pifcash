# Index des rules

L'index de référence est le tableau « Zone rules » de `AGENTS.local.md`, assemblé dans `AGENTS.md` par `install.sh`. Pour chaque rule, il donne ses chemins (quand la lire) et ce qu'elle couvre. Ce fichier ne le recopie pas.

## Rangement de `.claude/rules/`, par couche
- `00-general/` : ce qui vaut pour tout `src/`.
- `01-presentation/` : routes, actions serveur et interface (design system, gabarits, implémentation).
- `02-services/` : règles métier, autorisation, validation, adaptateurs.
- `03-donnees/` : connexion, repositories, transactions.

## Quand une rule est lue
- Claude Code la charge dès qu'il lit un fichier qui correspond à ses `paths:`.
- Codex lit le tableau dans `AGENTS.md` et ouvre la rule avant d'éditer la zone.

## Ajouter une rule
Un fichier dans le dossier de sa couche, une ligne dans le tableau, puis relancer `install.sh`.
