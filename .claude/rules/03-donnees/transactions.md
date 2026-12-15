---
paths:
  - "**/src/features/*/repository.ts"
  - "**/src/features/*/service.ts"
---
# transactions — le service orchestre, le repository exécute

- `repository.ts` exporte `withTransaction(fn)`, qui ouvre `db.transaction` et passe la transaction `tx` à `fn`.
- Chaque fonction du repository accepte une `tx` optionnelle en dernier argument, et l'utilise à la place de `db` quand elle est fournie.
- Une règle qui touche plusieurs tables (numéro de facture, lignes, stock) s'exécute dans un seul `withTransaction`, appelé par le service. Jamais un `MAX()+1` ni une lecture suivie d'une écriture hors verrou.
- Un e-mail ou un appel externe part après le commit, jamais dans la transaction.
