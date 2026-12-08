# Correctif ciblé — hero DS et trajet du carrousel

## Demande

La refonte est intégrée. Corriger uniquement les trois problèmes ci-dessous en conservant la structure validée, les contenus, les couleurs, les liens et les autres sections.

1. Aucun texte du hero ne doit empiéter sur la première bande vidéo, y compris sur les écrans courts.
2. Décaler réellement la composition de la deuxième vidéo vers la droite pour rendre la peintre visible, comme dans la référence.
3. Corriger le retour cyclique des cartes du carrousel : la carte qui passe de gauche à droite doit contourner les autres par l'arrière, sans traverser le centre au premier plan.

Références :

- `reference/HERO_ACTUEL_A_CORRIGER.jpg` : capture du problème de texte et du personnage masqué.
- `reference/HERO_CIBLE_PEINTRE_VISIBLE.png` : composition recherchée, avec texte à gauche et peintre visible à droite.
- `reference/CARROUSEL_PROBLEME_OBSERVE.mp4` : copie allégée et sans audio de l'enregistrement fourni ; le croisement est notamment visible vers 3 à 4 secondes. Le moment précis dépend du décodage de la capture.

## 1. Diagnostic établi sur la version publique

Le 8 décembre 2026, les fichiers de `https://devstephspace.vercel.app/` contiennent les règles et comportements suivants. Vérifier leurs équivalents dans les sources du dépôt : les noms de chunks de production ne sont pas les fichiers à modifier.

### Hero

Les trois rangées vidéo mesurent `35.2% 31.5% 33.3%`. Le bloc `.ds-hero__copy` est positionné indépendamment avec `position: absolute; top: 38%`, puis une règle pour les écrans de hauteur inférieure à 700 px le remonte à **`top: 33%`**.

Le texte commence donc avant la fin de la première bande, située à **35,2 %**. La capture montre ce recouvrement. Le problème n'est pas nécessairement un débordement de l'élément vidéo : c'est aussi une incohérence entre le placement du texte et les limites des rangées.

La vidéo peintre utilise actuellement `object-position: 48% 42%`. Elle reste centrée sur la partie gauche du média, derrière les textes et boutons. Cela ne reproduit pas la composition de référence.

### Carrousel

Le composant exporté `ServicesCarousel` attribue trois positions logiques : `left`, `center`, `right`, selon l'index actif et un calcul modulo. Les cartes ont une transition CSS de transform d'environ 900 ms. Les positions latérales utilisent des translations horizontales opposées, une rotation Y légère et une échelle de `.8`.

Quand une carte change directement de `left` à `right`, le navigateur interpole sa translation **à travers le centre**. Il n'existe pas de trajet de recyclage explicite en profondeur dans ces trois états. L'enregistrement montre ce croisement pendant le passage Site internet → Application : Solutions du studio passe de gauche à droite en coupant les cartes au lieu de contourner la scène.

**Le défaut concerne le mécanisme de boucle, pas seulement la carte orange.** Vérifier toutes les cartes dans les deux sens. Un simple réglage de durée ou de `z-index` ne définit pas un trajet cohérent.

## 2. Hero : lier le texte à sa vraie zone

### Résultat attendu

- La première vidéo reste intégralement dans sa propre bande.
- Le titre, le sous-titre et les deux boutons restent dans la zone de la deuxième vidéo.
- Il existe une marge visible entre le début du texte et la séparation des deux bandes.
- Le bloc complet tient dans cette zone avec ses espacements, sans déborder sur la troisième vidéo.

### Mise en œuvre recommandée

Remplacer le positionnement indépendant en pourcentages par une disposition qui partage les mêmes rangées pour les scènes et leur contenu. Par exemple, la section du hero devient une grille : scène danseur en rangée 1, scène peintre et bloc texte superposés dans la rangée 2, scène artisan en rangée 3. L'en-tête et la flèche peuvent rester en superposition.

La hauteur de la rangée centrale doit tenir compte de la hauteur réelle du titre, du sous-titre, des deux CTA et des marges. Les deux autres rangées se répartissent la hauteur disponible. Les proportions 35,2 / 31,5 / 33,3 restent un repère visuel sur un écran confortable, pas une contrainte rigide qui ferait sortir les textes.

Une grille avec deux rangées flexibles et une rangée centrale dimensionnée par son contenu est une option. Les vidéos doivent être contenues dans des scènes dédiées, avec leurs dimensions intrinsèques neutralisées dans le calcul des rangées et un recadrage `cover`.

Si la structure actuelle est conservée, utiliser au minimum une seule source de vérité pour les limites des bandes et la zone du texte, avec gestion réelle de la hauteur du contenu. Ne pas ajouter un nouveau `top: 36%` ou une succession de correctifs en pixels sans vérifier la totalité du bloc.

**Accessibilité :** ne pas déplacer les vrais titres et boutons sous un ancêtre `aria-hidden="true"` servant aux vidéos décoratives. Le texte doit rester accessible. Un voile ou masque ne doit pas cacher visuellement une partie du titre pour simuler l'absence de débordement.

Sur les écrans courts, adapter les espacements et la typographie dans les limites de lisibilité, puis les hauteurs relatives des bandes. Conserver les CTA de 44 px minimum. Le hero tient dans un écran aux tailles usuelles ; en cas de zoom texte important ou de format extrême, autoriser une hauteur de secours si nécessaire plutôt que couper le contenu ou le faire remonter sur la première vidéo.

Retirer ou réécrire la règle `top: 33%` qui introduit le problème. Vérifier aussi les règles générales de marge des H1 et paragraphes et les surcharges aux breakpoints.

### Invariants vérifiables

Après chargement des polices et stabilisation du layout, mesurer les rectangles des scènes et du bloc texte :

- `copy.top >= scenePeintre.top + margeHaute` ;
- `copy.bottom <= scenePeintre.bottom - margeBasse` ;
- aucune intersection entre le bloc texte et la bande danseur ;
- aucune coupe du texte ou des CTA et aucun débordement horizontal du document.

Mesurer les conteneurs de scènes qui définissent le recadrage visible, pas la seule taille intrinsèque d'un fichier vidéo. Refaire ces mesures après changement de viewport et de hauteur visible du navigateur mobile.

## 3. Peintre : créer une vraie place à droite

### Résultat attendu

Texte et boutons restent groupés à gauche ; le visage et une partie identifiable du haut du corps de la peintre sont dégagés à droite, comme dans la référence. Préserver la vidéo d'origine, ses proportions et son orientation.

### Ajustement du média

La vidéo d'origine présente la peintre à gauche dans un plan large. Il faut ajuster la composition de la vidéo **dans la scène centrale**, pas déplacer toute la bande et pas étirer le visage.

Un changement de `object-position` seul peut être insuffisant si le média n'a presque pas de marge de recadrage. Attention : avec `cover`, choisir `object-position: right` peut déplacer le sujet visible vers la gauche du cadre, ce qui aggrave le problème.

Inspecter le média à sa taille réelle, puis combiner si nécessaire :

- une couche vidéo un peu plus large que sa scène ;
- un décalage horizontal réel de cette couche vers la droite ;
- un recadrage vertical qui conserve la tête ;
- une surface de fond continue à gauche, avec un voile doux ou une couche de rappel du même média/poster si un vide apparaît.

Le zoom et le décalage doivent être calibrés par breakpoint, pas imposés aveuglément à toutes les tailles. Une largeur autour de 135 à 160 % est seulement une piste de départ, à valider visuellement. Garder la scène recadrée dans son conteneur : aucun débordement dans les bandes voisines ni au niveau de la page.

Ne pas ajouter une deuxième vidéo décodée juste pour remplir une bande de fond : un poster ou une couche décorative légère peut suffire. Éviter une duplication reconnaissable du visage dans cette zone. Pas de bande noire, de rectangle vide, de raccord vertical dur ou de fond taupe abrupt.

### Ajustement de la zone de texte

Limiter la largeur réelle du groupe de texte et des CTA pour réserver un espace à droite. Adapter l'interligne, les marges et la taille des boutons avec mesure. Le sous-titre peut tenir sur deux lignes propres si nécessaire ; conserver son contenu.

Éviter de garder des boutons très larges qui recouvrent le visage même après décalage de la vidéo. Ne pas réduire exagérément les caractères pour gagner de la place : les labels restent lisibles et les cibles de 44 px minimum.

Les deux boutons conservent leurs couleurs et libellés validés. Le logo, le menu, la troisième vidéo et la flèche restent en place. Ne pas réintroduire le grand mot DEV-STEPH ou le bouton de pause du hero.

### Vérification du personnage

Vérifier plusieurs instants réels de la vidéo peintre, par exemple vers 0, 5, 10 et 20 secondes selon la durée du média. Une validation sur le poster seulement ne suffit pas. Rechercher un bon cadrage du visage au cours de la scène, sans garantir une pose identique à la maquette générée.

La correction concerne d'abord le layout à trois bandes mobile/tablette. Adapter séparément le layout desktop si ses vidéos sont en colonnes ; ne pas lui appliquer un décalage mobile qui masquerait la scène voisine.

## 4. Carrousel : définir le trajet cyclique

### États de repos à conserver

| Carte active | Gauche | Centre | Droite |
|---|---|---|---|
| Site internet | Solutions du studio | Site internet | Application |
| Application | Site internet | Application | Solutions du studio |
| Solutions du studio | Application | Solutions du studio | Site internet |

La disposition de repos est correcte. Corriger le trajet entre les états.

### Trajets souhaités

Dans le sens automatique Site → Application → Solutions → Site :

- la carte centrale part vers la gauche ;
- la carte de droite vient au centre ;
- la carte de gauche retourne à droite **en passant par l'arrière**, avec une profondeur cohérente, sans couper les textes et boutons au premier plan.

Dans le sens inverse, appliquer exactement le trajet inverse : la carte de droite repasse derrière pour revenir à gauche. Toutes les cartes suivent les mêmes règles, pas un cas spécial lié au nom « solutions ».

### Pistes robustes

Deux approches possibles, à choisir selon le composant :

1. Garder les états actuels et ajouter une phase explicite de retour arrière gauche → arrière → droite et sa symétrique, synchronisée avec les deux autres cartes.
2. Piloter une phase de rotation continue et en déduire la position horizontale, la profondeur et l'échelle de chaque carte. La carte qui recycle passe par une profondeur arrière maximale ; les autres avancent sur leur trajet visible.

Avec une phase continue, garder un compteur de déplacement non tronqué pour l'animation. Utiliser le modulo pour sélectionner l'identité de la carte active, sans animer un angle ramené brutalement de 360° à 0° ou réciproquement. Cela éviterait de remplacer le défaut actuel par une rotation dans le mauvais sens au raccord.

Les cartes restent droites et lisibles au centre ; ne pas transformer le composant en cube, afficher leur dos ou lancer un tour complet pour un changement de service. Le passage par l'arrière reste discret. Garder le style de profondeur doux et les durées actuelles si elles conviennent.

Ne pas corriger le défaut uniquement avec `z-index`, une opacité mise à zéro pendant toute la transition ou la désactivation de l'animation. Il faut un trajet qui conserve le sens du mouvement, une profondeur correcte et une réapparition sans saut. Une atténuation modérée pendant le passage arrière peut accompagner ce trajet.

### Gestion des commandes

- Autoplay, swipe, sélection d'une carte latérale et onglets doivent utiliser le même moteur de transition.
- Définir le sens explicite de chaque changement ; ne pas déduire le déplacement d'une simple comparaison des indices modulo.
- Sérialiser ou gérer proprement les interactions rapides pendant une transition. Pas de timers concurrents, saut d'état, mauvaise carte centrale ou clic résiduel après un swipe.
- Conserver arrêt/reprise existants, pause au focus/survol, arrêt hors écran et respect du mouvement réduit.
- Ne pas déplacer le focus au rythme de l'autoplay. Garder les CTA des cartes non actives hors de la navigation clavier et les sélections accessibles.
- Ne pas ajouter de flèches précédent/suivant ; conserver les commandes discrètes déjà présentes et leur fonctionnement utile.

## 5. Vérifications à effectuer dans le dépôt

### Hero

Vérifier au minimum 320 × 568, 360 × 640, 390 × 740, 390 × 844, 412 × 915, 768 × 1024, 844 × 390 en paysage et 1280 × 800. Inclure une hauteur juste en dessous et juste au-dessus de 700 px, car c'est le breakpoint actuellement fautif.

Vérifier la hauteur visible avec les barres du navigateur affichées puis rétractées lorsque l'outil disponible le permet. Contrôler aussi le zoom texte et le mouvement réduit. Aucun chevauchement avec la première bande, personnage central dégagé, contenu entier et CTA utilisables.

Utiliser des captures de la vidéo à plusieurs temps pour contrôler le cadrage, pas seulement le poster. Garder une capture avant/après représentative à 390 px et au moins un écran court à 320 px.

### Carrousel

Vérifier les six transitions adjacentes : Site → Application, Application → Solutions, Solutions → Site, puis les trois inverses. Contrôler notamment le retour Solutions gauche → droite pendant Site → Application.

Faire au moins trois cycles automatiques et des balayages dans les deux sens. Tester aussi des changements rapides, la sélection directe et une reprise après pause.

Capturer ou inspecter le mouvement à plusieurs étapes, par exemple 0 %, 25 %, 50 %, 75 % et 100 % de sa durée. **Une capture seulement après la fin de l'animation ne peut pas détecter ce défaut.** Vérifier qu'aucune carte recyclée ne traverse les contenus au premier plan et qu'aucune ne disparaît puis réapparaît par téléportation.

Un test des indices de repos ne suffit pas. Ajouter une vérification ciblée de la trajectoire ou des phases d'animation, accompagnée de la vidéo réelle du composant corrigé si possible.

### Qualité et compte rendu

Exécuter les contrôles du dépôt adaptés aux changements : lint, types, build et tests ciblés utiles. Ne pas refaire les autres sections. Si un navigateur ou appareil n'est pas disponible, le préciser sans déclarer ce contrôle réussi.

Terminer les corrections locales autorisées sans demander une approbation à chaque réglage. Préserver le travail existant et ne pas déployer sans instruction. Présenter les fichiers modifiés, les captures du hero corrigé, une vérification du trajet du carrousel et les contrôles réellement passés.

## Statut de ce dossier

Ce correctif résulte de l'analyse de la capture, de l'enregistrement fourni et des fichiers CSS/JavaScript publics. Le dépôt source n'est pas disponible dans cette conversation : aucune correction du site n'est encore appliquée ici. Le brief décrit les changements à réaliser et à vérifier par Codex dans le vrai projet.
