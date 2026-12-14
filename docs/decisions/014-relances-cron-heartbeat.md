# ADR 014 — Relances et rappels par un script quotidien lancé par cron, surveillé par heartbeat

- Status: accepted
- Date: 2026-12-14
- Scope: framing

## Context
Les relances d'impayés (s11) et les rappels de commande (s12) partent tout seuls, selon une échéance ou une fréquence. Un oubli silencieux invaliderait l'hypothèse du produit. Source : docs/choix.md, « Relances ».

## Decision
Un script lancé chaque jour par cron sur le VPS, qui réutilise la couche service de l'application. Un heartbeat BetterStack alerte s'il ne tourne pas.

## Considered options
- File de tâches (worker + Redis) — rejeté : un composant de plus à héberger pour un passage quotidien.
- Cron d'une plateforme d'hébergement — rejeté : l'hébergement est un VPS (ADR 004).

## Consequences
Rien de plus à héberger qu'un cron. Une relance en échec n'est pas comptée et se retente au passage suivant (décision du 2026-12-04).
