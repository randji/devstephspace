# Assets et vérifications

## Fichiers à intégrer

Copier `public/studio/services-pastel/` dans les ressources publiques du site.

- `icon-site.webp` : fenêtres de navigateur en verre pastel caramel.
- `icon-application.webp` : smartphone en verre rouge poudré.
- `icon-solutions.webp` : modules en verre taupe rosé.
- Pour chacune, variantes `-320.webp` et `-640.webp` pour le responsive.
- `waves.svg` : ondes grises de la partie supérieure des cartes ; remplit une surface, sans être étiré de manière excessive.
- `button-triangle.svg` : triangle blanc décoratif pour la partie droite de la capsule.
- `assets-manifest.json` : dimensions, poids, nature des fichiers et canal alpha.

Les PNG source sont dans `sources/`. Ne pas les déployer si les WebP suffisent. Ils sont fournis pour conserver la meilleure résolution de génération. Les images ont été générées séparément à partir de la maquette finale, avec fond transparent ; elles sont de la même famille visuelle mais ne sont pas des découpes exactes.

L'effet de matériau translucide est intégré à leur rendu. Le canal alpha enlève le fond extérieur ; il ne rend pas automatiquement chaque surface du pictogramme physiquement réfractive dans le navigateur. Ne pas exiger d'effet de réfraction temps réel ou ajouter du WebGL pour ces icônes.

`exemple/index.html` se consulte localement sans compilation. `exemple/services.css` contient la géométrie des cartes et du bouton, avec des classes préfixées pour réduire les collisions. `exemple/services-demo.js` montre seulement le préremplissage d'un select HTML non contrôlé. Dans le site React, utiliser la logique d'état du formulaire réel.

## Référence visuelle

La seule image de validation à suivre est `maquette/REFERENCE_VALIDEE.png`. Elle reprend la dernière demande : un peu plus de transparence sur les icônes pastel, sans modifier les boutons. Ne pas revenir à la proposition entièrement grise ou à la première palette saturée.

## Recette à exécuter dans le dépôt du site

- [ ] Trois cartes de services seulement, textes exacts du JSON.
- [ ] Icônes de la bonne couleur, à fond transparent, sans rectangle visible.
- [ ] Ondulations clairement visibles mais légères, entièrement grises.
- [ ] Fond global du site conservé ; pas de halo coloré ni d'aplat pastel.
- [ ] Boutons : une seule capsule, blanc à gauche, couleur à droite, coupe oblique et triangle blanc.
- [ ] Même teinte de famille entre l'icône et le bouton de chaque carte.
- [ ] Aucun texte ou bouton rendu sous forme d'image de la page entière.
- [ ] Aucun lien imbriqué dans un autre lien.
- [ ] Le clic accède au contact et choisit le bon besoin dans le formulaire réel.
- [ ] Les ancres fonctionnent sans JavaScript ; le formulaire existant n'est pas remplacé par la démonstration.
- [ ] Mobile 320 / 390 px : une colonne, marges, contenu intégralement visible.
- [ ] Tablette 768 px et desktop 1280 / 1440 px : grille et retours de ligne propres.
- [ ] Zoom de texte, clavier, focus, contraste et mouvement réduit vérifiés.
- [ ] Hero, logo, vidéos, cartes de publics et autres sections inchangés.
- [ ] Build et contrôles du dépôt réussis.

Le pack et ses ressources sont contrôlés séparément. Ces cases correspondent aux vérifications à faire après intégration dans le projet réel, pas à une validation déjà obtenue du site.
