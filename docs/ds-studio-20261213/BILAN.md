# Bilan d’intégration de DS Studio · 13 décembre 2026

**Code local vérifié. Campagne en attente.** Le contact public fonctionne en préparation et copie uniquement. Le service d’envoi réel est désactivé. L’adresse publique actuelle reste https://devstephspace.vercel.app. Aucune modification distante, aucun envoi réel, achat, DNS, push, fusion ou déploiement.

[Galerie locale](GALERIE.html) · [52 contrôles](CONTROLES.csv) · [Configuration et retour arrière](CONFIGURATION.md) · [Dossier des captures](preuves/)

## Point de départ

- Studio, dépôt `devstephspace`, branche locale `feat/ds-studio-parcours` depuis `main` à `97a458e`. Les deux suppressions de ZIP préexistantes, les pièces jointes et les packs de travail restent intacts. Le nouveau pack est ignoré et hors de public. Les sources compilées par Tailwind sont limitées à l’application et aux composants.
- Démo identifiée par les contenus, médias et projets du portfolio danse, dépôt voisin `PortfolioArtiste`, branche locale `feat/ds-studio-retour` depuis `5e3c7bb`. La branche de départ avait déjà un commit local d’avance. Les dossiers utilisateur préexistants sont conservés. Les consignes AGENTS et les guides Next 16 locaux ont été consultés. Aucun transfert séparé nécessaire.
- [Relevé initial](diagnostic-initial.json) et images `*-avant.png`. Les trois lectures publiques initiales répondaient HTTP 200. Comme dans le dépôt initial, l’accueil utilisait DEV-STEPH et l’offre déjà DS Studio. La démo publique ne présentait pas le nouveau retour. Le champ historique « deployment » correspond à un identifiant de requête Vercel. Il ne permet pas de confirmer le commit déployé.
- Lint et TypeScript du studio passaient avant modification. Aucun script npm test à l’origine. Les anciennes recettes du dépôt, dont celles qui attendent le bouton de pause, documentent d’autres versions et n’ont pas servi de validation finale.
- Les cinq références ont été examinées. La 01 signalait un fond blanc sous les portraits. La 02 guide désormais les photos pleine hauteur et le dégradé noir continu. Les références 03, 04 et 05 correspondaient au bouton de pause, aux liens texte des projets et aux six anciens choix. Les descriptions courtes ont été conservées.

## Modifications par lot

1. **Marque et URL** — `app/config/public.ts`, `lib/parcours.mjs`, métadonnées des trois routes, sitemap, robots, configuration Next et exemples d’environnement des deux dépôts. Les politiques d’indexation de production et de prévisualisation sont distinctes.
2. **Accueil** — `components/store/Herobanner.tsx`, `components/sections/`, `app/studio.css`. Le logo DS, Lato, les deux boutons compacts, le recadrage peintre et les trois vidéos `public/studio/video/{danseur,peintre,artisan}.mp4` restent en place. Navigation, profils, projets, services, Stéphane, trois questions et contact se suivent. Croquis d’atelier identifié comme illustration. Les trois couleurs, les ondes et la trajectoire 3D préexistante sont conservées.
3. **Offre** — `app/portfolio-artiste/`, contenu JSON et catalogue commun. Deux prix, démo et tarifs accessibles dès l’introduction à 320 × 480. Les limites des formules sont précisées. Sept questions et un seul formulaire. [Origine de l’aperçu](capture-demo.json) du portfolio, enregistré sur la démonstration publique sans son. Le taxi détouré retrouve son image après 2,5 s.
4. **Retour démo** — `PortfolioArtiste/src/content/demo-studio.ts`, `src/components/DemoReturn.tsx`, CSS associé, montage dans la galerie et contact. Lien permanent et fermeture mémorisée dans l’onglet si possible. La première capture mobile montrait une flèche couverte. Le bandeau est désormais dans le flux après la galerie jusqu’à 959 px ou en fenêtre très basse. L’animation des projets et le CMS sont inchangés.
5. **Contact** — `components/forms/`, `app/api/contact/route.ts`, `lib/contact/server.mjs`. Deux contextes, sélection par URL, validation, téléphone facultatif, retour d’erreur, copie, verrou, dédoublonnage et contrôles serveur. Resend a été retenu comme adaptateur interchangeable. Aucun compte ni secret créé. Les mentions s’adaptent au mode.

## Mesures

| Mesure | Avant et valeur trouvée | Après | Preuve |
| --- | ---: | ---: | --- |
| Animation | 900 ms | 675 ms | [Mouvement](mouvement.json), même durée automatique, manuelle et en glissement |
| Repos hors mouvement | 6 000 ms | 4 800 ms | 4 805 à 4 811 ms observées entre transitions |
| Accueil à 1 363 × 936 | 6 490 px | 5 766 px | [Formats](formats.json) |
| Section projets au même format | 2 256 px | 1 398 px | Hauteur mesurée dans le DOM, arrondie |

L’historique et les constantes initiales confirmaient que l’accélération manquait. Facteurs 0,75 et 0,80 appliqués une seule fois dans `app/config/motion.ts`. Sur les six rotations, les événements de début et fin observés sont espacés de 690 à 743 ms, rafraîchissement et mise à jour React compris. La durée des animations Web Animations est de 675 ms. Les mesures de profondeur intermédiaires, le pointeur inactif et le contenu inerte confirment le recyclage arrière. Le test hors champ a été repris après un défilement explicite vers le hero, car le navigateur restaurait la position du carrousel au rechargement.

| Fenêtre et étape | Avant, requêtes / octets | Après, requêtes / octets |
| --- | ---: | ---: |
| 390 × 844, ouverture | 30 / 3 775 917 | 31 / 3 780 134 |
| 390 × 844, parcours | 39 / 3 861 668 | 42 / 4 626 348 |
| 1 280 × 802, ouverture | 29 / 3 776 695 | 31 / 3 820 969 |
| 1 280 × 802, parcours | 41 / 3 874 141 | 43 / 4 641 143 |

[Mesures réseau et SEO](seo-transferts.json). Une passe Chrome par taille et par version, contextes neufs, builds locaux de production de 97a458e et de la branche, même ordre de défilement et mêmes pauses. Requêtes observées par Playwright, somme des transferSize disponibles au moment de la mesure. L’ouverture augmente d’environ 4 Ko sur mobile et 44 Ko sur ordinateur. Le parcours complet ajoute environ 0,77 Mo avec les nouvelles illustrations et vidéos différées. Les trois films d’origine dominent toujours l’ouverture. Aucun téléchargement du clip vertical. Ces mesures ne prédisent pas le débit sur un réseau mobile ni les performances du CDN.

## Recette exécutée

| Contrôle | Résultat et preuve |
| --- | --- |
| Studio | `npm run lint`, `npm run typecheck`, `npm test` réussis. [13 tests Node](unitaires.txt). Builds Next réussis avec [origine fictive de prévisualisation](build-3111.txt) puis [origine actuelle](build-3110.txt). |
| Chrome | 94 vérifications de [formats](formats.json), 27 de [navigation et replis](navigation.json), 16 de [mouvement](mouvement.json), 79 de [parcours](parcours.json), 16 de [liaison avec la démo](demo-locale.json), 18 d’[origines et transferts](seo-transferts.json). Aucun échec sur les passes finales. |
| Contact | [9 requêtes HTTP locales](http-local.json) vers le serveur en mode test. Le double déclenchement dans la page produit une requête. Refus, indisponibilité, délai et fréquence vérifiés sur les fonctions locales. Les réponses d’interface 422, 502, 503, 429 et 504 sont interceptées. Adaptateur avec fetch injecté, brouillon mailto vérifié comme texte. Aucune remise à un fournisseur ou réception réelle. |
| PortfolioArtiste | `npm run typecheck`, `npm run media:verify` (10 vidéos), `npm run test:cms:domain` (8 tests), `npm run build` et [33 tests Edge](demo-edge.txt) réussis. Build local Next 16 identifié par `hPRF0eqm7l4QxBeg-ckkD`. Pas de script lint dans ce dépôt. CMS externe désactivé pour la recette. |
| Liaisons | Deux applications locales réelles. Les liens Vercel ont été vérifiés puis interceptés dans le navigateur pour rejoindre les ports locaux. Entrée directe sans stockage, nouvel onglet et même onglet, lecteur agrandi, fermeture et retour aux tarifs contrôlés. Le mode client faux est testé sur la fonction de retour et les gardes ont été relues. Aucun site de client réel testé. |
| Origines | Deux sorties isolées, canoniques sans sélection, images de partage, sitemap, robots et en-tête de prévisualisation contrôlés. L’origine Vercel est restaurée par la configuration par défaut. [Recherche dans les fichiers publics et les sorties textuelles](scan-public.json). Aucune requête au domaine fictif. |
| Accessibilité | 320 × 480, 320 × 640, 360 × 800, 390 × 844, 412 × 915, 768 × 1 024, 1 024 × 768, 1 280 × 802, 1 363 × 936, 1 600 × 992, plus 700 × 390 et 390 × 700/701. Texte racine à 200 % sur 320, 390 et 1 280. Un débordement de 18 px de la planche croquis a été corrigé puis retesté. Clavier, Échap, focus, cibles principales de 44 px, FAQ, geste tactile émulé, pause hors champ et réduction des mouvements vérifiés. Visibilité d’onglet simulée. |

### Reproduire les tests navigateur

Depuis le studio, utiliser Chrome et Playwright Core 1.65.2 dans `.tools/browser-qa` selon la convention des recettes historiques. Si nécessaire, installer cet outil à part dans ce dossier avec `npm install --prefix .tools/browser-qa playwright-core@1.65.2`. La variable `CHROME_PATH` permet de remplacer le chemin Windows par défaut.

Lancer chaque serveur sur 127.0.0.1. Garder les mêmes variables pour le build et le démarrage de chaque instance. Les dossiers temporaires de compilation ne sont pas des livrables.

- 3110, studio courant en mode disabled, `NEXT_BUILD_DIR=.tools/build-current`.
- 3111, même studio avec `NEXT_BUILD_DIR=.tools/build-example`, `NEXT_PUBLIC_STUDIO_ORIGIN=https://studio.example` et `VERCEL_ENV=preview`.
- 3112, copie isolée de la version initiale 97a458e compilée en production.
- 3113, studio en développement avec `CONTACT_MODE=test`, `CONTACT_TEST_SCENARIO=success`, `NEXT_PUBLIC_STUDIO_ORIGIN=http://127.0.0.1:3113` et `NEXT_BUILD_DIR=.tools/test-dev`.
- 3120, PortfolioArtiste compilé en mode démo, CMS désactivé, origine de retour actuelle. Pour les tests du dépôt danse, régler `TEST_URL=http://127.0.0.1:3120` et lancer `npm run test:browser`.

Les commandes studio sont `npm run build` puis `npm run start -- --hostname 127.0.0.1 --port PORT`, ou `npm run dev -- --hostname 127.0.0.1 --port 3113` pour le transport de test. Lancer les scripts ci-dessous individuellement depuis la racine du studio. Les preuves correspondantes sont régénérées.

```sh
node scripts/ds-formats.mjs
node scripts/ds-navigation.mjs
node scripts/ds-mouvement.mjs
node scripts/ds-parcours.mjs
node scripts/ds-demo.mjs
node scripts/ds-origines.mjs
node scripts/ds-http.mjs
```

## Décisions restantes

**Local.** Changements disponibles sur les deux branches de travail, sans commit ni publication. Les serveurs de recette ont été arrêtés. Les captures proviennent de navigateurs sur ordinateur. WebKit, téléphone physique, clavier virtuel, lecteur d’écran et plein écran natif de la démo restent non vérifiés. La suppression de la commande de pause dédiée laisse une limite pour les personnes souhaitant arrêter la rotation sans choisir de contenu. Aucune certification d’accessibilité.

**Avant campagne.** Confirmer le contrôle de la boîte, le statut de l’éditeur, son adresse professionnelle, son immatriculation, les coordonnées légales complètes de l’hébergeur, les destinataires, la conservation des données et l’exercice des droits. Confirmer les droits et crédits des médias de démonstration et la portée des animations sur devis. Le croquis reste une illustration. Aucun portrait ni témoignage inventé. Vérifier la limitation partagée et l’adresse du proxy sur l’hébergement choisi.

**Activation ultérieure.** Préparer `CONTACT_FROM`, `CONTACT_TO`, `CONTACT_PROVIDER_KEY` et, si confirmée, `NEXT_PUBLIC_CONTACT_EMAIL`. Autoriser et effectuer un vrai test de réception contrôlé avant ouverture du service. Le changement de domaine est indépendant et attend l’acquisition. Voir la [procédure](CONFIGURATION.md).
