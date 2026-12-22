# Design system — PifCash

Direction validée : A « Registre » (DS-02). Les tokens font foi dans `docs/design/showcase.css` ;
vitrines : `docs/design/design-system.html`, `blocks.html`, `app.html`.

## Technos de style

| Sujet | Choix |
| --- | --- |
| Écriture du style | Tailwind CSS, branché sur les tokens (jamais de couleur en dur) |
| Bibliothèque de composants | shadcn/ui, thémée avec les tokens |
| Icônes | Lucide |
| Thème clair et sombre | via shadcn : next-themes, classe `.dark` sur `<html>`, préférence système par défaut |

Tailwind remplace le « sans Tailwind » de l'ADR 002 : un nouvel ADR l'acte pendant l'implémentation.
