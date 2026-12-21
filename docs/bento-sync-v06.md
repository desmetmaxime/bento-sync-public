# Bento Sync V0.6 — Interface

> Note historique. Pour la version actuelle, voir le [tableau de bord v0.11](focus-dashboard-v011.md) et les [cinq projets](five-projects-v010.md).

Refonte visuelle validée le 17 novembre 2026, inspirée de widgets à contour noir épais et à aplats vifs.

## Direction artistique

- Fond anthracite `#242527`, écrin et panneaux presque noirs `#080808` / `#141414`.
- Quatre accents stables : Atlas bleu `#58bffa`, Canopée orange `#ff972e`, Escale jaune `#ffd728`, Boussole rouge `#ff5236`.
- Titres en grande typographie système sans empattement, contrastes francs, angles arrondis.
- Tuiles d'accueil entièrement cliquables ; priorité à la phase et à la prochaine action.
- Fiche Atlas : prochaine action, métrique calculée depuis les vrais jalons, phase, blocages, puis timeline complète, évolutions, décisions et sources.
- Fiches non synchronisées : mention « démonstration » explicite ; aucune progression réelle fabriquée.

## Contraintes fonctionnelles préservées

- HTML rendu côté serveur, sans JavaScript navigateur et sans police distante.
- Mise en page par blocs et `float`, sans CSS Grid ni dépendance moderne incompatible avec Safari iOS 9.
- Code PIN à six chiffres, session signée, limitation des tentatives et déconnexion identiques à la V0.5.
- Route d'écriture historique, R2, format JSON, `/mcp`, `update_project_status` et `get_project_status` inchangés.
- Le bouton **Actualiser** relit les données du serveur depuis la fiche ou l’accueil.
- Styles adaptatifs : paysage 1024 × 768 prioritaire, portrait 768 × 1024, petite largeur en colonne unique.
- États de jalons exprimés par une couleur **et** un libellé, grandes cibles tactiles, hiérarchie simple pour faciliter la lecture.

## Vérification

- `node tests/smoke.mjs` couvre le design HTML, le PIN, les droits MCP, R2 et le bouton **Actualiser**.
- `bash scripts/build.sh` et `node scripts/validate-artifact.mjs` valident le Worker à publier.
- Le service de prévisualisation Sites ne prend pas en charge ce dépôt Worker ESM dépourvu de `scripts.dev` / `static.directory`. Ne pas interpréter l'absence de prévisualisation automatisée comme un test visuel Safari iOS 9.
