# Guide d'intégration des médias et icônes

## Emplacements

Copier le contenu de `public/studio/` dans le dossier public du projet existant. Les URLs finales commencent alors par `/studio/`. Si le projet emploie une autre convention, adapter l'import sans multiplier les copies.

La maquette `maquettes/maquette-reference-desktop.png` sert à la comparaison visuelle ; ne pas la publier comme page ou comme fond. La dernière version est gris très léger vers blanc. Elle remplace les versions avec vert ou halos abricot.

## Images fournies

| Fichier principal | Usage | Nature / précaution |
| --- | --- | --- |
| `public-artiste.webp` | Carte Artiste ; repli du projet Portfolio artiste | Danseuse fictive, illustration. Ne pas présenter comme cliente. |
| `public-association.webp` | Carte Association | Scène associative fictive, illustration. |
| `public-independant.webp` | Carte Indépendant | Artisan fictif, illustration. Ne pas présenter comme portrait de Stéphane. |
| `methode-atelier.webp` | Bloc méthode | Scène illustrative de conception, pas une photographie de l'atelier réel. |
| `projet-taxi-concept.webp` | Repli du projet Taxi entre nous | Concept visuel généré, pas une capture réelle de l'application. Ajouter la légende visible « Prototype — visuel illustratif ». |

Les personnes et scènes ne sont pas des témoignages clients. Préférer des captures réelles de projets lorsqu'elles sont disponibles. La photo Artiste peut être remplacée ou complétée par une vidéo déjà fournie pour le prototype.

Chaque image principale est livrée à la résolution de génération convertie en WebP, sans agrandissement artificiel, avec deux variantes : `-640.webp` et `-960.webp`. Le manifeste donne les dimensions réelles, les poids, les textes alternatifs conseillés et les correspondances.

Les variantes sont des exports optimisés ; cadrer dans le navigateur avec `object-fit` / `object-position`. Éviter de couper visages ou mains. Les valeurs du JSON sont des points de départ à vérifier visuellement.

Les sources PNG haute définition sont regroupées dans `sources/images/` pour permettre de futurs exports. Elles ne doivent pas être déployées à côté des WebP sans besoin. Les prompts sont conservés dans `05_PROMPTS_IMAGES.md`. La génération a été faite avec l'outil d'image intégré ; l'export WebP ne modifie pas le contenu de la scène.

Pour une image de carte qui ne fait que renforcer son titre, un `alt=""` est possible afin d'éviter une annonce redondante. Pour une image informative, utiliser une description courte et honnête, par exemple « Illustration d'une interface de demande de trajet ». La légende de prototype doit être visible, pas seulement cachée dans l'attribut alt.

## Icônes vectorielles fournies

Onze SVG de même style : vue 24 × 24, contours arrondis, épaisseur 1,7, `currentColor`, sans image intégrée ni dépendance externe.

| Fichier | Usage |
| --- | --- |
| `site-internet.svg` | Carte Votre site internet |
| `application.svg` | Carte Votre application |
| `solutions.svg` | Carte Les solutions du studio |
| `arrow-right.svg` | Action de carte |
| `arrow-up-right.svg` | Lien de projet ou contact |
| `mail.svg` | Contact |
| `menu.svg` | Menu mobile si nécessaire |
| `close.svg` | Fermeture de menu si nécessaire |
| `play.svg` | Reprendre les vidéos |
| `pause.svg` | Suspendre les vidéos |
| `check.svg` | Confirmation réellement reçue |

Ne pas ajouter toutes les icônes à l'interface : utiliser uniquement celles qui correspondent à une fonction réelle. Elles sont fournies pour couvrir les besoins de la page et du hero sans mélange de styles.

En SVG inline, `currentColor` permet de reprendre la couleur du texte CSS. En `<img>`, l'icône s'affiche sombre par défaut ; inutile d'appliquer un filtre de couleur. Une icône décorative est masquée aux technologies d'assistance. Un contrôle constitué d'une icône doit disposer d'un nom accessible explicite.

## Vidéos et logo déjà fournis

**Codex peut réutiliser les vidéos déjà fournies pour le prototype.** Elles ne figurent pas dans cette archive parce qu'elles sont déjà présentes dans le projet ou les médias transmis. Commencer par leur inventaire local. Garder les fichiers d'origine et choisir un recadrage par section.

Si une vidéo est disponible et appropriée, sa réutilisation passe avant la production d'un nouveau média. Les photos du pack permettent de ne jamais bloquer sur un fichier vidéo absent. Ne pas importer de nouvelles vidéos lourdes depuis des URLs temporaires.

Conserver le logo du projet. Aucune icône de ce pack ne sert de substitut au logo DS.

## Styles fournis

`styles/studio-tokens.css` est une base de valeurs et de traitements de cartes. La variable `--ds-page-bg` doit reprendre la couleur réelle du site original avant intégration. Ce fichier n'est pas une feuille de style complète du site et ne doit pas écraser le hero.

Le manifeste JSON et `SHA256SUMS.txt` décrivent le contenu livré. Les checksums servent à vérifier les fichiers de ce pack, pas à ajouter du code au site.
