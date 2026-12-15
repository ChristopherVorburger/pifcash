---
paths:
  - "**/src/features/*/repository.ts"
  - "**/src/features/*/service.ts"
---
# transactions — le service orchestre, le repository exécute

- `repository.ts` exporte `withTransaction(fn)`, qui ouvre `db.transaction` et passe la transaction `tx` à `fn`.
- Chaque fonction du repository accepte une `tx` optionnelle en dernier argument, et l'utilise à la place de `db` quand elle est fournie.
- Une règle qui touche plusieurs tables (numéro de facture, lignes, stock) s'exécute dans un seul `withTransaction`, appelé par le service. Jamais un `MAX()+1` ni une lecture suivie d'une écriture hors verrou.
- Modifier ou supprimer, c'est une seule écriture filtrée par id et domaine, avec `RETURNING`, dans un `withTransaction`. Pas de lecture préalable. Le service vérifie la ligne renvoyée (ADR 023) : aucune ligne répond « introuvable », un contrôle qui échoue (rattachement d'un agent) lève une erreur, et la transaction est annulée.
- Un e-mail ou un appel externe part après le commit, jamais dans la transaction.
