---
paths:
  - "**/src/**"
---
# erreurs — attendue ou inattendue

- Une fonction qui échoue lève une `Error` avec un message explicite. Jamais d'échec silencieux, jamais de `catch` vide.
- Une erreur attendue (refus de droits, saisie invalide, objet introuvable) lève `UserFacingError` (`src/shared/errors.ts`, classe du socle, créée directement dans `src/shared/`). Son message, en français, est écrit pour l'utilisateur.
- L'action attrape seulement `UserFacingError` et renvoie son message au formulaire. Toute autre erreur remonte au `error.tsx` de Next, qui affiche un message générique et jamais le texte de l'erreur.
