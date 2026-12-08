# Refonte de la page d'accueil DS — brief consolidé

**Version : 8 décembre 2026.** Ce document réunit les décisions validées pour le nouveau hero et toute la suite de la page. Pour ce travail, il remplace les anciens briefs séparés. Les consignes actuelles du dépôt restent applicables aux aspects techniques.

## 1. Objectif et périmètre

Refaire la composition de la page d'accueil existante pour obtenir un site lumineux, vivant, lisible et plus aéré. Les cartes actuelles paraissent trop grandes et trop larges : réduire leur emprise, ouvrir les marges et clarifier les groupes de contenu.

Ordre final demandé :

1. Nouveau hero vidéo validé, sur un écran mobile.
2. « Votre univers. Vos projets. » : trois cartes de publics en triangle.
3. Le studio : textes actuels, puis les trois services dans un carrousel 3D.
4. « Du concret, à découvrir. » : projets empilés verticalement et centrés.
5. Suite actuelle : méthode, contact, formulaire et pied de page, dans le même ordre, avec des blocs centrés moins larges.

Conserver le vrai logo DS, les trois vidéos du site, le sens des textes actuels et les fonctionnalités existantes. Reprendre le fond blanc cassé à reliefs doux fourni. Réutiliser les icônes de services bleu, violet et orange, avec boutons assortis.

Ce n'est pas une nouvelle application ni une nouvelle page commerciale. Travailler dans le projet existant, sans changer de stack, refaire le backend ou ajouter des offres et tarifs non demandés. Ne pas importer dans cette page les prix discutés dans d'autres projets.

## 2. Sources de vérité et contenu du pack

| Source | Rôle |
|---|---|
| Le présent brief | Décisions consolidées, comportements, dimensions et vérifications |
| `reference/HERO_DS_REFERENCE_VALIDEE.png` | Apparence mobile du hero, déjà sans grand titre DEV-STEPH et sans bouton de pause |
| `reference/croquis/1000112690.webp` et `1000112691.webp` | Deux dessins originaux de l'utilisateur : publics en triangle, services en carrousel, puis projets en colonne |
| `public/hero-ds/` | Logo original, trois vidéos, posters, polices locales et icônes du hero |
| `public/studio/backgrounds/` | Fonds à reliefs en WebP, avec masters PNG |
| `public/studio/services-bvo-v3/` | Icônes de services et éléments graphiques actuels du site |
| `public/studio/images/` | Visuels actuels des projets Portfolio et Taxi |
| `bases-integration/` | Bases du hero et du fond à adapter, pas une page complète déjà intégrée |
| `reference/ETAT_PUBLIC_OBSERVE.md` | Contenu et liens relevés sur le site public pour préserver les éléments existants |

Les médias du site sont fournis pour faciliter la reproduction. **Vérifier ceux déjà présents dans le dépôt et les réutiliser ; éviter de créer des doublons.** Le dépôt réel reste la source de vérité pour ses chemins, ses composants et son état de développement.

Les photos d'une maquette générée ne sont pas des photogrammes exacts des vidéos. Garder les vrais médias et le vrai monogramme ; viser la fidélité de la composition, des transparences et des proportions. Ne pas rasteriser la page, les titres ou les boutons dans une image de fond.

## 3. Travail préalable dans le dépôt

- Lire `AGENTS.md` et les consignes applicables. Inspecter le projet, les scripts, les composants et les styles de la page actuelle.
- Vérifier la branche et les modifications locales. Préserver le travail de l'utilisateur ; ne pas réinitialiser ses fichiers.
- Identifier ce qui a déjà été intégré du nouveau hero et du fond. Compléter ou corriger sans superposer deux versions.
- Conserver les liens fonctionnels, les métadonnées utiles, les sections et les contenus non concernés.
- Éviter les surcharges CSS successives sur l'ancien composant : modifier la source des règles concernées et supprimer les styles devenus inutiles.
- Garder les dépendances existantes lorsqu'elles suffisent. Ne pas ajouter une grosse bibliothèque pour trois cartes en carrousel.

Avancer jusqu'à une intégration complète et contrôlée, sans solliciter l'utilisateur pour chaque choix technique courant. Aucune publication en production n'est demandée par ce brief.

## 4. Composition et rythme communs

La priorité est le rendu mobile. Le site doit aussi rester cohérent sur tablette et ordinateur, sans simplement agrandir toutes les cartes.

- Cadre de page centré, largeur maximale générale proche de 1120 px sur ordinateur.
- Marges mobiles de 20 à 28 px selon les blocs ; les cartes de projets et de contact gardent des marges visibles.
- Espacement entre sections : environ 56 à 80 px sur mobile, 80 à 112 px sur ordinateur. Ajuster pour aérer sans créer de longs vides injustifiés.
- Espacement entre titre, introduction et contenu : environ 16 à 28 px.
- Texte courant lisible : généralement 15 à 17 px ; courtes descriptions des petites cartes de publics : 13 à 14 px minimum.
- Zones tactiles d'au moins 44 px. Ne pas réduire les caractères pour faire rentrer des paragraphes dans une carte trop petite.
- Hauteurs dictées par le contenu, excepté le hero et la scène du carrousel. Pas de texte masqué par un `line-clamp` qui fait disparaître une information utile.
- Titres de section de taille modérée ; éviter les gros titres répétés qui prennent tout le premier écran de chaque section.
- Aucun débordement horizontal du document. La scène 3D peut être recadrée dans son propre conteneur uniquement.

## 5. Nouveau hero

### Composition

Reproduire la référence mobile fournie. Trois bandes vidéo : danseur en haut, peintre au milieu, artisan en bas. Répartition de départ : environ 35,2 %, 31,5 % et 33,3 % de la hauteur.

Le hero remplit `100svh`, avec fallback `100vh`, safe areas mobiles et adaptation aux petits écrans. Ce n'est pas une longue section de présentation. Sur les formats 320 × 568 et 390 × 740, les deux CTA doivent rester visibles dans ce premier écran.

En haut à gauche : monogramme DS original dans un petit cercle ivoire translucide, séparateur fin et mention « STUDIO CRÉATIF ». En haut à droite : menu circulaire transparent. Retirer le très grand logo central de l'ancienne version.

Dans la zone centrale, groupe compact aligné à gauche :

| Élément | Contenu exact |
|---|---|
| H1 | `Vos idées prennent forme.` |
| Retour à la ligne mobile | `Vos idées` / `prennent forme.` |
| Sous-titre | `Sites web · Applications · Identité digitale` |
| CTA principal | `Parlons de votre projet` + flèche diagonale |
| CTA secondaire | `Voir les réalisations` |

Le grand mot contour « DEV-STEPH » est supprimé. Le bouton « Mettre en pause » du hero est supprimé. Le nom du studio peut naturellement rester dans les métadonnées et appellations accessibles utiles.

Style du CTA principal : verre cacao, texte blanc et bordure claire discrète. CTA secondaire : verre ivoire, lettres foncées. Arrondis en pilule, reflets doux, flou local de 14 à 15 px, ombres légères. Le voile de contraste derrière le texte reste local ; ne pas assombrir uniformément les trois vidéos.

Une petite flèche circulaire vers le bas reste centrée en bas du hero. **Elle doit mener à la section des publics**, qui est la première après le hero. Créer par exemple `id="publics"`, conserver `audiences-title` pour son titre, et régler le lien sur `#publics`. Le lien de navigation « Le studio » doit pour sa part mener à `#studio`. Ne pas confondre ces deux destinations.

### Médias et navigation

Utiliser les trois vidéos existantes, muettes, en boucle et `playsInline`. Respecter les refus d'autoplay et le mouvement réduit ; garder les posters. Mettre les vidéos en pause hors écran et quand l'onglet n'est pas actif. Ne pas ajouter de contrôles vidéo natifs visibles ou de piste sonore jouée.

Retrouver les vraies cibles de navigation dans le dépôt : contact vers `#contact-form`, réalisations vers `#projets`. Le menu doit fonctionner au clavier et au tactile, se fermer avec Échap et gérer le retour de focus sans provoquer un retour de défilement intempestif.

Garder un seul H1. Les éléments du hero restent de vrais textes, liens et boutons HTML. Adapter soigneusement le recadrage des personnes aux différentes tailles et à plusieurs instants des vidéos.

Sur ordinateur, adapter les trois scènes sans agrandir le hero en hauteur ; trois colonnes sont une option de composition cohérente. La maquette mobile reste la référence validée ; il n'existe pas de maquette desktop du hero approuvée dans ce pack.

## 6. Publics regroupés en triangle

Titre actuel conservé : **« Votre univers. Vos projets. »**

Disposition demandée : **Artiste en haut à gauche, Indépendant en haut à droite, Association centrée en dessous.** L'ordre du DOM et du clavier doit correspondre à cette lecture : Artiste, Indépendant, Association.

Utiliser une grille stable à deux colonnes. La carte Association occupe la deuxième rangée et se centre sur la largeur totale tout en gardant la même largeur que les deux autres. Ne pas la transformer en grande carte pleine largeur.

Repères de départ :

| Écran | Largeur approximative d'une carte | Composition |
|---|---:|---|
| 320 px | 126 à 134 px | Deux en haut, une centrée en bas |
| 390 px | 145 à 156 px | Même triangle, davantage de blanc autour |
| Tablette / ordinateur | 200 à 230 px | Triangle groupé et centré, pas trois grandes colonnes pleine largeur |

La hauteur reste naturelle et équilibrée. Une silhouette compacte, proche d'un petit rectangle vertical, est préférable à une grande tuile occupant presque tout l'écran. Garder les visuels de publics existants lorsqu'ils sont présents dans le dépôt.

Pour alléger les cartes, utiliser titre et description courte lisible. Propositions condensées à partir des textes actuels :

| Public | Description courte proposée |
|---|---|
| Artiste | `Présentez vos créations et votre univers.` |
| Indépendant | `Valorisez votre activité et votre savoir-faire.` |
| Association | `Faites connaître vos actions et rassemblez.` |

Ne pas ajouter les liens « En savoir plus ». Conserver les interactions existantes si elles ont une destination utile ; sinon les cartes peuvent rester de simples cartes de présentation. Ne pas créer de faux boutons.

## 7. Le studio et carrousel des services

### Textes et identité existants

Garder la présentation actuelle :

- Petit repère « LE STUDIO ».
- Titre : **« Des outils qui vous font avancer. »**
- Introduction : **« Un site pour être visible. Une application pour vous simplifier la vie. »**

Ces textes apparaissent avant le carrousel, avec des espacements nets. Conserver une présentation lisible et sobre, alignée à gauche dans son conteneur comme sur le croquis.

Les trois cartes sont :

| Service | Texte actuel | Couleur |
|---|---|---|
| Votre site internet | `Présentez votre activité et donnez envie de vous contacter.` | Bleu |
| Votre application | `Un outil sur mesure pour vos clients et votre quotidien.` | Violet |
| Les solutions du studio | `Des outils déjà conçus, à adapter à vos besoins.` | Orange |

Conserver les icônes 3D et les traitements de cartes existants, leurs ondulations discrètes et les dégradés. Les boutons « Parlons-en » gardent la couleur de leur icône correspondante. Ne pas introduire une nouvelle palette pastel ou généraliser le brun du hero aux trois services.

### Forme du carrousel

Remplacer la grande grille de services par **un carrousel 3D automatique sans flèches précédent/suivant**.

- Une seule carte principale au centre, droite et lisible.
- Une carte latérale de chaque côté, un peu plus petite, légèrement orientée en perspective et placée en retrait.
- Effet de profondeur doux : perspective d'environ 900 à 1200 px, rotation latérale faible, réduction des voisines autour de 0,76 à 0,84.
- Les voisines restent reconnaissables. La carte centrale garde l'essentiel de l'attention et ses textes ne sont pas déformés par une forte rotation.
- Sur mobile, une carte centrale d'environ 224 px à 320 px d'écran et 245 à 265 px à 390 px ; laisser apparaître une partie des voisines.
- Sur ordinateur, centre d'environ 300 à 340 px et scène groupée d'environ 820 à 980 px maximum. Garder le carrousel, plutôt que revenir à trois énormes cartes.
- Hauteur de scène stable pendant les changements pour éviter les sauts de page ; calibrer cette hauteur sur le contenu le plus long et le zoom du navigateur.

Il s'agit d'un effet 3D de présentation de cartes, pas d'une roue qui tourne en continu, d'un cube, d'un anneau avec le dos des cartes ou d'un mouvement qui empêche de lire.

### Rotation et interactions

Ordre cyclique : **Site internet → Application → Solutions du studio → Site internet**.

- Première carte active : Site internet.
- Temps de lecture autour de 6 secondes par carte, transition douce d'environ 800 à 1000 ms.
- Geste de balayage horizontal sur mobile ; garder le défilement vertical naturel de la page (`touch-action: pan-y` si adapté à l'implémentation).
- Un clic sur une carte latérale l'amène au centre ; il ne doit pas déclencher accidentellement son CTA.
- Le CTA de la carte centrale mène au contact, avec le bon contexte de service si le mécanisme existe déjà.
- Mettre la rotation en pause au survol, au focus clavier, pendant une manipulation, hors écran et quand l'onglet est masqué. Après une interaction, laisser un vrai temps de lecture avant une éventuelle reprise ; ne pas reprendre tant que le focus se trouve dans le carrousel.
- Respecter `prefers-reduced-motion` : aucun autoplay dans ce mode ; les trois services doivent rester consultables avec une navigation manuelle accessible.
- Prévoir une commande discrète d'arrêt/reprise de l'animation et un moyen clavier de sélectionner chaque service. **Pas de flèches graphiques précédent/suivant.** La suppression du bouton de pause concernait le hero, pas l'accessibilité de ce carrousel.
- Ne pas annoncer chaque rotation automatique dans un `aria-live`. Ne pas envoyer le focus ailleurs à chaque changement.
- Ne pas créer de copies interactives avec des IDs dupliqués. Les cartes hors focus visuel ne doivent pas laisser des CTA invisibles accessibles au clavier ; fournir une navigation cohérente vers les trois services.
- Ne pas imbriquer un lien dans un bouton ni un bouton dans un autre bouton pour rendre une carte cliquable. Distinguer la sélection de la carte latérale et l'action de contact de la carte active ; empêcher qu'un geste de balayage déclenche un clic résiduel.
- Nettoyer timers, événements et observateurs au démontage. Éviter les changements d'état qui relancent plusieurs timers simultanément.

Réutiliser une solution déjà installée si elle convient ; sinon CSS et un petit contrôleur React suffisent. Une animation lente et fiable est prioritaire sur une prouesse visuelle.

## 8. « Du concret, à découvrir. » : colonne de projets

Les projets reprennent **une présentation verticale centrée**, avec des cartes plus étroites. Cette colonne est conservée sur mobile **et sur ordinateur**. Ne pas rétablir une grille de deux ou trois grandes cartes à partir d'un breakpoint desktop.

Ordre du croquis :

1. **Portfolio artiste** — premier projet, capture du prototype existant et accès à sa démonstration.
2. **Taxi entre nous** — deuxième projet, visuel et contenu actuels, lien de contact existant.
3. **Illustration / conception** — troisième bloc demandé dans le dessin.

### Troisième bloc

L'état public observé affiche actuellement deux projets. Le troisième bloc du dessin doit être traité explicitement dans le dépôt :

- S'il existe déjà un contenu réel d'illustration/conception, le réutiliser.
- Sinon, présenter sobrement le travail de conception du studio à partir de ses visuels et assets existants, sous l'intitulé « Illustration / conception ».
- Un court texte possible : `Des idées mises en images pour donner forme à votre projet.`
- Composer le visuel à partir des éléments du studio disponibles, par exemple une planche d'icônes et de cartes, sans prétendre qu'il s'agit d'une réalisation client inexistante.
- Si un lien est utile, utiliser une vraie destination du site, par exemple le contact avec le libellé « Parlons de votre projet ».

Ne pas inventer de client, de témoignage, de résultat mesuré ou d'URL de démonstration. Ne pas livrer une carte vide ou un visuel « à venir » comme travail terminé.

### Dimensions et présentation

| Élément | Mobile | Ordinateur |
|---|---|---|
| Carte projet | Environ 82 à 86 % de la largeur écran, sans toucher les bords | Largeur max autour de 640 à 720 px |
| Alignement | Centré | Centré, une seule colonne |
| Espacement entre projets | Environ 28 à 40 px | Environ 40 à 56 px |
| Visuel | Ratio naturel ou cadre cohérent, sans déformation | Même principe, pas de capture étirée |

Garder un groupe clair visuel → titre → courte description → lien. Les grandes marges et les espacements doivent rendre l'ensemble plus léger, sans agrandir les textes artificiellement. Les légendes existantes « Prototype — capture réelle » et « Prototype — visuel illustratif » restent honnêtes et discrètes.

Le lien actuel du Portfolio est `https://portfolioartist-eosin.vercel.app/`, à revalider dans le dépôt. Le projet Taxi actuel renvoie au contact ; ne pas prétendre qu'une démonstration publique est disponible si ce n'est pas le cas.

## 9. Après les projets : conserver la suite et réduire la largeur

Ne pas arrêter la refonte à la section des projets. Conserver les blocs actuels suivants, dans leur ordre :

### Méthode

Titre : **« Un projet, un interlocuteur. »**

- On échange — `Vos besoins, vos priorités.`
- Je conçois — `Une solution claire et adaptée.`
- On lance — `Votre projet prend vie.`

Garder le contenu et l'esprit de présentation actuels. Le bloc de méthode est centré et plus compact, avec une largeur maximale autour de 760 px sur ordinateur. Sur mobile, garder une lecture verticale claire. Ne pas transformer chacune des trois étapes en immense carte.

### Contact et formulaire

Titre : **« Et si on parlait de votre projet ? »**

Garder les textes utiles, les CTA et le formulaire actuel. Centrer le groupe ; largeur maximale indicative du formulaire autour de 560 à 620 px. Sur mobile, garder environ 20 à 28 px de marges, des champs confortables et des boutons de 44 px minimum.

À ce jour, le formulaire prépare un e-mail dans la messagerie et n'envoie pas de données automatiquement. Conserver ce fonctionnement tant que le dépôt n'a pas une implémentation plus récente. Ne pas afficher un faux message de succès d'envoi serveur.

Ne pas modifier l'adresse `contact@devsteph.fr`, les champs, la validation utile ou les informations de fonctionnement sans raison liée à cette refonte.

### Pied de page

Garder logo, coordonnées et liens existants. Harmoniser marges et alignements avec les nouveaux blocs centrés.

« Présentation verticale centrée » concerne l'enchaînement des blocs de page et des projets ; les sous-éléments de méthode ou les champs du formulaire peuvent garder une organisation interne adaptée à leur usage sur ordinateur.

## 10. Fond à reliefs blancs

Appliquer le décor aux sections **après le hero**, dans un conteneur commun. Ne pas l'étendre au-dessus des vidéos.

- Base proche de `#faf8f6` : blanc cassé très clair, sans dominante jaune/orange.
- Grandes ondulations blanches peu profondes, ombres gris clair très douces.
- Déco surtout sur les bords ; centre calme pour les textes et cartes.
- Versions desktop et mobile fournies ; utiliser les **WebP** en production, pas les PNG masters.
- Ne pas répéter des vagues à chaque carte. Préférer un décor vers le début de la suite de page et un rappel en bas, avec des fondus doux.
- Adapter positions et masques pour éviter tout raccord de texture visible.
- Aucune interaction bloquée : décor avec `pointer-events: none`, dans une couche de fond maîtrisée.
- Pas de parallaxe, pas de fond fixe, pas de texture étirée sur toute la hauteur d'une longue page.

Si les anciens fonds de section cachent le décor, retirer seulement les aplats de leurs conteneurs. Garder les fonds utiles des cartes, champs et fenêtres. Ne pas rendre tous les composants transparents avec une règle globale.

## 11. Intégration, accessibilité et performance

- Conserver la stack du dépôt et ses conventions de composants. Répartir proprement hero, publics, services, projets et contact selon l'existant.
- Conserver les IDs encore utilisés ; ajouter `#publics` sans casser `#studio`, `#projets`, `#contact` et `#contact-form`.
- Navigation clavier logique, focus visible, contrastes et zones tactiles confortables.
- Texte courant en HTML, images décoratives avec alternatives adaptées, icônes purement décoratives ignorées par les lecteurs d'écran.
- Respecter le mouvement réduit dans le hero et le carrousel. Garder l'accès aux contenus quand l'autoplay est refusé.
- Préserver les dimensions/aspect ratios des images pour limiter les décalages au chargement ; chargement différé des visuels situés plus bas.
- Éviter les doublons de vidéos, polices et images. Réutiliser les variantes d'icônes déjà disponibles et les `sizes` appropriés.
- Ne pas remplacer le logo original par un dessin approché de la maquette.
- Vérifier la gestion des empilements : décor derrière le contenu, cartes du carrousel dans leur scène, menu au-dessus.
- Éviter les styles globaux qui rétrécissent tous les boutons, cassent un autre écran ou modifient la page Portfolio séparée.

## 12. Vérifications obligatoires dans le vrai projet

Effectuer les contrôles réellement disponibles, corriger les problèmes et indiquer les contrôles indisponibles. Ne pas déclarer une vérification passée sans l'avoir exécutée.

### Formats

320 × 568, 360 × 700, 390 × 740, 390 × 844, 768 × 1024, 1280 × 800, et au moins un contrôle avec zoom ou texte agrandi.

### Hero

Un écran mobile, deux CTA visibles, vrai logo, trois vidéos, aucun grand titre DEV-STEPH, aucun bouton de pause du hero, menu utilisable, flèche vers les publics. Contrôler plusieurs instants des vidéos et les modes mouvement réduit / autoplay refusé.

### Publics

Triangle correct : Artiste à gauche, Indépendant à droite, Association centrée dessous ; tailles comparables, texte lisible, absence de « En savoir plus », ordre clavier cohérent.

### Services

Trois vrais services accessibles, rotation lente, centre droit et lisible, voisins en retrait, aucune flèche précédent/suivant, balayage et défilement vertical compatibles. Vérifier pause au focus, hors écran, en arrière-plan et mouvement réduit ; pas de multiples timers ou CTA cachés qui reçoivent le focus.

### Projets et suite

Trois blocs prévus par le croquis, contenu honnête, colonne centrée sur mobile et desktop, largeur réduite. Méthode, contact et formulaire conservés et moins larges. Liens Portfolio, contact et menu opérationnels. Le formulaire ne prétend pas faire un envoi serveur s'il ouvre seulement la messagerie.

### Graphisme et qualité technique

Fond à reliefs discret et continu, couleurs de services bleu/violet/orange, boutons assortis, aucune carte démesurée, aucune coupe de texte ou barre de défilement horizontale. Vérifier console, lint, contrôle TypeScript et build selon les scripts du dépôt. Ajouter des tests ciblés si nécessaires pour les interactions du carrousel ; ne pas multiplier les tests sans lien avec le changement.

Capturer le rendu réel mobile et desktop pour le compte rendu. Si Safari/iPhone n'est pas disponible, le signaler plutôt que prétendre l'avoir validé.

## 13. Critères d'acceptation et compte rendu

Le travail est terminé lorsque **toutes les zones demandées** ont été intégrées et contrôlées : hero, triangle des publics, carrousel, projets en colonne, suite resserrée et fond à reliefs. Une simple réduction de largeur de l'ancien site ou l'ajout du hero seul n'est pas suffisant.

Le compte rendu final doit contenir :

1. Ce qui a changé et les principaux fichiers concernés.
2. Les captures du rendu réel.
3. Les commandes et contrôles effectivement exécutés, avec leurs résultats.
4. Les éventuelles limites restantes, précisément identifiées.

Ne pas envoyer des demandes répétées d'approbation pour la mise en page, les réglages CSS ou les corrections courantes. Terminer le travail local autorisé. Ne pas déployer, acheter un service, supprimer du travail de l'utilisateur ou publier sans instruction correspondante.
