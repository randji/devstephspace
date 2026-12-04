# Brief Codex — remplacer la palette pastel par bleu / violet / orange

Date : 4 décembre 2026 — révision BVO v3
Projet existant : https://devstephspace.vercel.app/
Section : « Des outils qui vous font avancer. »

## 1. Objectif et priorité

Les cartes avec ondulations et boutons capsule sont déjà réalisées dans le code du site. Leur palette pastel ne convient plus. Le commanditaire demande de revenir à la première proposition colorée reproduite dans `maquette/REFERENCE_BLEU_VIOLET_ORANGE.png`.

Appliquer ce correctif dans le dépôt actuel. Lire ses instructions locales, repérer le composant des services et sa configuration, puis modifier uniquement ce qui est nécessaire. Les choix bleu / violet / orange de ce pack ont priorité sur les consignes antérieures qui rejetaient cette palette ou prescrivaient du caramel, du rouge poudré, du taupe ou des icônes entièrement grises.

Le résultat doit être visible après intégration : les trois icônes et les trois boutons doivent correspondre à la nouvelle référence. Changer seulement les variables CSS des boutons en conservant les anciennes images ne suffit pas.

## 2. Périmètre précis

### À changer

- Remplacer l'icône du site internet par la nouvelle icône de fenêtres bleues/cyan.
- Remplacer le smartphone rose par le nouveau smartphone violet/lavande.
- Remplacer les modules taupe par les nouveaux modules orange/corail/ambre.
- Remplacer les contours et extrémités des boutons par les accents bleu, violet et orange correspondants, y compris au survol et au focus si ces états utilisent encore les anciennes couleurs.
- Actualiser `src`, `srcset`, imports et éventuelles configurations de contenu pour ne plus servir les variantes pastel.

### À préserver

- La forme actuelle des cartes, leurs ondulations grises, leurs textes et leur alignement si la référence est déjà respectée.
- La capsule à deux parties et sa séparation oblique.
- Le fond blanc cassé du site et la typographie existante.
- La destination `#contact-form` et la sélection du bon besoin.
- Le hero, le logo, les vidéos, les trois cartes de publics et les sections Projets, Méthode, Contact et le footer.

Ne pas reconstruire le site, ne pas migrer les dépendances, ne pas modifier la logique d'envoi du contact et ne pas changer de stack. Les vidéos déjà fournies restent utilisables pour le prototype ; aucun média vidéo nouveau n'est requis pour ce correctif.

## 3. Palette et correspondance des assets

| Carte | Nouvelle icône | Famille de couleurs | Contour du bouton | Dégradé de l'extrémité |
| --- | --- | --- | --- | --- |
| Votre site internet | `icon-site-bleu.webp` | Bleu lumineux et cyan | `#356FE4` | `#568CF4` → `#2D62D8` |
| Votre application | `icon-application-violet.webp` | Violet et lavande | `#8844C9` | `#AF6DDD` → `#7D2BC1` |
| Les solutions du studio | `icon-solutions-orange.webp` | Orange, corail et ambre | `#C45D35` | `#DF8767` → `#C65529` |

Ces codes sont des valeurs d'intégration proches de la référence, centralisées dans le JSON et le CSS. Les icônes contiennent leurs propres dégradés, épaisseurs de verre et reflets. L'extrémité du bouton utilise un dégradé léger ; le texte reste sur du blanc.

La palette doit être nettement colorée, comme l'image fournie. Ne pas la désaturer pour retrouver l'ancienne version pastel. Garder la transparence visuelle du matériau et les arêtes blanches sans rendre l'icône pâle ou grise.

Les fonds des cartes restent blancs, avec des ondes gris perle très légères. **« Cartes colorées » désigne ici les icônes et les boutons colorés de la référence ; ce n'est pas une demande de remplir les cartes de bleu, violet ou orange.** Ne pas ajouter de halos colorés au fond, ni de vert.

## 4. Utiliser les vraies nouvelles images

Les fichiers à intégrer sont dans `public/studio/services-bvo-v3/`. Copier ce répertoire dans les ressources publiques du projet, en adaptant les chemins si sa convention diffère.

Les noms sont volontairement différents des fichiers pastel : cela limite le risque de réutiliser un ancien import ou une ancienne variante d'image. Choisir les nouvelles images elles-mêmes, pas un filtre CSS appliqué aux PNG roses et marron. Ne pas découper les cartes complètes de la maquette : les titres, descriptions et boutons doivent rester du vrai HTML.

Pour chaque icône :
- PNG source haute définition avec canal alpha dans `sources/`.
- WebP principal de 640 px et variantes `-320.webp` et `-640.webp`.
- Dimensions, poids et nature de la transparence dans `assets-manifest.json`.

Les nouvelles icônes ont été recréées/recolorées séparément à partir des icônes existantes et de l'image fournie. Elles reprennent le style et les couleurs, sans prétendre être des découpes pixel pour pixel de la maquette. L'extérieur est réellement transparent ; les surfaces du verre ont leur rendu intégré, sans réfraction temps réel à programmer.

Ne pas ajouter `opacity`, `filter: grayscale`, `saturate` ou `hue-rotate` pour obtenir la palette. Supprimer les traitements de l'ancienne version qui terniraient ces fichiers. Ajuster seulement la taille et la position si nécessaire pour harmoniser leur poids visuel.

Conserver le chargement responsive : vérifier que tous les candidats de `srcset` pointent eux aussi vers les nouveaux fichiers. Si le projet utilise un composant d'image, mettre à jour son import/source, sa largeur, sa hauteur et ses `sizes` de façon cohérente.

## 5. Ondulations et structure des cartes

Garder les ondes actuelles si elles correspondent déjà à la référence. Le `waves.svg` du pack est fourni comme ressource de repli : couches gris clair, limite basse blanche ondulée, aucun dégradé coloré.

Sur ordinateur : trois colonnes de même largeur, coins arrondis, bordure fine, ombre grise douce et boutons sur une ligne de base commune. Sur mobile : une colonne, cartes lisibles avec marges latérales, ni recadrage des textes ni défilement horizontal. Ne pas changer des dimensions ou espacements déjà satisfaisants dans le seul but d'adopter l'exemple.

Les icônes restent au centre de la partie visuelle au-dessus de la vague. Tenir compte de leurs marges transparentes pour conserver une taille apparente comparable. Aucune icône ne doit masquer les textes.

## 6. Boutons : même forme, nouvelles couleurs

Conserver exactement le principe validé :

1. Une seule capsule allongée, avec des bouts complètement arrondis.
2. Un contour coloré suivant la teinte du service.
3. Environ 72 % de partie gauche blanche, texte anthracite « Parlons-en ».
4. Environ 28 % d'extrémité droite colorée, avec une séparation oblique.
5. Un petit triangle blanc pointant à droite, centré dans cette extrémité.

Ce n'est pas un bouton entièrement coloré, un lien texte seul ou un cercle fléché séparé. Le triangle ne déclenche pas une vidéo : l'action reste l'accès au formulaire de contact.

Conserver la construction actuelle si elle est fidèle. `exemple/services.css` fournit la géométrie complète et `integration/palette-bvo.css` fournit uniquement les variables pour un remplacement minimal. Adapter les sélecteurs au composant du dépôt ; ne pas supposer que ses classes sont celles de l'exemple.

Si l'extrémité du bouton est construite avec un pseudo-élément, lui affecter le nouveau dégradé (`--service-cap-bg` dans l'exemple) et pas uniquement la bordure. Vérifier également l'icône/triangle, le hover, le focus et les styles mobiles.

## 7. Textes et comportement inchangés

Surtitre et titre existants à conserver. Texte de section :

**Des outils qui vous font avancer.**

Un site pour être visible. Une application pour vous simplifier la vie.

| Titre | Description | Besoin de contact |
| --- | --- | --- |
| Votre site internet | Présentez votre activité et donnez envie de vous contacter. | Site internet |
| Votre application | Un outil sur mesure pour vos clients et votre quotidien. | Application sur mesure |
| Les solutions du studio | Des outils déjà conçus, à adapter à vos besoins. | Solution du studio |

Les trois boutons portent « Parlons-en ». Conserver des noms accessibles spécifiques au service et une cible tactile d'au moins 44 px.

Réutiliser le gestionnaire existant pour présélectionner le besoin dans le formulaire. Si React contrôle le formulaire, passer par son état et ses événements ; ne pas remplacer ce comportement par une manipulation directe du DOM. L'ancre de contact doit rester utilisable sans JavaScript.

Ne pas imbriquer un lien-bouton dans une carte déjà rendue comme lien. Conserver un article avec son unique lien d'action si c'est la structure actuelle. Les ondes et les images sont décoratives (`alt=""`), les titres et les liens expriment l'information et l'action.

## 8. Migration minimale dans le projet existant

1. Inspecter le composant, ses imports, les variables de couleurs et la configuration des trois services. Identifier les éventuels filtres ou opacités hérités de la palette pastel.
2. Ajouter les nouveaux fichiers du dossier `services-bvo-v3` au projet.
3. Changer les sources d'icônes, variantes responsive et imports concernés.
4. Appliquer les accents bleu / violet / orange aux contours et extrémités des boutons.
5. Préserver la structure, les textes, les ondes, les interactions et le reste du site.
6. Vérifier le résultat en local sur ordinateur et mobile ; exécuter le build et les contrôles du dépôt.

L'exemple HTML/CSS/JS livré est une référence autonome, pas une page à substituer au site. Sa petite zone de préremplissage sert uniquement à montrer le fonctionnement ; ne pas la copier à la place du formulaire réel.

Ne pas supprimer en masse les anciens assets, réinitialiser une branche ou écraser des modifications du projet. Si les anciens fichiers sont inutilisés après migration, leur nettoyage peut être traité comme une modification ciblée et vérifiée. Le but de cette tâche est le remplacement visuel des trois cartes.

## 9. Vérifications et compte rendu

- Images bleue/cyan, violette/lavande et orange/corail/ambre effectivement visibles, sans ancien pictogramme pastel.
- Contours et extrémités des boutons de la bonne couleur, séparation oblique conservée.
- Fond blanc cassé et ondes grises inchangés, pas de halo ajouté.
- `src`, `srcset`, imports et ressources publiées cohérents.
- Tous les textes sélectionnables, liens utiles, pas de liens imbriqués.
- Préremplissage correct pour les trois besoins.
- Pas de débordement à 320, 390, 768, 1280 et 1440 px, clavier/focus et mouvement réduit conservés.
- Build de production et contrôles déjà disponibles exécutés.

Terminer par un compte rendu court indiquant les fichiers modifiés, les nouveaux assets utilisés et les contrôles réellement faits. Signaler les limites précises restantes. Ne pas déployer en production dans cette tâche. Ce pack prépare le correctif ; il ne signifie pas que le dépôt du site a été modifié ici.
