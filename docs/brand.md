# Bento Sync — identité visuelle

Le B associe les deux compartiments bleus aux trois modules jaune, orange et rouge du tableau de bord. Le même symbole apparaît sur la page de connexion, dans la navigation et sur l’écran d’accueil de l’iPad.

![Bento Sync](../assets/bento-sync-lockup-dark.svg)

- [Symbole couleur](../assets/bento-sync-mark.svg) et [version monochrome](../assets/bento-sync-mark-mono.svg)
- [Icône iOS vectorielle](../assets/bento-sync-app-icon.svg) et [PNG de 180 × 180 px](../assets/bento-sync-app-icon.png)
- [Logotype complet](../assets/bento-sync-lockup-dark.svg)

Le Worker intègre le symbole dans le HTML et sert le SVG via `/brand/bento-sync-mark.svg`. Le raccourci iOS utilise `/apple-touch-icon.png`. Le cache HTTP de l’icône dure 24 heures. Si un ancien raccourci subsiste après déploiement, ajoute de nouveau la page à l’écran d’accueil.

## Maintenir les fichiers

Pour mettre à jour le PNG depuis la racine du dépôt, utiliser `inkscape assets/bento-sync-app-icon.svg --export-filename=assets/bento-sync-app-icon.png`. Mettre aussi à jour `APP_ICON_PNG_BASE64` et les formes de `BRAND_SHAPES` dans le Worker. Les tests comparent les fichiers et les réponses HTTP.

La palette associe le bleu `#58BFFA`, le jaune `#FFD728`, l’orange `#FF972E`, le rouge `#FF5236` et le noir `#080808`.
