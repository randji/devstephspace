# DS Studio — Page de présentation du service Portfolio artiste

## 1. Mission et résultat attendu

Créer dans le dépôt existant de DS Studio une page de vente complète, responsive et fonctionnelle pour le service de sites d’artistes. Elle doit présenter l’expérience, montrer la démo, expliquer la méthode, comparer deux formules et permettre de contacter le studio avec la formule choisie.

Route proposée : `/portfolio-artiste`. Vérifier les routes existantes avant de la créer. Cette page vend le service : le site de démonstration de Léo Martin reste un autre site.

Travailler jusqu’à obtenir un résultat complet et vérifié. Résoudre les décisions courantes sans solliciter une validation à chaque étape. Conserver les modifications existantes de l’utilisateur. Suivre AGENTS.md et les conventions du dépôt. Ne pas écraser des changements non liés. Utiliser une branche dédiée si le projet est sous Git. La mission couvre l’implémentation et la vérification ; utiliser le circuit de publication déjà prévu par le dépôt, sans inventer une autorisation de mise en production.

## 2. Références et décisions prioritaires

- `reference/maquette-direction.png` : organisation générale et ambiance visuelle, pas une capture à afficher comme page.
- Dernière correction du client : il refuse les boutons à aplat brun, bleu ou crème opaque. Le départ du dégradé doit être TRÈS CLAIR, et sa fin entièrement transparente.
- Le rendu précis des boutons reste à affiner. La maquette ne constitue donc pas une validation finale de leurs finitions. Prévoir des variables CSS permettant d’ajuster opacité, teinte, direction et contour à un seul endroit.
- Conserver les deux offres : Présentation à **300 €**, Portfolio **à partir de 790 €**. Paiement unique ; domaine et hébergement en supplément.
- Conserver le logo et les typographies réellement utilisés dans DS Studio. Réutiliser les composants de navigation et de pied de page quand ils conviennent, sans refaire l’accueil ni son hero vidéo.
- Palette : blanc cassé, gris chaud léger, charbon, brun discret ; icônes verre bleu, violet et abricot. Pas de fond vert ni d’importants aplats bleus/bruns.
- Les textes commerciaux doivent être en HTML, sélectionnables et accessibles. Aucun titre ou prix ne doit être emprisonné dans une image.

## 3. Vérifier le dépôt avant l’intégration

Identifier framework, routes, organisation des composants, styles, police, logo, navigation, contact, gestion des médias, métadonnées SEO, scripts de validation et animations existantes. Utiliser les versions et outils déjà présents, sans migration de stack.

La référence publique consultée lors de la préparation était `https://devstephspace.vercel.app/`, mais le dépôt fait autorité pour le logo et les composants actuels. La démo communiquée pour le projet est `https://portfolioartist-eosin.vercel.app/`. Tester cette destination avant de l’utiliser ; ne pas supposer qu’une image générée montre exactement son état réel.

## 4. Direction visuelle et espacement

Une page claire et aérée, vivante par les médias plutôt que par une accumulation de boîtes. Largeur maximale indicative 1180 à 1240 px. Gouttières de 20 px sur petit mobile, 28 à 32 px sur tablette, 48 à 64 px sur ordinateur. Espacements entre sections : environ 64 à 80 px sur mobile, 96 à 128 px sur ordinateur, à adapter visuellement.

Texte courant : 16 à 18 px, interligne 1.55 à 1.7. Paragraphes de 50 à 60 caractères par ligne maximum. H1 environ 36 à 44 px sur téléphone et 56 à 68 px sur grand écran ; H2 environ 28 à 36 px puis 40 à 48 px. Adapter par `clamp()` sans rendre les titres minuscules à 320 px.

Fond blanc cassé très léger, par exemple `#faf8f6`, ou le fond courant du site s’il convient. Texte `#211d1a`, secondaire `#59524c`. Accent brun `#8b4e31` réservé aux détails, pas aux grands rectangles. Relief blanc optionnel avec quelques dégradés CSS ou pseudo-éléments très pâles, limités aux bords. Pas de répétition visible, de halos abricot larges ni d’illustration de fond lourde.

Coins doux : 20 à 28 px pour les images, 24 à 32 px pour les tarifs. Ombres fines ; les bénéfices restent libres sur le fond, sans trois grandes cartes opaques. Seulement deux cartes tarifaires principales.

## 5. Structure et textes à intégrer

Le fichier `03_CONTENU.json` reprend les chaînes et les offres sous forme structurée.

### A. Navigation

Logo DS Studio existant, lien retour à l’accueil, puis ancres « Le portfolio », « Votre site », « Les tarifs » et CTA « Parlons de votre projet ». Sur mobile : reprendre un menu accessible du site ; aucun entassement de liens sur une ligne. Repères proposés : `#portfolio`, `#votre-site`, `#tarifs`, `#contact-portfolio`.

### B. Hero — ancre portfolio

Deux colonnes sur ordinateur : texte à gauche, appareil ordinateur/téléphone à droite. Sur mobile, texte puis image ; l’image reste une illustration secondaire, pas un écran de hauteur fixe qui repousse l’information.

- Surtitre : « PORTFOLIOS POUR ARTISTES ».
- H1 : « Votre talent mérite une scène en ligne. » ; la seconde partie peut recevoir l’accent brun.
- Texte : « Un site à votre image pour présenter vos vidéos, valoriser vos projets et faciliter les contacts professionnels. »
- CTA principal : « Parlons de votre portfolio » → contact.
- CTA secondaire : « Voir la démonstration » → site de démo.
- Ligne discrète : « Danseurs · Chorégraphes · Artistes ».
- Visuel : `hero-devices.webp`, `object-fit: contain`, ordinateur et téléphone complets. Ne pas chevaucher le texte ou couper un appareil à une largeur intermédiaire.

### C. Bénéfices

Titre : « Votre univers, enfin réuni. »

Trois éléments horizontaux sur ordinateur, verticaux ou en lignes icône/texte sur téléphone. Ne pas ajouter de carousel pour cette section.

1. `icon-video.webp` — « Vos vidéos à l’honneur » ; « Une expérience immersive. »
2. `icon-projets.webp` — « Vos projets mis en lumière » ; « Votre parcours, vos créations. »
3. `icon-contact.webp` — « Des contacts facilités » ; « De nouvelles collaborations. »

Icônes de taille cohérente, autour de 100 à 132 px visibles sur ordinateur et 72 à 96 px sur mobile, en tenant compte des marges transparentes internes.

### D. Expérience et démonstration

Deux colonnes, grand visuel à gauche, texte à droite. Sur téléphone, image puis texte.

- Surtitre : « DÉCOUVREZ L’EXPÉRIENCE ».
- H2 : « Un portfolio qui se regarde. Et qui se partage. »
- Texte : « Pensé pour le téléphone comme pour l’ordinateur. »
- CTA : « Explorer le portfolio démo ».
- Illustration : `demo-danse.webp`, ratio 16/9, coins gérés par CSS.

Le pack contient une **image fixe générée**, pas un fichier vidéo. Par défaut, faire de ce visuel un lien explicite vers la démo, avec un nom accessible « Découvrir le portfolio de démonstration ». Ne pas dessiner un bouton de lecture faisant croire qu’une vidéo locale est disponible. Si une vraie vidéo du projet existe et que son usage est prévu, la brancher avec sa source réelle et des contrôles accessibles ; ne pas télécharger une vidéo quelconque ni charger automatiquement un lecteur externe.

Le nom Léo Martin et les images d’artiste sont illustratifs. Ne pas présenter ces visuels comme un témoignage, une commande client réelle ou une capture exacte du prototype en ligne. Une légende discrète « Aperçu illustratif du portfolio » peut le préciser sous le mockup.

### E. Méthode — ancre votre-site

Titre : « De votre idée à votre site en ligne. »

1. « On échange » — « Vos envies, votre univers. »
2. « Je personnalise » — « Vos photos, vidéos et textes. »
3. « Vous partagez » — « Votre portfolio est prêt. »

Numéros 01, 02, 03 dans de petits cercles à contour brun très fin. Trois colonnes sur ordinateur, liste verticale sur téléphone. Lignes de liaison purement décoratives et cachées sur petit écran.

### F. Tarifs — ancre tarifs

H2 : « Deux formules pour votre univers. »
Texte : « Une présence en ligne adaptée à vos besoins. »

| Élément | Présentation | Portfolio |
| --- | --- | --- |
| Illustration | pricing-presentation.webp | pricing-portfolio.webp |
| Sous-titre | Une page pour vous faire connaître. | Un écrin pour vos projets et votre identité. |
| Prix | 300 € | À partir de 790 € |
| Modalité | Paiement unique | Paiement unique |
| Ligne 1 | 1 page claire et élégante | Jusqu’à 4 pages |
| Ligne 2 | 1 vidéo et jusqu’à 6 photos | Design personnalisé |
| Ligne 3 | Couleurs adaptées à votre univers | Projets et galeries vidéo |
| Ligne 4 | Contact et réseaux sociaux | Vidéos optimisées pour le web |
| Ligne 5 | 1 série de retouches | Animations soignées |
| Ligne 6 | — | 2 séries de retouches |
| CTA | Choisir Présentation | Parlons de votre portfolio |
| Valeur transmise au contact | presentation | portfolio |

Chaque carte contient son titre, son prix, la mention de paiement et une vraie liste HTML. Les boutons s’alignent en bas sur ordinateur par flex/grid, sans fixer la hauteur des textes. Les deux cartes s’empilent intégralement sur mobile ; pas de défilement horizontal. Images modestes, même hauteur de zone, `contain`.

Afficher ensuite les trois mentions suivantes, hors carte mais à proximité immédiate :

« Mise en ligne et affichage mobile inclus. »

« Textes, photos et vidéos fournis par vos soins. Nom de domaine et hébergement en supplément. »

« Gestion autonome des contenus et fonctionnalités supplémentaires en option, sur devis. »

Ne pas ajouter automatiquement l’administration, les pages Événements ou la gestion autonome aux prestations incluses. Ne pas inventer d’abonnement, de délai garanti, de formule promotionnelle, de nombre illimité de vidéos ni de mention TVA/HT/TTC non fournie. « Vidéos optimisées pour le web » ne signifie pas hébergement vidéo illimité.

### G. Contact et clôture — ancre contact-portfolio

Titre : « Et si on donnait une scène à votre talent ? »
Texte : « Parlez-moi de votre projet, simplement. »
CTA : « Parlons de votre portfolio » ; mention « Échange sans engagement ».

Réutiliser le contact du site si possible en conservant la formule choisie dans un champ ou le message prérempli. Chaque bouton de prix doit conduire à un contact utilisable, pas à une ancre inexistante. Si le contact se trouve sur l’accueil, utiliser la route réelle et un mécanisme déjà supporté pour transmettre l’offre. Sinon créer un petit formulaire local cohérent avec le site : nom, e-mail, formule (À définir / Présentation / Portfolio), message. Pas de compte, de paiement ou de tunnel de commande.

Si le site utilise `mailto:`, conserver ce comportement et afficher « Préparer mon e-mail » ; ne pas afficher « Message envoyé » sans envoi confirmé. Ne pas inventer d’API ou d’adresse de contact : lire la configuration du dépôt. Ne stocker aucune donnée personnelle côté navigateur sans nécessité.

Footer : réutiliser le vrai logo, le vrai nom du studio et les liens légaux existants. La formule visible peut rester « Création de sites et d’applications ».

## 6. Boutons : spécification prioritaire

Voir `integration/portfolio-buttons.css` : style de départ, à adapter aux conventions du projet. Les valeurs sont une interprétation de la demande, pas une finition approuvée.

- Garder la silhouette capsule du hero actuel, sa petite flèche et une finition subtile.
- Dégradé à 100° ou 110°, teinte champagne à opacité autour de 20 à 26 % au début, puis décroissante et **alpha 0 en fin**. Le début paraît presque blanc, même sur fond blanc cassé.
- Texte brun foncé parfaitement lisible, sans texte blanc sur fond transparent.
- Aucun remplissage brun foncé, cyan ou crème opaque ; ne pas réutiliser tel quel le fond brun du hero de l’accueil.
- Contour extrêmement léger, pas de bordure brune forte ; ombre presque imperceptible.
- Le survol conserve la transparence ; petit mouvement de flèche possible, sans agrandir toute la page. Focus clavier nettement visible même si le fond est discret.
- Cible tactile au moins 44 px de haut, libellé complet et aucun débordement à 320 px. Les CTA peuvent occuper toute la largeur sur petit écran.
- Scoper ces styles à la page portfolio. La demande ne consiste pas à remplacer les boutons du reste du site.

## 7. Médias et intégration

Copier `assets/` vers le répertoire public approprié, par exemple `/portfolio-artiste/`. Utiliser les WebP optimisés à l’affichage. Les PNG transparents sont des sources/fallbacks, pas une seconde couche à superposer. La maquette dans `reference/` sert seulement à la recette visuelle.

`04_ASSETS.md` et `assets-manifest.json` donnent les correspondances, tailles réelles et recommandations d’alt. Les petites flèches, coches, menus et éventuels contrôles doivent être de vrais SVG/composants : les fichiers utilitaires sont inclus dans `integration/icons/`. Aucun texte important rasterisé. Conserver les fonds transparents : la couleur noire éventuelle dans un aperçu de fichier n’est pas à reproduire.

Next.js : utiliser le composant d’image en place, avec width/height ou ratio réservé, sizes et chargement prioritaire pour le seul hero si nécessaire ; le reste lazy. Pas de surcharge de dépendances pour afficher des images. Adapter aux options réelles du framework installé. Ne pas charger en avance les sept images en haute résolution.

Le fond se construit en CSS léger à l’aide de `integration/portfolio-theme.css` ; une grande texture bitmap n’est pas nécessaire. Utiliser la police existante sans téléchargement supplémentaire inutile. La fourniture de visuels illustratifs ne remplace pas le vrai logo DS Studio.

## 8. Comportement responsive

Tester réellement au minimum 320, 360, 390, 768, 1024 et 1440 px, avec une hauteur d’écran réaliste. Ajouter une passe à 1280 si le hero y change de composition. Aucun élément dépassant horizontalement ; ni H1, ni prix, ni boutons, ni images coupées. Ne pas masquer un défaut avec `overflow-x: hidden` global.

Passer à une seule colonne quand les deux colonnes n’ont plus assez d’espace, autour de 900 px selon le contenu. Bénéfices en trois colonnes uniquement s’ils restent lisibles. Navigation repliée sous le seuil cohérent du site. Garder les marges, mais réduire les espaces verticaux trop grands sur téléphone. Pas de hauteur 100vh imposée au hero ni de sticky masquant les ancres.

## 9. Animation, accessibilité et performance

Animation facultative, discrète : apparition de 12 à 18 px sur 400 à 600 ms, une seule fois, sans bloquer le contenu si JavaScript échoue. Respecter `prefers-reduced-motion`. Pas de parallaxe complexe, de carrousel automatique ou de scroll capturé.

Un H1, structure H2/H3 logique, landmarks et navigation au clavier. Focus visible, vrais liens pour naviguer, boutons pour agir, libellés de formulaire associés aux champs. Icônes décoratives avec alt vide ; illustration hero avec alt descriptif. Contraste suffisant sur le blanc cassé. Les ancres doivent rester visibles sous une éventuelle navigation fixe.

Réserver les dimensions des images pour éviter les sauts de mise en page. Ne pas charger de lecteur tiers ou de vidéo en autoplay. Une vraie vidéo éventuelle doit s’arrêter à la fermeture de sa modale et ne pas jouer en fond hors écran.

## 10. Référencement

Titre proposé : « Portfolio artiste : votre site sur mesure | DS Studio ».
Description : « Présentez vos vidéos, projets et créations avec un site à votre image. Deux formules : Présentation à 300 € et Portfolio à partir de 790 €. »

Définir les métadonnées avec l’API du projet. Construire la canonical depuis le domaine réel configuré et la route retenue, sans imposer une URL de production non confirmée. Réutiliser une image sociale existante adaptée ou le visuel hero avec fond de marque et marge suffisante. Pas de faux avis, de notes structurées ou de client fictif dans les données SEO. Ajouter le lien vers cette nouvelle page à l’endroit approprié du site sans changer tout son contenu.

## 11. Recette et livrable Codex

- Build, typage et lint suivant les scripts réellement disponibles ; indiquer exactement ce qui a été exécuté et les éventuels problèmes préexistants.
- Vérifier les liens de démo et de contact, les ancres, la sélection d’offre et l’absence de faux envoi de formulaire.
- Vérifier montants et listes complets, mentions de suppléments visibles, pas d’admin présentée comme incluse.
- Vérifier les tailles d’écran demandées et le zoom texte à 200 %, l’absence de scroll horizontal et la navigation clavier.
- Comparer visuellement au moins les vues 390 et 1440 px, sans chercher à recopier les erreurs des images générées.
- Vérifier alpha des images et absence de rectangles opaques autour des icônes.
- Vérifier chargement normal des médias, pas de 404 ni de console error introduite par cette page.
- Ne pas ajouter des tests qui recopient seulement l’implémentation. Réutiliser les tests utiles du dépôt ; ajouter un test ciblé si un nouveau comportement de sélection de formule l’exige.

Dans le compte rendu final, donner route, fichiers modifiés, validations, captures si disponibles et limites réelles. Ne pas déclarer la page en ligne si elle est seulement préparée en local. Indiquer que les boutons suivent la dernière demande mais restent faciles à ajuster.
