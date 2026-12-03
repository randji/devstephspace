# Brief Codex — correctif et refonte du studio de développement DS

Date : 3 décembre 2026
Projet existant : https://devstephspace.vercel.app/
Commanditaire : Stéphane Soilihi, développeur indépendant.

## 1. Mission et résultat attendu

Reprendre le projet existant pour présenter un studio qui crée des sites et applications sur mesure et développe ses propres solutions adaptables. Faire comprendre rapidement : pour qui le studio travaille, ce qu'il propose, ce qu'il sait réaliser et comment le contacter.

Livrer une page réellement intégrée et responsive, fidèle à la maquette fournie pour sa partie basse. La page doit paraître vivante grâce aux vidéos, aux grandes images de projets et à de petits mouvements sobres, tout en restant claire, légère et aérée. Priorité à la lisibilité et à l'accès rapide aux informations.

Travailler dans le dépôt existant, lire ses instructions locales, identifier la stack et garder ses conventions. Réutiliser les composants pertinents. Ne pas imposer une nouvelle version de framework, un autre routeur ou une nouvelle bibliothèque d'animation. Utiliser les dépendances existantes lorsqu'elles suffisent.

## 2. Décisions fermes et priorité des références

| Sujet | Consigne |
| --- | --- |
| Logo | Garder exactement le logo DS existant. Ne pas en générer un autre. |
| Hero | Conserver sa composition et les trois panneaux vidéo, les proportions et l'identité visuelle. Ne pas le remplacer par un hero générique. |
| Vidéos | Autorisation explicite de réutiliser toutes les vidéos déjà fournies pour le prototype, y compris les ressources du projet. |
| Cartes de publics | Exactement trois : Artiste, Association, Indépendant. Garder leur famille visuelle photographique, les coins arrondis et la profondeur. |
| Boutons des publics | Retirer « En savoir plus », les panneaux dépliants et toutes les actions de réseau social. Les textes sont directement visibles. |
| Fond global | Garder le blanc cassé du site original : relever la valeur réelle dans les styles du dépôt. Ne pas le remplacer par un fond beige ou coloré. |
| Cartes de services | Surfaces claires avec un dégradé gris TRÈS léger qui se termine en blanc. Aucune tache floutée colorée. |
| Couleurs rejetées | Pas de vert pour le thème et pas de halos abricot, pêche ou roses. Pas d'aplats colorés sur les services ou le contact. |
| Densité | Textes courts, espaces généreux, hiérarchie évidente, pas de décor sans utilité. |

Ordre de priorité : ces consignes et les corrections écrites > les textes du JSON > la maquette finale > les anciens briefs. La maquette finale contient de possibles erreurs de texte et des aperçus fictifs d'applications : ne pas les recopier comme du contenu factuel.

La maquette commence APRÈS le hero et les trois cartes de publics. Elle n'autorise pas leur suppression. Les nouvelles cartes de services sont un deuxième groupe, distinct des trois cartes Artiste / Association / Indépendant.

## 3. Identité en attente : poursuivre sans bloquer

Le nouveau nom n'a pas été choisi. Ne pas sélectionner une marque à la place du commanditaire. Conserver temporairement `DEV-STEPH`, et centraliser le nom, les coordonnées et le slogan dans un objet de configuration.

Phrase de travail proposée pour remplacer « Votre identité créative en ligne » dans le hero : **Vos idées prennent forme.** Elle reste éditorialement à confirmer ; l'utiliser de façon paramétrable pour le prototype. Préserver le traitement graphique du hero et vérifier que le nouveau texte ne déborde pas.

Les pistes de nom conservées sont Déclic Studio, Dune Studio, Dimension Studio, Dev Signature et Désia Studio. Aucun nom de domaine ni disponibilité de marque n'a été validé. Ne rien acheter ou configurer à ce titre.

## 4. Structure de la page, dans l'ordre

### A. Hero existant — à préserver

- Garder les trois vidéos verticales, la disposition du nom, la signature et le logo DS. Conserver les effets déjà appréciés s'ils restent légers et accessibles.
- Réutiliser les vidéos déjà fournies. Inventorier d'abord leurs chemins et leur qualité dans le dépôt. Réutiliser aussi les médias déjà transmis par Stéphane s'ils sont disponibles localement.
- Ne pas demander de nouvelles vidéos pour commencer. Si une ressource est absente, avancer avec les médias locaux disponibles et signaler précisément le fichier manquant à la fin.
- Ne pas redessiner le logo en CSS, ne pas ajouter un monogramme différent, ne pas utiliser une image générée comme logo.
- Le hero ne doit pas retarder l'affichage du texte. Prévoir des posters pour chaque vidéo. `muted`, `playsInline`, boucles sans son ; gérer proprement les refus de lecture automatique.
- Si les vidéos tournent automatiquement plus de cinq secondes, fournir un contrôle accessible discret pour suspendre et reprendre l'animation. Avec `prefers-reduced-motion`, montrer les posters sans lecture automatique.
- Sur téléphone, garder l'identité des trois panneaux lorsque c'est lisible ; adapter le recadrage plutôt que déformer les vidéos. Un poster ou une variante statique peut servir de repli en cas de réseau lent ou d'échec vidéo.

### B. Les trois publics — photos, textes et aucun bouton

Ordre : **Artiste → Association → Indépendant**.

Artiste :
> Danseur, peintre, musicien… Présentez votre univers, partagez vos créations et facilitez les contacts pour vos prochains projets.

Association :
> Faites connaître vos actions, rassemblez vos adhérents et simplifiez les inscriptions pour consacrer plus de temps à votre mission.

Indépendant :
> Mettez en valeur votre savoir-faire, recevez des demandes de clients et simplifiez votre quotidien avec des outils adaptés à votre activité.

Les danseurs et les peintres sont réunis sous Artiste ; artisans et freelances sous Indépendant. Ne pas recréer une quatrième carte Commerce ou une carte Danseur séparée.

Garder de grandes cartes photo, proches du début du site original : image en couverture, texte clair au bas, voile noir transparent localisé pour assurer le contraste. Le voile destiné à la lisibilité d'une photo est permis ; il est distinct des halos colorés rejetés sur les services. Ajuster sa force et le placement de l'image pour lire le texte sans effort. Ne pas mettre les personnes ou les mains derrière une masse de texte si un recadrage permet de l'éviter.

Réutiliser les visuels/vidéos du site s'ils sont pertinents et fonctionnent ; les nouvelles photos du pack sont disponibles pour remplacer les images cassées ou compléter les trois publics. Pas de vidéo supplémentaire obligatoire dans ces cartes : éviter de multiplier les lectures automatiques.

Pas de bouton « En savoir plus », pas de panneau accordéon, pas de favoris, partage, signalement, suivi, profil ou messagerie. Les cartes de publics sont informatives et non cliquables ; leur apparence ne doit pas suggérer une action inexistante.

### C. Présentation des services — référence principale de la maquette

Surtitre : `LE STUDIO`

Titre : **Des outils qui vous font avancer.**

Sous-titre : `Un site pour être visible. Une application pour vous simplifier la vie.`

Trois cartes de services, mêmes dimensions sur ordinateur, iconographie filaire homogène :

| Titre | Texte exact | Icône |
| --- | --- | --- |
| Votre site internet | Présentez votre activité et donnez envie de vous contacter. | `site-internet.svg` |
| Votre application | Un outil sur mesure pour vos clients et votre quotidien. | `application.svg` |
| Les solutions du studio | Des outils déjà conçus, à adapter à vos besoins. | `solutions.svg` |

Chaque carte : icône dans une petite surface claire arrondie, titre, description courte, et éventuellement une flèche discrète. Le dégradé est linéaire et neutre, par exemple de `#F1F2F3` vers `#FFFFFF`. L'effet doit rester presque blanc, avec une ombre grise douce et une fine bordure, sans halo, sans blur décoratif et sans aplat orange ou vert.

Les flèches doivent correspondre à une action utile. Proposition : lien unique sur toute la carte vers `#contact`, préremplissant un champ « Votre besoin » avec la bonne offre. Une icône seule ne peut pas être un bouton sans nom accessible. Un seul arrêt clavier par carte, pas de lien imbriqué.

Au clic, l'ancre doit toujours fonctionner sans JavaScript ; si le formulaire permet le choix du besoin, la sélection peut être ajoutée en amélioration progressive. Ne pas détourner ces cartes vers un panneau fictif.

### D. Réalisations — deux projets visibles, de vraies informations

Titre : **Du concret, à découvrir.**

Prévoir deux grandes cartes côte à côte sur ordinateur : une création visuelle et une application métier. Les deux exemples de la maquette sont :

1. **Portfolio artiste** — `Un univers à partager.`
2. **Taxi entre nous** — `Simplifier la mise en relation.`

Le portfolio est un projet existant, accessible à l'adresse fournie par le commanditaire : https://portfolioartist-eosin.vercel.app/. Vérifier cette adresse avant de la publier comme lien de démonstration ; si disponible, le bouton doit préciser « Voir le prototype ». Ne pas supposer que le site est une livraison client achevée.

L'URL publique de Taxi entre nous n'est pas fournie. Ne pas en inventer. Utiliser une action « Échanger sur ce projet » vers le contact avec le sujet prérempli, ou un aperçu clairement présenté comme concept. Ne pas inventer d'écran de production ou de disponibilité commerciale.

Les images de la maquette et `projet-taxi-concept.webp` sont des illustrations. Pour le portfolio, utiliser une capture du vrai prototype si elle peut être réalisée depuis l'environnement du projet ; à défaut, la photo Artiste ou une vidéo déjà fournie peut servir de visuel avec le statut **Prototype — visuel illustratif**. Ne pas présenter une image générée comme capture réelle. Ne pas découper le faux écran de la maquette pour le faire passer pour le site existant.

Des projets supplémentaires tels que Loizir, La Forêt des Multiplications ou Auteo Print peuvent être ajoutés seulement à partir de données et de liens confirmés. Ne pas afficher un catalogue de six projets génériques ou de fausses références. Garder deux projets en tête pour cette version.

Le lien « Voir les projets » de la maquette est facultatif : le masquer s'il n'existe ni page de projets, ni contenu supplémentaire utile. Aucun bouton inactif, aucune URL `#` sans destination.

### E. Méthode et présentation humaine — un seul bloc aéré

À gauche, utiliser `methode-atelier.webp`, image illustrative de conception, à la place du portrait cassé. Ne pas prétendre qu'elle montre Stéphane ou son véritable atelier.

À droite :

**Un projet, un interlocuteur.**

`Du terrain au numérique, je conçois des outils utiles, avec vous.`

1. **On échange** — Vos besoins, vos priorités.
2. **Je conçois** — Une solution claire et adaptée.
3. **On lance** — Votre projet prend vie.

L'expérience d'artisan de Stéphane peut être évoquée brièvement si elle apporte du sens : `Ancien menuisier agenceur, j’accorde la même attention à l’usage, aux détails et au travail bien fait.` Ne pas ajouter un long CV ou la promesse non vérifiée de « plus de 5 ans » de développement. Le texte court de la maquette est prioritaire pour cette version.

### F. Contact — simple et réellement utilisable

Titre : **Et si on parlait de votre projet ?**

Texte : `Une idée, un besoin, une question : commençons simplement.`

Bouton : **Parlons de votre projet**.

Même traitement que les cartes : dégradé gris très léger vers blanc, fin contour, grands espaces, bouton anthracite avec texte blanc. Aucun halo coloré.

Le bouton doit ouvrir une destination utile : le formulaire existant s'il fonctionne, un formulaire de contact local ou un `mailto:` fondé sur une adresse réellement configurée. Ne pas faire une ancre vers elle-même. Si un formulaire est présent, limiter les champs requis à nom, e-mail et message ; le besoin peut être facultatif et prérempli par les cartes de services.

Réutiliser l'envoi existant s'il est opérationnel. Ne jamais afficher « Message envoyé » sans confirmation d'envoi réelle. Si aucun transport n'est configuré, fournir un repli explicite par e-mail avec l'adresse vérifiée du dépôt et indiquer les paramètres manquants dans le compte rendu. Ne pas inventer des coordonnées ou demander des clés pour avancer sur la mise en page. Ne pas exposer de secret dans le code client.

Footer compact : `Sites web · Applications · Solutions sur mesure`, contact, mentions légales et année courante. Garder uniquement les liens professionnels réels. Ne pas publier des coordonnées issues d'un exemple non vérifié ou de liens sociaux génériques.

## 5. Design system et responsive

La maquette de 793 × 1983 px est une IMAGE DE RÉFÉRENCE d'une page desktop réduite, pas la définition d'une largeur de viewport ni une capture à placer en fond. Recréer les éléments en HTML/CSS sémantique. Les textes doivent rester sélectionnables et responsives.

Le fond global est celui du projet original, relevé dans le dépôt ; à défaut de valeur explicite, point de départ neutre `#FAFAFA`. Ne pas reprendre le crème de la première proposition. Les gris sont neutres. Texte principal anthracite (`#202020` environ), texte secondaire suffisamment contrasté (`#4A4A4A` environ). Les petits accents terracotta de la maquette peuvent rester sur des flèches/surtitres ; aucun accent ne devient une grande surface colorée. Le bleu du projet Taxi et les couleurs naturelles des photos ne changent pas le thème global.

| Élément | Ordinateur | Téléphone |
| --- | --- | --- |
| Largeur du contenu | Maximum proche de 1200 px, centré | Marges de 16 à 20 px |
| Espacement entre sections | 80 à 112 px | 48 à 64 px |
| Trois cartes de publics | Trois colonnes de même largeur | Une colonne, tous les textes visibles |
| Trois cartes de services | Trois colonnes, hauteur harmonisée | Une colonne ; pas de carrousel cachant l'essentiel |
| Réalisations | Deux colonnes, visuels larges | Une colonne, ratios conservés |
| Méthode | Photo et texte en deux colonnes | Photo puis texte |
| Contact | Texte et action côte à côte | Empilés, bouton facile à atteindre |

À largeur intermédiaire, passer à une ou deux colonnes selon la place réelle ; éviter une carte orpheline étroite. Garder une largeur minimale lisible plutôt que suivre un breakpoint arbitraire. Ne pas écraser trois colonnes à 390 px.

Réutiliser la police actuelle si elle correspond à la maquette ; ne pas multiplier les polices ni charger des fontes distantes sans nécessité. Une seule famille sans empattement suffit, en plusieurs graisses. H1 unique dans le hero, H2 pour les sections, H3 pour les cartes. Tailles fluides ; corps au moins 16 px, interlignage proche de 1,5. Pas de textes gris très pâles ou d'informations uniquement visibles au survol.

Rayons typiques : cartes 20–28 px ; boutons très arrondis ; photographie sans distorsion. Les ombres doivent soulever discrètement les cartes, pas créer un effet massif. Voir `styles/studio-tokens.css` pour un point de départ, à fusionner avec les styles existants plutôt que l'appliquer globalement à l'aveugle.

## 6. Mouvement, interactions et accessibilité

- Défilement naturel. Pas de scroll forcé, de section épinglée, de curseur spécial ou d'effet parallax envahissant.
- Révélation éventuelle très courte : opacité et translation de 8–12 px sur 200–350 ms, jouée une fois. Le contenu doit rester visible sans JavaScript et si l'observateur d'intersection échoue.
- Survol des cartes de services : léger déplacement vertical de 2–3 px ou ombre renforcée, sans bascule 3D. Ne pas suggérer une interaction sur les cartes de publics statiques.
- Supprimer les mouvements décoratifs avec `prefers-reduced-motion`, y compris les vidéos automatiques. Ne pas masquer des titres en attente d'animation.
- Navigation clavier logique, focus visible, vrais liens pour naviguer, vrais boutons pour agir. Cibles tactiles d'au moins 44 px.
- Icônes décoratives : `aria-hidden="true"`. Photos avec texte alternatif utile si informatives, `alt=""` si elles doublonnent simplement le titre de la carte. Chaque aperçu d'application doit préciser sa nature illustrative hors du texte alternatif également.
- Assurer le contraste des textes, y compris ceux des cartes photo et des boutons. Vérifier la lisibilité avec zoom de texte.

## 7. Intégration et médias

Inventorier le dépôt avant de modifier : composants, styles, assets, coordonnées, système de formulaire et scripts existants. Ne pas supposer que le dossier `public` ou les pages portent un chemin précis.

Copier `public/studio/` dans les ressources statiques du projet. Les photos WebP et leurs variantes sont livrées, avec leurs dimensions dans le manifeste. Utiliser le composant d'image existant et fournir `width`, `height`, `sizes` ou l'équivalent. Réserver la place des images pour éviter les sauts de mise en page. Les images sous la ligne de flottaison sont chargées paresseusement. Utiliser `object-fit: cover` et un `object-position` adapté, sans étirer la photo.

Les icônes SVG sont fournies séparément et utilisent `currentColor`. En inline, leur couleur suit le CSS ; en `<img>`, l'icône reste sombre par défaut. Ne pas ajouter une dépendance d'icônes pour ces onze fichiers. Éviter les emojis comme pictogrammes du site.

Les vidéos déjà fournies sont utilisables pour le prototype. Ne pas les dupliquer en plusieurs gros exemplaires ou en base64. Ne précharger que ce qui est utile, ne charger ni décoder tous les médias avant d'afficher la page, et suspendre les vidéos hors écran lorsque c'est pertinent. Si un outil vidéo existe déjà, produire des posters et des formats raisonnables depuis les fichiers d'origine, sans modifier ou supprimer les originaux.

Séparer les ressources de conception (`maquettes/`, sources et prompts) des ressources publiées. Ne pas embarquer la maquette entière ni les images source PNG dans le bundle de production.

Ne pas ajouter un backend, une authentification, un espace membre, un CRM, un paiement ou une gestion de clients pour cette refonte. Les descriptions de services ne sont pas une demande de construire ces produits.

## 8. Défauts observés à corriger

Ces observations proviennent d'une consultation antérieure du site, pas d'un audit technique du dépôt : vérifier leur état actuel.

- Image Danseur et portrait professionnel absents ou cassés.
- Cartes qui ouvrent des actions de réseau social sans rapport avec une offre de studio.
- Même description répétée pour tous les publics.
- Débordement horizontal pendant le défilement.
- Portfolio générique (`E-commerce Fashion`, `App Mobile Fitness`, etc.) sans lien clair avec les projets de Stéphane.
- Onglet `Create Next App`, footer daté `2024`, liens et coordonnées à vérifier.

Corriger les causes du débordement (largeurs fixes, transform, grilles, médias), pas uniquement cacher toute la page avec un `overflow-x: hidden` global. Ne pas conserver une image cassée en comptant sur son texte alternatif pour la présentation.

## 9. Mise en œuvre et livraison attendue de Codex

1. Lire ce pack, inspecter le dépôt et repérer le hero et le logo à préserver.
2. Faire un relevé des vidéos existantes et des médias déjà fournis ; établir la correspondance avec les sections.
3. Centraliser les textes/configurations du JSON et adapter la page sans changer sa stack.
4. Intégrer d'abord la structure, les médias et les styles, puis les interactions utiles et le responsive.
5. Vérifier tous les liens, l'envoi ou le repli de contact, les images, le clavier et les animations réduites.
6. Exécuter les contrôles déjà disponibles dans le dépôt et un build de production. Vérifier visuellement les largeurs de recette, prendre des captures desktop/mobile si les outils le permettent et les comparer à la maquette.
7. Fournir un compte rendu court : fichiers changés, médias utilisés, vérifications effectuées et limites précises restantes.

Avancer sur le prototype avec les valeurs de travail et les fichiers disponibles. Ne pas bloquer sur le nouveau nom, un slogan à confirmer ou l'absence de nouvelles vidéos. Signaler les données éditoriales et les coordonnées restant à confirmer avant publication. Ne pas déployer en production dans le cadre de ce brief ; livrer une version locale ou une prévisualisation reviewable.
