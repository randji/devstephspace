# Migration depuis la version pastel

La dernière demande revient à la maquette bleu / violet / orange fournie par Stéphane. Ce document aide à remplacer les fichiers et les variables sans refaire la page.

## Correspondances

| Ancienne référence | Nouvelle référence |
| --- | --- |
| `/studio/services-pastel/icon-site.webp` | `/studio/services-bvo-v3/icon-site-bleu.webp` |
| `/studio/services-pastel/icon-application.webp` | `/studio/services-bvo-v3/icon-application-violet.webp` |
| `/studio/services-pastel/icon-solutions.webp` | `/studio/services-bvo-v3/icon-solutions-orange.webp` |
| `-320.webp` et `-640.webp` des icônes pastel | Variantes correspondantes des trois nouveaux noms |
| Caramel `#AD7852` | Bleu `#356FE4` |
| Rouge poudré `#B85D61` | Violet `#8844C9` |
| Taupe rosé `#94776E` | Orange `#C45D35` |

Ces anciens chemins sont ceux du pack précédent ; vérifier les chemins effectivement utilisés dans le dépôt. Si Codex a renommé les composants ou les assets, rechercher leurs usages et adapter cette correspondance.

Les nouveaux noms et le répertoire versionné évitent de servir accidentellement une ancienne image après remplacement. Pas de suppression du cache ou de réinitialisation générale à prévoir d'emblée : commencer par vérifier les sources et les URLs produites.

## Assets

- Trois icônes sur fond transparent, générées/recolorées avec l'outil d'image intégré à partir des précédentes icônes et de la référence couleur.
- PNG source dans `sources/` et WebP 640 / 320 px dans `public/studio/services-bvo-v3/`.
- `waves.svg` gris et `button-triangle.svg` blanc : identiques dans leur rôle aux éléments déjà validés.
- La référence de validation est la pièce jointe copiée dans `maquette/REFERENCE_BLEU_VIOLET_ORANGE.png`.
- Les prompts et la provenance sont décrits dans `04_PROMPTS_ICONES.md`.

Les fichiers possèdent un vrai canal alpha à l'extérieur des objets. Le matériau translucide a son apparence intégrée : aucun moteur de réfraction ou effet WebGL n'est nécessaire.

## CSS et exemple

`integration/palette-bvo.css` fournit les variables et leur raccordement aux boutons. Adapter ses sélecteurs aux classes réelles du projet. L'icône ne change pas avec les variables : remplacer aussi son fichier source.

`exemple/index.html` fonctionne localement sans compilation, avec les fichiers de ce pack. C'est une référence de rendu et de sélection du besoin. Son bloc de contact est une démonstration ; garder le vrai formulaire du site.

## Recette à exécuter après intégration

- [ ] Trois bonnes couleurs et trois nouvelles icônes visibles.
- [ ] Aucun ancien `srcset` ou import pastel utilisé par le composant de services.
- [ ] Pas de filtre qui désature/recolore les fichiers.
- [ ] Boutons assortis avec coupe oblique, triangle blanc et partie gauche blanche.
- [ ] Contours, hover et focus cohérents avec la nouvelle palette.
- [ ] Ondulations grises, fond blanc cassé et textes conservés.
- [ ] Liens vers le contact avec le bon besoin présélectionné.
- [ ] Aucun lien imbriqué, focus clavier visible, cibles tactiles suffisantes.
- [ ] Affichage vérifié à 320 / 390 / 768 / 1280 / 1440 px et avec texte agrandi.
- [ ] Hero, vidéos, logo et autres sections inchangés.
- [ ] Build et contrôles existants exécutés.

Ces contrôles concernent le site après modification par Codex. La validation des fichiers du pack n'est pas une validation déjà réalisée sur le dépôt du site.
