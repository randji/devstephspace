# Pack Codex — refonte du studio DS

Version : 3 décembre 2026. Site à reprendre : https://devstephspace.vercel.app/

Ce dossier contient le brief consolidé, la dernière maquette demandée (gris très léger vers blanc), les textes, les visuels générés et les icônes SVG prêts à intégrer. Il prépare une modification du projet existant, pas une reconstruction du hero.

## Ordre de lecture
1. `01_BRIEF_CODEX_STUDIO_DS.md` : décisions, architecture, comportements et mise en œuvre.
2. `maquettes/maquette-reference-desktop.png` : référence pour les sections APRÈS les trois cartes de publics.
3. `02_TEXTES_ET_CONTENUS.json` : textes exacts et contenu paramétrable.
4. `03_GUIDE_ASSETS.md` et `public/studio/assets-manifest.json` : rôle de chaque fichier, dimensions et textes alternatifs.
5. `04_RECETTE.md` : vérifications de fin.

Les anciennes propositions avec vert, fond crème marqué ou halos abricot sont abandonnées. Seule la maquette de ce pack sert de référence pour la suite de page. Les textes exacts du JSON priment sur les petites erreurs de lettrage de l'image générée.

## Pour lancer dans Codex
Décompresser ce dossier à la racine du dépôt du site existant, par exemple dans `docs/refonte-studio/`. Ne pas remplacer le dépôt par ce pack. Les éléments du dossier `public/studio/` sont à copier dans le `public/` du projet, en adaptant les chemins si nécessaire.

Copier ensuite le contenu de `PROMPT_A_COLLER_DANS_CODEX.txt` dans Codex. Fournir également la maquette en pièce jointe si l'interface utilisée ne lui permet pas d'ouvrir les fichiers image du dépôt.

Les vidéos et le logo existants ne sont pas dupliqués dans le pack. Codex doit réutiliser les fichiers du projet ou les médias déjà fournis par Stéphane. Il n'est pas nécessaire de produire de nouvelles vidéos pour le prototype.

## Contenu
- Une maquette desktop de référence pour la suite de page.
- Cinq nouvelles images illustratives : Artiste, Association, Indépendant, méthode et application taxi.
- Versions WebP optimisées avec variantes de largeur pour le responsive.
- Onze icônes vectorielles SVG homogènes, sans dépendance.
- Des variables CSS, un exemple de styles pour les cartes et une configuration éditoriale.
- Les consignes pour le mobile, les animations, les liens, le contact et la recette.

Le nom commercial du studio reste à choisir. Conserver `DEV-STEPH` dans le prototype, avec le logo DS existant. La phrase proposée pour le hero, `Vos idées prennent forme.`, est fournie comme valeur de travail modifiable, sans être présentée comme une validation définitive du slogan.
