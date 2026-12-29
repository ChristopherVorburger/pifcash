---
paths:
  - "**/src/**"
---
# erreurs — attendue ou inattendue

- Une fonction qui échoue lève une `Error` avec un message explicite. Jamais d'échec silencieux, jamais de `catch` vide.
- Une erreur attendue (refus de droits, saisie invalide, objet introuvable) lève `UserFacingError` (`src/shared/errors.ts`, classe du socle, créée directement dans `src/shared/`). Son message, en français, est écrit pour l'utilisateur.
- L'action attrape seulement `UserFacingError` et renvoie son message au formulaire. Toute autre erreur remonte à `src/app/error.tsx`, à la racine : composant client (`"use client"`) qui reçoit `error` et `retry`, affiche un message générique en français et un bouton qui appelle `retry()`. Il n'affiche jamais `error.message`.
- Seule exception : pendant l'envoi d'un formulaire, l'action laisse remonter l'erreur inattendue et c'est le formulaire qui l'attrape (`unstable_rethrow` d'abord, pour laisser passer `redirect`). Il passe un message générique à `FormShell` par `error`, et la saisie reste en place.
