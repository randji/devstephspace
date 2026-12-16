# DS Studio V2 — hero ordinateur et rythme Référence

Travail local du 15 décembre 2026 sur `feat/ds-studio-hero-rythme`, depuis le dépôt existant. **Aucun push, fusion sur main ou déploiement.** Les deux suppressions de ZIP préexistantes et le pack utilisateur `DS_Studio_Codex_V2 (1)/DS_Studio_V2/` sont préservés. Aucun `AGENTS.md` trouvé dans le dépôt. Le brief V2, les deux références du hero, Mobile.jpg, Ordinateur.jpg, la CSS d’espacement et la démo HTML ont été examinés. L’état initial a été capturé avant modification.

## Essayer

- **Accueil, sans ancre : http://localhost:3110/**
- Initial : http://localhost:3110/?rythme=initial#projets
- Ajusté : http://localhost:3110/?rythme=ajuste#projets
- Pour observer les franchissements depuis le haut : http://localhost:3110/?rythme=initial et http://localhost:3110/?rythme=ajuste, puis faire défiler à partir du hero.

Le serveur de développement reste disponible sur le port 3110. Pour le relancer : `npm.cmd run dev -- --hostname localhost --port 3110`. Le port 3000 n’était pas accessible lors de la recette ; localhost:3110 a été vérifié dans Chrome. Les URL de comparaison ne modifient pas les autres paramètres. La lecture de `rythme` est réservée au développement, sans barre d’essai dans l’interface. Le build de production ignore `rythme=initial` et reste sur Ajusté.

[Galerie, captures et vidéos](GALERIE.html).

## Hero

Le seuil ordinateur existant est **900 px**, conservé. La grille des projets a son propre seuil : **901 px**. Les trois vidéos du hero sont simultanées dans les trois colonnes existantes ; aucune nouvelle succession ni transition n’a été inventée.

Le groupe unique « logo DS | DS Studio », le H1 et le paragraphe sont centrés sur toute la largeur du hero. Les actions sont dans deux colonnes égales, sur une largeur de 88 %, avec les centres à 28 % et 72 %. Le titre et ses deux segments reçoivent explicitement `#FFFFFF`. Le voile est adapté au texte centré ; les fichiers, la vitesse, les cadrages des trois vidéos et les styles de boutons sont conservés. Le schéma clair n’a été utilisé que pour les alignements. Aucun guide ni libellé de croquis n’a été intégré.

Les liens en haut à droite et le bouton de menu sont masqués uniquement dans le hero ordinateur et sortent du parcours clavier. Le menu mobile reste disponible. Un menu ouvert est fermé proprement au passage à 900 px, le défilement est rétabli et le focus revient à la marque visible. Un retour à un petit format retrouve le menu. Sur 360, 390 et 768 px, les positions, les styles et les pixels du hero sont comparés à l’état initial.

La structure comporte trois zones verticales. Elle grandit naturellement si le texte à 200 % demande plus de place ; aucun positionnement fixe des CTA ne masque une partie du texte. La flèche de défilement conserve son espace central et sa destination `#publics`. Les CTA restent reliés à `#contact-form` et `#projets`.

## Référence et rythmes

La grille précédente passait en deux colonnes à 768 px. Elle est remplacée par la mise en page Référence : un média au-dessus de son texte jusqu’à 900 px inclus, puis des colonnes alternées de proportions 54:40, soit environ 57 %/43 % après déduction de l’écart. Le croquis et l’interface restent côte à côte. Les textes complets, légendes, prix, liens, formulaires, portraits, vidéo du portfolio, taxi et carrousel existants sont préservés. Les légendes explicatives restent visibles plutôt que d’être supprimées au profit d’un extrait de maquette.

Mesures de la variante Ajusté, identiques à Initial :

| Largeur | Bord | Média / texte | Entre projets | Entre images | Titre / paragraphe |
| --- | ---: | ---: | ---: | ---: | ---: |
| 320 | 20 | 40 | 84 | 10 | 28 |
| 390 | 23,98 | 48,01 | 96,02 | 12,01 | 28 |
| 768 | 74 | 56 | 112 | 16 | 28 |
| 1024 | 47,61 | 53,25 | 112,63 | 14,34 | 32 |
| 1440 | 66,95 | 74,88 | 158,39 | 20,16 | 32 |

Valeurs en pixels. Contenu limité à 620 px jusqu’à 900 px et à 1320 px au-delà ; paragraphes à interligne 1,7. Le trait cuivré est un SVG décoratif absolu, sans déplacement de mise en page. Les rectangles stables et la hauteur des sections sont identiques entre Initial et Ajusté aux sept largeurs contrôlées.

| Effet | Initial | Ajusté par défaut |
| --- | --- | --- |
| Départ entrée, bord supérieur | 90 % de la hauteur utile | 82 % |
| Attente entrée | 0 ms | 100 ms |
| Durée entrée | 600 ms | 720 ms |
| Déplacement | 14 px vers le haut | 14 px vers le haut |
| Courbe entrée | cubic-bezier(.2,.8,.29,1) | cubic-bezier(.25,.62,.32,1) |
| Départ trait, centre réel du titre | 55 % | 50 % |
| Attente trait | 0 ms | 100 ms |
| Durée trait | 780 ms | 900 ms |
| Courbe trait | cubic-bezier(.27,.58,.17,1) | identique |

Les entrées portent sur les étapes et sur une couche externe du carrousel. Les transformations des cartes 3D restent gérées par leur moteur existant, sans les animer une seconde fois. Le décalage centralisé de 90 ms donne 100/190/280 ms pour les trois étapes lorsqu’elles entrent ensemble. Le carrousel réel entre comme un seul groupe à 100 ms. Les paragraphes de projet et les médias restent immédiatement lisibles, sans nouvelle animation d’image.

Un contrôleur rAF mesure les conteneurs stables en pixels au défilement, au redimensionnement et après changement de dimensions du contenu. Il réutilise Web Animations, déjà employé par le carrousel, sans ajout de dépendance. Chaque entrée et chaque trait ne se déclenche qu’une fois par affichage. Focus, ancre directe, saut au-delà d’une section, fin de page et réduction des animations terminent immédiatement les effets concernés. Sans JavaScript, tout est visible. Les animations, listeners, rAF et ResizeObserver sont nettoyés au démontage ; un changement de variante ne remasque pas les éléments déjà lus.

## Vérifications

- `npm.cmd run lint` : succès.
- `npm.cmd run typecheck` : succès.
- `npm.cmd test` : **13 tests réussis**, aucun envoi réel.
- `NEXT_BUILD_DIR=.tools/ds-v2-build npm.cmd run build` (variable définie avec PowerShell) : succès. Le tsconfig réécrit automatiquement par Next a été rétabli exactement dans son état initial. Aucun changement de dépendance.
- `git diff --check` : succès.
- [75 contrôles de formats, rythme et boucles](controle.json), [11 contrôles d’interactions complémentaires](interactions.json) et [7 contrôles du build local / décodage MP4](production.json) : tous réussis.

Le hero est vérifié à 899/900/901 px, puis 1024×768, 1280×720, 1366×768, 1440×900, 1920×1080 et sur les écrans courts 900×480 et 1280×500. Texte à 200 % sur 900×480, 1280×720 et 1440×900 : pas de débordement, chevauchement ni découpe. Sous le hero, contrôle des deux rythmes à 320/390/768/900/901/1024/1440 px, et texte à 200 % sur 320/390 px.

Avant/après du hero : mêmes rectangles et styles à 360/390/768 px. Captures du même instant vidéo décodé (1 seconde) ; différence moyenne par canal inférieure à 1/255, avec égalité exacte sur les formats 390 et 768 px. Menus et Escape contrôlés dans les trois formats. Navigation clavier vérifiée sur ordinateur, dont absence de liens de menu invisibles. Le H1 et ses segments sont restés `rgb(255, 255, 255)` pendant **22,12 secondes de lecture réelle** : au moins un passage de boucle de chacun des clips de 12, 21,12 et 9,76 secondes, tous à vitesse 1. Six captures réparties dans leurs boucles ont aussi été examinées.

Sur une hauteur utile de 800 px, Ajusté démarre les entrées à environ **655,3–655,4 px** après un mouvement qui franchit 656 px, et les traits à **398,7–399,4 px** après franchissement de 400 px. Les durées natives sont 720 et 900 ms ; fins observées à 734 ms pour les entrées et 900–901 ms pour les traits, délai exclu et précision d’une frame. Le délai natif de 100 ms n’est appliqué qu’une fois. Initial : 600 et 780 ms natifs, fins observées à 600–617 et 784–785 ms. Contrôles de pause avant seuil, retour arrière, changement de hauteur, changement de variante, focus, ancre et défilement rapide.

Le carrousel conserve **675 ms de mouvement** et **4800 ms de repos**, mesurés entre deux transitions. La vidéo réelle du portfolio joue lorsqu’elle est visible, le hero s’arrête hors écran et le taxi retrouve son image après sa lecture. Les fichiers vidéo, démo et taxi sont inchangés par rapport à HEAD. Aucune erreur JavaScript/console nouvelle observée.

Les vidéos comparatives sont des captures Chrome horodatées, assemblées par le FFmpeg existant. Deux fenêtres de mêmes dimensions reçoivent les mêmes positions de défilement ; décalage de lancement de capture d’au plus 1 ms. Les labels sont ajoutés uniquement aux enregistrements, jamais au site. [Vidéo 390×844](comparaison-rythme-390.mp4), [vidéo 1440×900](comparaison-rythme-1440.mp4), [mesures d’enregistrement](videos.json). Elles durent environ 14 secondes ; la version ordinateur est réduite à 50 % pour présenter les deux fenêtres côte à côte. Aucun son enregistré.

## Fichiers et limites

Sources modifiées : `components/store/Herobanner.tsx`, `components/sections/studio-page.tsx`, `app/studio.css`, `app/page.tsx`, `app/config/motion.ts`, `README.md`. Sources ajoutées : `components/sections/studio-rhythm.tsx`, `components/sections/studio-heading-mark.tsx`, `app/studio-rhythm.css` et les trois scripts `scripts/ds-v2-*.mjs`. Les preuves sont dans ce dossier, hors de public.

Recette sur Chrome Windows headless, avec émulation de viewport et de préférence de mouvement. Aucun appareil mobile physique, Safari, Firefox ou lecteur d’écran testé. L’agrandissement de texte à 200 % n’est pas un geste de zoom tactile ; il agrandit la police racine. Les tests de clips couvrent un cycle réel complet et six instants visuels ; il ne s’agit pas d’une analyse image par image des vidéos sources. Le build local a été contrôlé sans publication. Aucun push ni déploiement effectué.
