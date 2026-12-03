# Refonte DEV-STEPH — 3 décembre 2026

## Résultat

Page intégrée dans le dépôt existant, sans changement de framework ni ajout de dépendance de production. Aucun déploiement en production ni achat de domaine. La synchronisation Git se fait sur une branche dédiée, sans modification de `main`.

Le logo original `public/logoDSteph.png` est inchangé. Le favicon est maintenant une réduction du même logo. La composition du hero conserve ses trois panneaux, le nom en contour blanc et le logo central en bas. Les panneaux restent côte à côte sur ordinateur et empilés sur téléphone, comme dans le composant d’origine. Le slogan de travail est affiché depuis la configuration.

La page présente exactement trois publics dans l’ordre Artiste, Association, Indépendant avec les textes du JSON, sans bouton ni panneau social. Viennent ensuite les trois services distincts, deux projets, la méthode et le contact. Les anciens faux projets, portrait cassé, réseaux génériques et années figées ne sont plus rendus.

Le fond original a été relevé dans `app/page.tsx` : `bg-gradient-to-br from-stone-50 to-stone-100`, soit `#fafaf9` vers `#f5f5f4`. Les services et le contact utilisent un dégradé neutre `#f1f2f3` vers blanc. Aucun halo coloré ni surface verte de thème.

## Médias utilisés

Inventaire détaillé : `media-inventory.json`. Toutes les vidéos sont en H.264 ; aucune nouvelle vidéo n’a été créée ou téléchargée comme contenu.

| Source existante | Qualité | Poids | Usage |
| --- | --- | --- | --- |
| `/video/danseur.mp4` | 1920 × 1080, 24 i/s, 12,05 s | 9,22 Mo | Panneau gauche |
| `/video/peintre.mp4` | 4096 × 2160, 25 i/s, 21,12 s | 40,43 Mo | Panneau central |
| `/video/artisan.mp4` | 1920 × 1080, 25 i/s, 9,77 s | 6,72 Mo | Panneau droit |
| `/video/association.mp4` | 1920 × 1080, 29,97 i/s, 12,65 s | 9,09 Mo | Disponible, non chargé |
| `/video/serviceDanse.mp4` | 1080 × 1920, 25 i/s, 11,92 s | 7,87 Mo | Disponible, non chargé |

Les trois dérivés servis dans `/studio/video/` totalisent 3 295 710 octets contre 56 362 022 octets pour leurs sources, soit environ 94 % de réduction. Largeur 1280 px, proportions conservées, H.264, sans audio, démarrage progressif (`faststart`). Les originaux n’ont pas été modifiés. Les posters WebP de `/studio/posters/` sont extraits à une seconde des vidéos correspondantes.

Les cinq illustrations du pack sont utilisées pour les trois publics, la méthode et Taxi entre nous. Les variantes WebP sont conservées ; `next/image` fournit en plus ses tailles responsives, des dimensions explicites et le chargement différé sous le hero. Les sources PNG et la maquette restent hors du dossier public.

Le portfolio `https://portfolioartist-eosin.vercel.app/` a été vérifié en HTTP 200 puis ouvert dans Chrome. `public/studio/images/portfolio-prototype.webp` est une vraie capture de ce prototype, réalisée le 3 décembre 2026. Son contenu peut évoluer après cette capture. Taxi reste « Prototype — visuel illustratif » et son lien ouvre le contact avec le sujet prérempli. Aucune URL Taxi n’a été inventée.

L’outil temporaire FFmpeg provient du paquet npm `@ffmpeg-installer/win32-x64`. Il est isolé dans `.tools/`, ignoré par Git, et n’est ni une dépendance du site ni une ressource publiée.

## Vérifications effectuées

- `npm run lint` : réussi. Le script obsolète `next lint` a été remplacé par ESLint 9 ; la configuration CommonJS historique de Tailwind est reconnue.
- `npm run build` : réussi, avec vérification TypeScript, contrôle Next.js et génération statique de la page et des mentions légales.
- Recette dans Chrome sur le build de production : `browser-results.json`, cinq largeurs 320 / 390 / 768 / 1280 / 1440 px, quatre positions de défilement par largeur, aucun débordement horizontal constaté.
- Vérification visuelle des cinq largeurs, du hero séparément et des sections basses par rapport à la maquette. Captures jointes : `desktop-1440-services.png` et `mobile-390-publics.png`, dans le banc local avec un viewport intérieur de la largeur annoncée ; `desktop-projets.png` montre directement les deux projets intégrés.
- Images décodées, trois vidéos lisibles sans audio, pause/reprise et pause hors écran, ancres valides, trois besoins de services et sujet Taxi préremplis, formulaire vide ou e-mail invalide refusés.
- HTML sans JavaScript : textes, ancres et contact présents ; vidéos statiques et posters conservés. Le contrôle vidéo n’est ajouté qu’après initialisation JavaScript.
- Texte agrandi à 200 % à 320 px : pas de débordement horizontal.
- Clavier manuel : lien d’accès rapide, focus visible sur la carte de service, activation par Entrée jusqu’au contact et navigation dans les champs.
- Chrome DevTools, émulation `prefers-reduced-motion: reduce` : posters présents, bouton « Lire les vidéos », aucune lecture automatique. Émulation rétablie ensuite.
- Contact manuel avec données fictives : Chrome confirme l’appel au gestionnaire externe `mailto:` avec adresse, sujet, nom, e-mail et message encodés. Aucun message envoyé. Le retour indique explicitement que l’envoi doit être effectué dans la messagerie.
- Console du parcours principal : aucune erreur d’exécution constatée. Toutes les images possèdent des attributs de dimensions explicites, contrôlés dans le HTML de production, et des emplacements réservés par CSS. Chrome continue néanmoins à afficher quatre recommandations non bloquantes « Lazy-loaded images should have explicit dimensions » ; ce diagnostic persistant n’a pas été entièrement expliqué. L’avertissement de Chrome concernant les sites intermédiaires après ouverture du gestionnaire externe est propre à sa politique de navigation, sans erreur de page.
- Contrastes calculés : texte principal/fond 15,6:1, texte secondaire/blanc 8,86:1, accent/gris clair 5,63:1, texte blanc/bouton 15,13:1. Voiles sombres localisés sur les photos ; lisibilité contrôlée visuellement.

## Limites avant publication

- `DEV-STEPH` reste provisoire ; le slogan « Vos idées prennent forme. » reste une valeur éditoriale de travail, tous deux modifiables dans `app/config/studio-content.json`.
- `contact@devsteph.fr` est l’adresse configurée dans le dépôt. Son propriétaire et la réception effective ne peuvent pas être confirmés par un simple test de lien. Aucun transport serveur n’existe ; le repli dépend du logiciel de messagerie du visiteur. Un envoi réel et sa réception n’ont pas été testés.
- Les mentions professionnelles de l’éditeur (statut, adresse, immatriculation) restent à fournir pour finaliser les mentions légales avant publication. Aucun renseignement n’a été inventé.
- Taxi entre nous ne dispose pas d’une URL publique confirmée ; son aperçu demeure illustratif. Le portfolio demeure un prototype, sans statut de livraison client.
- Recette réalisée dans Chrome sur Windows, avec viewports et agrandissement du texte. Pas de test sur appareils physiques, Safari/iOS, lecteur d’écran ni audit d’accessibilité exhaustif.

## Fichiers principaux

`app/page.tsx`, `components/store/Herobanner.tsx`, `components/sections/studio-page.tsx`, `components/contact/contact-link.tsx`, `components/forms/contact-form.tsx`, `components/layout/footer.tsx`, `app/mentions-legales/page.tsx`, `app/layout.tsx`, `app/studio.css`, `app/config/studio-content.json` et `app/config/studio.ts`.

La modification locale préexistante de `components/store/Service.tsx` a été conservée (nettoyage des fins de ligne uniquement) ; ce composant historique ne fait plus partie de la page rendue. Les changements préexistants du hero, notamment le grand logo, ont été repris dans la refonte.
