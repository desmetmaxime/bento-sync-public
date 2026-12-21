# Bento Sync V0.11 — Tableau de bord

La vue d’ensemble privilégie un fond noir, cinq couleurs et des pictogrammes pour faciliter la lecture. La maquette V0.11 a été réalisée séparément avant l'intégration.

## Accueil

- Deux colonnes de cartes indépendantes, sans trous liés aux hauteurs variables.
- Chaque projet synchronisé montre le nombre de jalons terminés, une barre segmentée selon les statuts, le nombre de points à suivre et une seule action courte.
- Les trois compteurs du haut (projets suivis, projets avec points à suivre, projets synchronisés) sont calculés à partir des données R2 disponibles. Un projet sans synthèse est indiqué comme non synchronisé, sans inventer un pourcentage d'avancement.
- Les actions longues sont abrégées sur la carte et dans le résumé. La fiche conserve le texte complet.

## Fiche projet

- Niveau 1 : priorité immédiate, synthèse condensée, progression, points signalés et phase.
- Niveau 2 : « En 3 points » et quatre premières étapes.
- Niveau 3 : chronologie exhaustive, dernières évolutions, décisions confirmées, blocages, source et éventuelle action complète.
- Sans synthèse, la première carte affiche **Sans données** et les quatre autres **Exemple**. Aucune progression réelle n’est indiquée.

## Compatibilité et invariants

- HTML et CSS rendus serveur, aucun script navigateur, aucune grille CSS moderne ; navigation, puces de jalons et colonnes utilisent les fonctionnalités compatibles Safari iOS 9.
- PIN à six chiffres, cookies, séparation des cinq projets, validation des snapshots et droits MCP inchangés.
- Le bouton **Actualiser** et les routes `/`, `/p/<id>`, `/mcp` et `/internal/update/atlas` fonctionnent comme en V0.10.
- Les barres mesurent les **jalons**, jamais des heures de travail. Les points à suivre représentent les entrées `blockers` et les jalons `blocked` déclarés ; ils peuvent correspondre au même problème si la source le duplique.

## Vérification

`node tests/smoke.mjs` vérifie le fonctionnement du PIN, du bouton Actualiser, de R2, de MCP, des cinq projets et du balisage de l'interface. `bash scripts/build.sh` et `node scripts/validate-artifact.mjs` vérifient le Worker déployable.
