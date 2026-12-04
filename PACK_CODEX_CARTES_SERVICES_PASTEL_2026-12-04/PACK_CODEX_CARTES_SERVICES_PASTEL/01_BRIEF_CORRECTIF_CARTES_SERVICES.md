# Brief Codex — intégration des cartes de services validées

Date : 4 décembre 2026
Site existant : https://devstephspace.vercel.app/
Section concernée : « Des outils qui vous font avancer. »

## 1. Mission et périmètre

Modifier le composant existant des trois cartes de services pour reproduire la maquette `maquette/REFERENCE_VALIDEE.png` avec les ressources livrées. Le site et sa première refonte existent déjà. Lire d'abord les instructions du dépôt, localiser le composant de services, son CSS, son contenu et sa logique de préremplissage du contact.

Réutiliser la stack, les composants et les conventions présents. Ne pas créer un nouveau projet, ne pas migrer le framework, ne pas remplacer tout le site par l'exemple fourni. Adapter les styles de façon locale à la section.

Les choix visuels sont validés ; il faut réaliser l'intégration, pas proposer un autre design. Pas de nouvelle étape de validation nécessaire pour commencer l'implémentation.

### Éléments à préserver

- Le hero existant, ses vidéos, son slogan et le logo DS.
- Les cartes de publics Artiste, Association et Indépendant.
- Les sections Projets, Méthode, Contact et le footer.
- Le fond blanc cassé réel du site, sa police et la largeur cohérente de ses sections.
- La destination de contact et le préremplissage du besoin déjà en place.

La réutilisation des vidéos déjà fournies reste autorisée pour le prototype, mais aucune nouvelle vidéo n'est requise pour ce correctif. Ne pas ajouter de lecture vidéo dans les cartes de services.

## 2. Référence finale et palette

L'utilisateur a validé : cartes blanches avec ondulations grises, icônes en verre fumé teinté de pastels chauds, boutons capsule assortis avec une séparation oblique. Il a ensuite demandé un peu plus de transparence aux icônes. La maquette du pack correspond à cette dernière demande.

| Service | Famille de teinte de l'icône | Couleur de base du bouton |
| --- | --- | --- |
| Votre site internet | Caramel doux / marron glacé clair | `#AD7852` |
| Votre application | Rouge poudré / rose terre cuite doux | `#B85D61` |
| Les solutions du studio | Taupe rosé / bois de rose | `#94776E` |

Ces codes sont des valeurs d'intégration choisies pour reproduire les teintes de la référence, pas des couleurs extraites scientifiquement de l'image. Le JSON et le CSS les centralisent. Les icônes elles-mêmes ont des variations et reflets intégrés.

Le fond des cartes est blanc ; les ondes vont du blanc au gris perle très léger. Aucun grand aplat pastel, aucune vague colorée, aucun halo abricot, aucune surface verte. La couleur se concentre sur les icônes et les contours/extrémités des boutons.

Ne pas revenir aux icônes totalement grises ou aux accents bleu/violet saturés. Ne pas supprimer le volume : le rendu doit rester translucide, arrondi, avec des arêtes lumineuses discrètes.

## 3. Anatomie des trois cartes

Sur ordinateur : trois colonnes, même largeur, même hauteur, alignées en haut et en bas. Rayons de 24 à 30 px, bordure fine gris clair, ombre grise douce et espace généreux entre les cartes. Le titre de section et le sous-titre existants restent en place.

Chaque carte est un `<article>` comprenant :

1. Un espace visuel supérieur contenant les ondes et une icône décorative.
2. Le titre du service en H3, sombre et bien lisible.
3. La description courte.
4. Le lien-bouton « Parlons-en », aligné sur la même ligne de base que les autres cartes.

### Partie visuelle supérieure

Utiliser `waves.svg`, qui couvre tout le haut de la carte. Ses courbes se superposent en gris perle et sa limite basse forme une vague blanche asymétrique. Ne pas remplacer cette partie par une ligne ondulée isolée ou un rectangle gris.

Les ondes peuvent être légèrement décalées ou retournées horizontalement pour varier les trois cartes, en gardant la même famille. Le masque et les rayons de la carte ne doivent pas découper l'icône.

Superposer l'icône sur les ondes, centrée et de taille comparable entre les trois services. Les PNG ont des marges transparentes : régler la taille visible de l'objet, pas seulement la largeur de son fichier. L'exemple CSS fournit une base d'échelle par icône.

Utiliser les images `icon-site.webp`, `icon-application.webp` et `icon-solutions.webp` fournies, avec leurs variantes. Elles ont un vrai canal alpha et aucun rectangle de fond. Les icônes sont une recréation fidèle à la famille de la maquette, pas une copie pixel pour pixel d'un morceau de la page.

Ne pas appliquer `opacity` à toute la carte ou à ses textes. Ne pas utiliser un filtre gris ou une opacité arbitraire sur les icônes pour simuler la transparence : le matériau et les exports alpha fournis donnent l'aspect approuvé. Si un ajustement minime est nécessaire, préserver les arêtes blanches et la reconnaissance de chaque symbole.

### Textes exacts

**Votre site internet**

Présentez votre activité et donnez envie de vous contacter.

**Votre application**

Un outil sur mesure pour vos clients et votre quotidien.

**Les solutions du studio**

Des outils déjà conçus, à adapter à vos besoins.

Bouton identique pour les trois : **Parlons-en**.

Le JSON est la source des textes exacts, pas le lettrage de l'image générée. Les titres peuvent revenir à la ligne sur un écran étroit. Réserver une hauteur de titre harmonisée sur ordinateur pour aligner les descriptions et les boutons, mais sans hauteur fixe qui couperait un texte agrandi.

## 4. Bouton : respecter précisément la construction validée

Ce bouton est une capsule continue, pas un bouton blanc avec un cercle posé à côté.

- Forme horizontale allongée, deux extrémités complètement arrondies.
- Contour fin dans la couleur du service.
- Partie gauche majoritaire (environ 72 %) blanche, avec le texte anthracite « Parlons-en ».
- Partie droite (environ 28 %) colorée avec la teinte assortie à l'icône.
- Séparation clairement oblique entre blanc et couleur.
- Petit triangle blanc pointant à droite, centré dans l'extrémité colorée.
- Ombre neutre très légère, sans aura colorée.

Taille de départ : environ 230–270 px de large et 52–56 px de haut sur ordinateur, bornée à la largeur disponible sur téléphone. Voir `exemple/services.css` pour un exemple déterministe avec pseudo-élément et `clip-path`.

Le bouton est un vrai lien vers `#contact-form`, avec un nom accessible spécifique au service. Le triangle est décoratif : il n'ouvre pas de lecteur vidéo. Une seule interaction et un seul arrêt clavier par bouton. Pas de liens imbriqués dans une carte déjà cliquable : remplacer l'ancien lien englobant par un article si nécessaire.

Au survol : petit renforcement d'ombre ou déplacement de 1 à 2 px ; au focus : contour suffisamment visible ; en mouvement réduit : pas de déplacement animé. Ne pas changer le design en bouton entièrement coloré au survol.

## 5. Conserver l'action du contact

Récupérer la logique existante plutôt que la réécrire sans raison. Valeurs de besoin à transmettre :

| Carte | Besoin dans le formulaire |
| --- | --- |
| Votre site internet | Site internet |
| Votre application | Application sur mesure |
| Les solutions du studio | Solution du studio |

Les libellés et les valeurs internes d'un `<select>` peuvent différer : établir une correspondance avec les valeurs actuelles du projet. Si le formulaire est contrôlé par React, mettre à jour son état via sa logique existante plutôt que manipuler le DOM comme dans une page HTML indépendante.

Le lien vers l'ancre doit continuer de fonctionner sans JavaScript. Le préremplissage est un complément, pas une condition pour accéder au formulaire. Conserver le fonctionnement réel d'envoi ou de préparation d'e-mail : ce correctif ne change pas le transport du contact.

L'exemple autonome illustre uniquement la mise en page et la sélection du service, avec une petite zone de démonstration. Ne pas intégrer cette zone de démonstration à la place du formulaire réel.

## 6. Responsive et lisibilité

- Ordinateur : grille trois colonnes dans le conteneur habituel du site, pas bord à bord.
- Si la largeur devient insuffisante, passer en une colonne plutôt que compresser les textes. L'exemple bascule sous 900 px ; ajuster selon la grille existante.
- Téléphone : une colonne, cartes centrées, marges de 16 à 20 px, bouton qui reste entièrement visible. Aucun carrousel obligatoire.
- Taille de corps lisible, environ 16–18 px ; interlignage proche de 1,5. Les gris des descriptions doivent rester foncés.
- Les ondes et les images sont décoratives (`alt=""`, `aria-hidden` selon l'intégration), le titre exprime le service.
- Pas de texte ou de bouton fusionné dans une image de fond.
- Pas de défilement horizontal. Vérifier 320, 390, 768, 1280 et 1440 px, ainsi qu'un agrandissement du texte.

## 7. Intégration dans le dépôt existant

1. Repérer le composant des services et le gestionnaire de sélection du contact. Conserver les changements déjà présents dans le dépôt.
2. Copier `public/studio/services-pastel/` vers le dossier public du projet, en adaptant les chemins si sa convention diffère.
3. Adapter le markup des trois cartes ; fusionner les styles de l'exemple de façon locale, sans écraser le hero ni les boutons du reste du site.
4. Utiliser les images livrées et leurs dimensions (`assets-manifest.json`), le SVG des ondes et les couleurs du JSON.
5. Vérifier le clic « Parlons-en », le préremplissage, le clavier et le mobile.
6. Exécuter le build et les contrôles déjà disponibles dans le projet. Capturer les rendus desktop/mobile si les outils le permettent et comparer à la référence.

Les ressources sont locales : pas de dépendance d'icônes, de nouvelle fonte, de service distant ou de bibliothèque d'animation à ajouter pour ce correctif. Ne pas installer les PNG source dans le bundle de production si les WebP conviennent. Déclarer les dimensions des images et charger paresseusement cette section sous le hero.

## 8. Livraison attendue

Fournir une version intégrée des cartes dans le projet, un résumé des fichiers modifiés et des vérifications effectuées. Mentionner toute différence restant visible avec la maquette. Ne pas annoncer une vérification qui n'a pas été exécutée.

Ne pas déployer en production dans cette tâche. Les fichiers de ce pack ont été contrôlés comme ressources et exemple ; le site réel n'a pas été modifié ici.
