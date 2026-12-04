# Correctif Codex — cartes de services pastel

Référence validée le 4 décembre 2026 pour https://devstephspace.vercel.app/.

Ce pack remplace uniquement le design des trois cartes de services : **Votre site internet**, **Votre application** et **Les solutions du studio**. Il s'applique au code actuel du site, après la première refonte. Il ne faut pas recommencer le projet.

## Comment l'utiliser

1. Décompresser ce dossier dans le dépôt existant, par exemple `docs/cartes-services-pastel/`.
2. Ouvrir ce dépôt dans Codex.
3. Copier le texte de `PROMPT_A_COLLER_DANS_CODEX.txt`.

Codex doit lire `01_BRIEF_CORRECTIF_CARTES_SERVICES.md`, ouvrir `maquette/REFERENCE_VALIDEE.png`, puis utiliser les ressources de `public/studio/services-pastel/`.

## Ce que contient le pack

- La dernière maquette validée : pastels chauds avec transparence renforcée.
- Trois icônes séparées sur fond transparent, en PNG source et en WebP optimisé.
- Une variante WebP à 320 px et une à 640 px pour chaque icône.
- Les ondulations grises en SVG et le triangle du bouton en SVG.
- Les textes exacts et les couleurs des boutons dans un JSON.
- Un exemple autonome HTML/CSS/JavaScript : ouvrir `exemple/index.html` dans un navigateur. Il utilise les vrais assets livrés et fonctionne sans installation. C'est un guide d'intégration, pas une copie du dépôt du site.
- Un guide des assets, les prompts de génération et une liste de vérifications.

## Priorité sur les anciens choix

Pour ces trois cartes seulement, cette nouvelle référence remplace les anciennes icônes filaires noires, les icônes bleu/violet/orange saturées et la proposition entièrement grise. Les couleurs validées sont **caramel doux**, **rouge poudré** et **taupe rosé**, sur du verre fumé légèrement translucide. Les ondulations et le fond restent neutres.

Conserver le hero, le logo, les trois cartes de publics Artiste / Association / Indépendant, les autres sections et le formulaire existant. Ne pas mettre les boutons de ces services sur les cartes de publics.

La maquette montre un rendu de référence. Les icônes séparées ont été recréées dans le même style pour l'intégration ; elles ne sont pas des découpes de la page entière. Les textes et les boutons se construisent en HTML/CSS, et les ondulations en SVG.
