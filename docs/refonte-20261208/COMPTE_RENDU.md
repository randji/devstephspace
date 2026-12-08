# Refonte DS — 8 décembre 2026

## Page complète intégrée

Le brief consolidé `PACK_CODEX_REFONTE_DS` a été lu avec la référence du hero, les deux croquis, les bases d'intégration et l'état public observé. La page existante `app/page.tsx` a été modifiée ; aucune deuxième page d'accueil, dépendance de production, offre ou backend supplémentaire n'a été créé. La stack Next.js 15.5.29, React 19 et Tailwind existante est conservée.

Toutes les zones demandées sont intégrées, dans cet ordre :

1. Hero vidéo sur un écran : trois bandes mobiles, trois colonnes desktop, petit logo original, titre HTML unique, deux CTA en verre, menu et lien vers `#publics`. Le grand DEV-STEPH et l'ancien contrôle de pause du hero ont été retirés selon la nouvelle référence.
2. Publics en triangle : Artiste à gauche, Indépendant à droite, Association centrée dessous, dans le même ordre de lecture du DOM. Descriptions condensées du nouveau brief, photos existantes et recadrages adaptés ; aucune action fictive.
3. Présentation du studio et carrousel 3D : palette BVO, icônes, ondulations et capsules assorties conservées. Carte centrale droite, voisines en retrait, sélection par onglets, clavier et geste horizontal. Un seul CTA est accessible au centre ; les contenus voisins sont `inert` et sélectionnables visuellement par un bouton séparé, sans lien imbriqué.
4. Trois projets en colonne centrée, y compris sur ordinateur : Portfolio artiste, Taxi entre nous, Illustration / conception. Le troisième visuel est une composition HTML des icônes existantes, légendée « Exploration visuelle du studio ». Aucun client ou projet livré n'a été inventé.
5. Méthode resserrée, contact, formulaire d'environ 600 px et footer harmonisé avec logo et adresse existants.
6. Fond à reliefs commun après le hero : deux textures WebP aux extrémités, fondues, sans fond fixe, répétition par carte ou interception des clics.

Le carrousel utilise un seul délai de 6 secondes, nettoyé à chaque interruption, et des transitions de 900 ms. Il s'arrête au survol, au focus, pendant le geste, hors écran et en arrière-plan. Le mouvement réduit désactive sa rotation et conserve la sélection manuelle. Les trois vidéos restent muettes, en boucle et `playsInline`, avec lecture suspendue hors écran et en arrière-plan. Leurs posters servent au mouvement réduit, aux économies de données et aux refus d'autoplay.

## Réutilisation des ressources

`asset-audit.json` compare les empreintes des fichiers du pack aux ressources du dépôt. Le logo, les trois vidéos optimisées, leurs posters, les captures de projets et les icônes BVO étaient déjà présents et ont été réutilisés à leurs chemins existants. Aucune copie supplémentaire de ces médias n'a été ajoutée à `public/`.

Seuls les deux fonds WebP manquants ont été ajoutés dans `public/studio/backgrounds/`, et deux fichiers Lato dans `app/fonts/`. Les PNG masters restent dans le pack de référence. `next/font/local` remplace le téléchargement Google Fonts au build ; aucune police distante n'est chargée par le navigateur.

`technical-results.json` confirme que le logo `public/logoDSteph.png`, les trois vidéos de `/studio/video/` et les posters sont identiques à leur version Git initiale. Le pack de référence n'est pas servi comme page ni comme image de fond du hero.

## Vérifications réellement exécutées

### Dépôt et production

- `npm run lint` : réussi.
- `npx tsc --noEmit` : réussi.
- `npm run build` : réussi, avec génération de `/` et `/mentions-legales`.
- `git diff --check` : réussi.
- `node scripts/verify-refonte.mjs` sur le serveur de production local : réussi ; 22 routes/médias répondent HTTP 200, toutes les images HTML déclarent une largeur et une hauteur, aucun ID dupliqué, H1 unique, HTML français, trois services et trois projets rendus côté serveur.
- Le lien Portfolio a été revalidé le 8 décembre 2026 : HTTP 200. Taxi conserve une destination de contact, sans URL publique inventée.

Les dossiers des packs sont exclus de TypeScript et ESLint : leurs bases TSX sont des références, pas des composants de l'application à compiler. Le point d'entrée historique `scripts/studio-qa.mjs` appelle désormais le banc unique `scripts/refonte-qa.mjs`, plutôt que de conserver deux implémentations de recette divergentes.

### Rendu et interactions dans Chrome Windows

Le banc utilise le build de production réel, dans des viewports de dimensions explicites. Le rapport `browser-results.json` contient **34 contrôles réussis et les six formats demandés** :

| Format | Hero d'un écran et deux CTA visibles | Débordement horizontal | Triangle / projets en colonne |
| --- | --- | --- | --- |
| 320 × 568 | Oui | Aucun constaté | Vérifiés |
| 360 × 700 | Oui | Aucun constaté | Vérifiés |
| 390 × 740 | Oui | Aucun constaté | Vérifiés |
| 390 × 844 | Oui | Aucun constaté | Vérifiés |
| 768 × 1024 | Oui | Aucun constaté | Vérifiés |
| 1280 × 800 | Oui | Aucun constaté | Vérifiés |

Les contrôles ont vérifié :

- Cycle réel Site → Application → Solutions → Site, sans raccourcir les délais de lecture ; sélection latérale sans navigation ; un seul CTA accessible au centre.
- Sélection clavier avec déplacement du focus entre les onglets ; pause pendant le focus, au survol, hors écran et en arrière-plan ; commande de suspension/reprise.
- Balayage synthétique par événements de pointeur tactile, puis glissement manuel à la souris dans le vrai navigateur. Le geste sélectionne un service et ne navigue pas vers le contact.
- Menu modal ouvert, lien « Le studio » vers `#studio`, flèche du hero vers `#publics`, ancres locales valides. Complément manuel : navigation avec Tab, fermeture par Échap et retour visible du focus sur le bouton du menu, sans retour de défilement intempestif lors d'un choix de destination.
- Défilement normal des pages et inspection visuelle du hero, du triangle, du carrousel, des trois projets, de la méthode et du contact. Le recadrage de l'artisan desktop et des publics a été ajusté après cette inspection.
- Trois vidéos réellement en lecture avec progression du temps, arrêt hors écran, images décodées et textes visibles. Des captures prises à différents instants confirment l'utilisation des vraies vidéos.
- Mode mouvement réduit simulé : pas d'autoplay vidéo ni carrousel, et sélection manuelle des trois services. Complément manuel par émulation native Chrome DevTools de `prefers-reduced-motion: reduce`, rétablie ensuite.
- Refus d'autoplay simulé : posters et CTA conservés, sans erreur JavaScript non gérée.
- Formulaire vide refusé, e-mail invalide refusé, saisie valide acceptée, préremplissage du service actif et maintien du repli `mailto:contact@devsteph.fr` sans faux succès d'envoi.
- Texte à 200 % à 320 px : un petit débordement a été corrigé dans les libellés de sélection et les groupes flexibles ; le contrôle est maintenant réussi. Le hero peut grandir avec la taille de police pour préserver la lecture agrandie.
- Console du site ouverte directement hors du banc : zéro message d'erreur d'exécution. Le rapport instrumenté n'enregistre aucune erreur JavaScript non gérée.

Le banc simule explicitement les changements de visibilité, de préférence de mouvement et le refus de lecture dans une réponse HTML réservée à sa propre route locale `__case`. Ces simulations ne sont pas incluses dans l'application de production.

## Captures du rendu réel

Les captures ont été faites avec Chrome et recadrées autour du viewport du site, sans génération ni modification du contenu :

- `mobile-hero.png` et `mobile-320.png` : trois vidéos et CTA dans le premier écran.
- `mobile-publics.png` : triangle compact et recadrages finaux.
- `mobile-services.png` : carte centrale et voisines sur téléphone.
- `desktop-hero.png` et `desktop-services.png` : adaptation sur ordinateur.
- `desktop-projets.png`, `desktop-conception.png`, `desktop-methode.png`, `desktop-contact.png` : suite de page intégrée.

Les fichiers suffixés `-fenetre` conservent les captures natives avec le banc autour. Les images du site continuent de distinguer capture réelle du portfolio et concept illustratif Taxi ; les captures de recette sont bien des captures du rendu local.

## Limites précises

- Après validation locale, le propriétaire a demandé l'enregistrement de la refonte sur `main` et son envoi sur GitHub pour déclencher le déploiement Vercel. Les ressources et rapports de recette accompagnent le code.
- La recette porte sur Chrome sous Windows et des viewports mobiles/tablette/desktop. Safari/iOS, appareils physiques et lecteur d'écran ne sont pas disponibles ici ; aucun audit d'accessibilité exhaustif n'est revendiqué.
- Le formulaire conserve le repli existant par messagerie. Aucun transport serveur n'a été ajouté et aucun e-mail réel n'a été envoyé : la réception effective et le logiciel de messagerie du visiteur restent hors de cette validation.
- Chrome affiche dix recommandations non bloquantes « Lazy-loaded images should have explicit dimensions », malgré les attributs de dimensions vérifiés dans le HTML et les cadres CSS réservés. Aucun défaut de chargement ou débordement associé n'a été constaté ; ce diagnostic persistant n'a pas été entièrement expliqué.
- Les mentions professionnelles encore absentes des mentions légales et le statut provisoire de DEV-STEPH restent ceux du prototype existant. Les statuts des projets n'ont pas été embellis.

## Fichiers principaux

`components/store/Herobanner.tsx`, `components/sections/services-carousel.tsx`, `components/sections/studio-page.tsx`, `app/studio.css`, `app/page.tsx`, `app/layout.tsx`, `components/layout/footer.tsx`, `components/forms/contact-form.tsx`, `app/fonts/`, les deux fonds WebP et les scripts de recette.
