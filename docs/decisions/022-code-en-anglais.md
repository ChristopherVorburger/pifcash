# ADR 022 — Code en anglais, textes affichés en français

- Status: accepted
- Date: 2026-12-15
- Scope: framing

## Context
Le code mélangeait les deux langues : features nommées en français (`factures`, `relances`), tables déjà en anglais dans l'ADR 008 (`users`, `invoices`). Le CRUD de test « dépenses » l'a montré : un même concept s'écrivait `depense`, `expense` ou `montant` selon le fichier. Sans règle, chaque agent choisit, et un nom métier n'a plus une seule traduction.

## Decision
Tout ce qui est du code est en anglais : identifiants, fichiers, dossiers, tables, colonnes, clés de traduction. Le français est réservé aux textes affichés à l'utilisateur (libellés, messages d'erreur, e-mails). Chaque terme métier a une seule traduction, fixée dans `docs/glossary.md` ; un terme absent du glossaire y est ajouté avant d'être codé.

## Considered options
- Tout en français — rejeté : les bibliothèques, Better Auth (`organization`) et l'ADR 008 sont déjà en anglais, le code serait mixte de toute façon.
- Laisser libre — rejeté : c'est ce qui a produit trois noms pour un même concept.

## Consequences
Un nom de code se retrouve sans hésiter à partir du glossaire. Les docs de cadrage restent en français et parlent de « domaine » ; le code dit `organization`. Rien n'est à renommer dans `src/`, aucune feature n'existe encore.
