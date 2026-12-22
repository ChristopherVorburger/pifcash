# Glossaire FR → EN

Le code est en anglais, les textes affichés en français (ADR 022). Un terme métier a une seule traduction : celle-ci. Un terme absent est ajouté ici avant d'être codé.

| Français | Code | Note |
|---|---|---|
| domaine | `organization` | plugin organization de Better Auth (ADR 009) |
| client | `customer` | |
| commande | `order` | |
| vin | `wine` | |
| catalogue | `catalog` | dossier de feature |
| facture | `invoice` | |
| avoir | `creditNote` | |
| relance (d'impayé) | `reminder` | |
| rappel (de commande) | `orderReminder` | distinct de `reminder` |
| équipe | `team` | |
| e-facture | `e-invoicing` | dossier de feature ; `eInvoicing` en identifiant |
| dépense | `expense` | |
| vigneron | `owner` | rôle |
| agent | `agent` | rôle |
| comptable | `accountant` | rôle |
| dépanneur | `support` | rôle |

Forme selon l'usage : dossier de feature en kebab-case (`credit-notes`), identifiant en camelCase (`creditNote`), table au pluriel en snake_case (`credit_notes`, ADR 008).
