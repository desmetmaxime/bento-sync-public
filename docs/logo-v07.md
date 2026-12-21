# Project OS — logotype Bento P (V0.7)

Concept approuvé le 17 novembre 2026. Le symbole est un « P » construit de modules inspirés des widgets Bento Console, avec cinq cellules colorées et une silhouette noire arrondie.

## Assets sources

- `assets/project-os-mark.svg` : marque vectorielle autonome, fond transparent.
- `assets/project-os-mark-mono.svg` : version vectorielle monochrome sur fond clair.
- `assets/project-os-lockup-dark.svg` : logotype complet blanc et couleur sur fond sombre.
- `assets/project-os-app-icon.svg` : adaptation 180 × 180, fond bleu.
- `assets/project-os-app-icon.png` : export PNG 180 × 180 pour « Sur l’écran d’accueil » sur Safari iOS 9, calculé depuis le SVG par Inkscape.

## Utilisation

Le Worker intègre le pictogramme SVG directement dans le HTML de connexion et de navigation ; les titres « Project OS » restent des textes accessibles. Il expose également la version vectorielle via `GET /brand/project-os-mark.svg` et le PNG via `GET /apple-touch-icon.png` (avec cache public de 24 h).

Le build Worker ESM ne publie qu'un seul module : l'image PNG est encodée dans le module afin que cette distribution n'ajoute aucune dépendance ni ne modifie la configuration Cloudflare R2, les routes MCP ou les données.

### Direction graphique

- Bleu `#58BFFA` (dominante), jaune `#FFD728`, orange `#FF972E`, rouge `#FF5236`.
- Silhouette et séparateurs `#080808`, angles arrondis, aucun dégradé.
- Icône lisible en petit et déclinable en monochrome à partir des mêmes formes.

Le fonctionnement et la compatibilité de Safari iOS 9 restent prioritaires : aucun JavaScript navigateur, aucune police externe, SVG simple et icône PNG.
