# ADR 025 — Direction visuelle : « Registre »

- Status: accepted
- Date: 2026-12-29
- Scope: framing

## Context
PifCash a besoin d'une seule direction visuelle avant d'écrire ses tokens et ses composants. Trois
directions ont été dessinées pour le même écran, la liste des factures (s09), avec le même contenu :
`docs/design/directions/` (`a.html`, `b.html`, `c.html`). Les références de départ sont dans
`docs/design/references.md`.

Le porteur du projet a choisi le 2026-12-22 (DS-02). Cet ADR est écrit après coup, le 2026-12-29,
pour garder les raisons du choix.

## Decision
Direction A « Registre » :
- sa densité convient ;
- le fond rouge sur toute la ligne montre tout de suite qui doit de l'argent ;
- son aspect est neutre.

Jugée un peu terne, elle reçoit une touche de lie-de-vin.

## Considered options
- B « Le montant d'abord » — rejeté : totaux trop gros.
- C « Le statut en couleur » — rejeté : trop de couleur (raison précisée le 2026-12-29).

## Consequences
La direction est décrite dans `docs/design-system.md` et portée par les tokens de
`src/app/globals.css` (ADR 024) : le lie-de-vin est `primary`, le fond d'une ligne en retard est
`destructive-subtle`. Les pages B et C restent dans le dépôt comme trace du choix, pas comme
modèles. Changer de direction demande un nouvel ADR.
