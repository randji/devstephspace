# Correctif ciblé du hero et du carrousel — 8 décembre 2026

Correction des trois défauts de `CORRECTIF_CODEX_HERO_CARROUSEL_DS.md`. Les deux références du hero ont été ouvertes ; la vidéo de référence a été décodée, examinée en images successives et ouverte dans le lecteur Chrome autour de 3 à 4 secondes. La réalisation et la recette initiales sont restées locales. Après validation, le propriétaire a demandé l'enregistrement de l'ensemble sur `main` et son envoi sur GitHub, déclenchant l'intégration Vercel.

## Sources modifiées

- `components/store/Herobanner.tsx` : les trois scènes décoratives deviennent des cellules directes de la grille du hero. Le vrai texte reste un frère accessible, hors des éléments `aria-hidden`.
- `app/studio.css` : scènes et texte partagent la rangée centrale. Sa hauteur minimale dépend du contenu et de ses marges ; les bandes extérieures se partagent le reste. Suppression du placement `top: 33%`, marges de 16 px (12 px en paysage court), CTA de 44 px minimum et hauteur de secours intrinsèque à fort agrandissement du texte. Le cadrage peintre combine largeur, déplacement horizontal réel et `cover`, avec un raccord progressif sur un rappel flouté du poster existant. Une seule vidéo peintre est décodée. Le paysage et les colonnes desktop ont leurs réglages séparés.
- `components/sections/services-carousel.tsx` : moteur unique de transitions de 900 ms pour autoplay, onglets, clavier, sélection latérale et balayages. Une file conserve le sens et l'ordre des commandes. Le retour latéral suit cinq points : côté initial, recul extérieur, arrière à −460 px, retour extérieur opposé, côté final. Même trajet inversé pour le sens inverse, sans remise à zéro angulaire. Le recadrage est sur un conteneur extérieur pour conserver la profondeur réelle dans Chrome. Le plan de la scène n'intercepte plus les clics des cartes latérales ; le glisser natif des images est annulé pour laisser fonctionner les balayages. Les CTA non actifs restent hors navigation clavier et les animations n'entraînent aucun déplacement de focus.

Les autres sections, textes, couleurs, destinations des liens et formulaire sont conservés. Les trois MP4 sont identiques octet pour octet aux fichiers de `HEAD` (`3d24e91`). Aucun nouveau média de production ni double de vidéo/logo ajouté.

## Contrôles sur le build de production local

La recette reproductible est dans `scripts/correctif-hero-carousel-qa.mjs`. Elle utilise Chrome installé et `playwright-core` dans `.tools/browser-qa`, hors des dépendances du site. Les vidéos de recette sont assemblées par le FFmpeg déjà disponible dans `.tools/package/ffmpeg.exe`.

Commandes exécutées avec succès :

```text
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3000
node scripts/correctif-hero-carousel-qa.mjs
git diff --check
```

Le build génère la page `/` statiquement (13,1 kB, First Load JS 119 kB). Le serveur `next start` est une prévisualisation locale, pas une publication Vercel.

La recette vérifie :

- **12 formats** : 320 × 568, 360 × 640, 390 × 699, 390 × 701, 390 × 740, 390 × 844, 412 × 915, 768 × 1024, 844 × 390, 899 × 699, 900 × 701 et 1280 × 800. Mesure des vrais conteneurs de scènes, du texte, des titres et CTA après chargement des polices. Aucune intersection avec la bande danseur, marges hautes/basses conservées, CTA entiers et aucun débordement horizontal. Le hero tient dans le viewport à ces tailles sans agrandissement.
- **Texte à 200 %** sur 320 × 568 et 844 × 390 : contenu complet, aucune coupe ni débordement horizontal. Hauteurs de secours mesurées de 688,6 px et 512,3 px ; le document défile normalement.
- **Vidéo peintre** à 0, 5, 10 et 20 secondes sur 320, 390, 768 et 844 px de largeur. Captures issues des frames décodées, pas du poster. Contrôle visuel du visage/haut du corps, du raccord de fond et de l'absence de miroir/étirement. Lecture réelle vérifiée par progression de `currentTime`.
- **12 trajets mesurés** : les six transitions adjacentes dans les deux sens, à 390 et 1280 px. Pour chaque trajet, 21 étapes de 0 à 100 % mesurent les matrices réellement calculées par Chrome. La carte recyclée reste derrière les autres durant les étapes intermédiaires ; à mi-parcours elle est à −460 px contre −20 px pour les deux cartes visibles. L'occultation est vérifiée sur un point réellement dans le viewport, pas seulement par les indices finaux.
- **Trois cycles automatiques complets** au délai de production (6 secondes de repos et 900 ms de transition), y compris les trois raccords Solutions → Site.
- **Interactions** : six commandes rapides dans les deux sens sans saut, balayages souris réels dans les deux sens depuis une image, clic latéral réel, clavier et raccord inverse, pause/reprise, pause au focus et au survol, arrêt hors écran, arrêt sur `visibilitychange` simulé, mouvement réduit émulé par Chrome et sélection immédiate sans animation. Menu, Escape, retour du focus et ancres du hero conservés. Aucune erreur JavaScript observée.

Résultats et mesures détaillés : [browser-results.json](browser-results.json).

## Captures et mouvement réel

- [Hero corrigé — écran court et mobile](hero-corrige.png).
- [Avant/après à 390 px](hero-avant-apres-390.png). Les vues « avant » sont les captures réelles conservées de la recette précédente ; les vues « après » viennent du nouveau build local.
- [Paysage 844 × 390](hero-844x390.png), [tablette](hero-768x1024.png), [desktop](hero-1280x800.png).
- [Peintre : quatre instants sur quatre formats](peintre-controle-multi-instants.png).
- [Carrousel mobile — vidéo réelle](carrousel-reel-390.mp4), [carrousel desktop — vidéo réelle](carrousel-reel-1280.mp4), [aperçu animé](carrousel-reel.gif).
- [0 %](carrousel-phase-0.png), [25 %](carrousel-phase-25.png), [50 %](carrousel-phase-50.png), [75 %](carrousel-phase-75.png), [100 %](carrousel-phase-100.png) du premier trajet. Ces images servent à examiner la transition ; les vidéos montrent les six trajets en lecture normale.

Les vidéos de recette utilisent des captures réelles de Chrome horodatées, assemblées selon ces horodatages. Aucune pose intermédiaire n'est générée ou reconstruite pour ces enregistrements. Le GIF est une version réduite du MP4 mobile. Les arrêts d'animation à 21 étapes servent séparément aux mesures et captures de contrôle.

## Limites précises

Tests effectués dans Chrome Windows en mode headless, sur le build de production local. Safari/iOS, Firefox, appareils physiques et lecteurs d'écran n'ont pas été testés. Les changements de hauteur sont contrôlés par redimensionnement du viewport ; les vraies barres d'un navigateur mobile affichées/rétractées ne sont pas reproduites par cet outil. Le signal de mise en arrière-plan est simulé, explicitement identifié dans le rapport. Le mouvement réduit passe par l'émulation native de Chrome.

Le cadrage est vérifié sur les quatre instants indiqués et en lecture réelle. Les poses et les gestes restent ceux du clip d'origine : à certains instants, la main de la peintre passe naturellement devant son visage. La référence illustrée ne remplace pas ces images.

Le formulaire et les autres sections n'ont pas été modifiés ; cette recette ciblée ne réexpédie aucun e-mail et ne refait pas leur recette complète. La publication via GitHub vers Vercel a été autorisée ensuite par le propriétaire.
