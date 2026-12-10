# Correspondance des médias

Les sept visuels sont fournis séparément. WebP pour le site ; PNG originaux dans `assets/sources/`. Les variantes sont des redimensionnements et compressions des mêmes créations, sans modification de contenu.

| Fichier principal | Dimensions | Taille | Usage | Alt conseillé |
| --- | --- | --- | --- | --- |
| `assets/hero-devices.webp` | 1200 × 800 | 110 Ko | Hero — ordinateur et téléphone | Aperçu illustratif d’un portfolio de danse sur ordinateur et téléphone. |
| `assets/demo-danse.webp` | 1280 × 720 | 59 Ko | Démonstration — image fixe | Danseur contemporain sur une scène sombre. |
| `assets/pricing-presentation.webp` | 768 × 576 | 56 Ko | Offre Présentation | Vide (décoratif, déjà décrit par le texte adjacent) |
| `assets/pricing-portfolio.webp` | 768 × 576 | 51 Ko | Offre Portfolio | Vide (décoratif, déjà décrit par le texte adjacent) |
| `assets/icon-video.webp` | 384 × 384 | 19 Ko | Bénéfice — vidéos | Vide (décoratif, déjà décrit par le texte adjacent) |
| `assets/icon-projets.webp` | 384 × 384 | 21 Ko | Bénéfice — projets | Vide (décoratif, déjà décrit par le texte adjacent) |
| `assets/icon-contact.webp` | 384 × 384 | 13 Ko | Bénéfice — contact | Vide (décoratif, déjà décrit par le texte adjacent) |

## Affichage

- Hero : `contain` ; ne pas recadrer les appareils. Variante 768 px disponible.
- Photo de démo : ratio proche de 16/9 ; variante 768 et 480 px ; pas de lecteur vidéo simulé.
- Illustrations tarifs : `contain`, même hauteur de zone pour les deux offres ; variante 384 px disponible.
- Icônes : `contain`, même boîte CSS, sources 384 px et variante 192 px. Tenir compte du padding interne transparent.
- Le canal alpha est présent pour les six visuels isolés. Conserver ce canal à l’intégration ; ne pas ajouter de rectangle sombre. L’image photographique est volontairement opaque.
- Ne pas superposer une image WebP et sa source PNG : ce sont deux formats du même visuel.
- Les cinq petites icônes SVG dans `integration/icons/` utilisent `currentColor` ; les intégrer inline/composant pour hériter correctement de la couleur du bouton.
- Un contrôle de lecture ne doit être ajouté que si une vraie vidéo est reliée. Le pack ne contient pas de vidéo.

## Origine et statut

Créations illustratives générées avec l’outil de génération d’images, à partir de la direction visuelle du portfolio. Les personnes et écrans représentés servent à illustrer le service ; ils ne prouvent pas une réalisation client ni l’état exact du site de démo. Le logo officiel et les polices doivent être repris du dépôt existant.

La maquette et les visuels sont des ressources de conception. Les textes commerciaux doivent rester de vrais éléments HTML. Le fond blanc cassé et les reliefs légers peuvent être construits en CSS ; aucune texture bitmap supplémentaire n’est requise.
