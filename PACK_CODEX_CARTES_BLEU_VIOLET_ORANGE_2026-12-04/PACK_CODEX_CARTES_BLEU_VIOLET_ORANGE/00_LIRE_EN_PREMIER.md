# Correctif — retour au bleu, violet et orange

Version : 4 décembre 2026, BVO v3.
Site : https://devstephspace.vercel.app/

**Décision la plus récente : abandonner la palette caramel / rouge poudré / taupe rosé et revenir à la référence bleu / violet / orange jointe par Stéphane.** Ce pack fait autorité pour les couleurs et les icônes des trois cartes de services. Il remplace le précédent pack pastel pour ce périmètre.

Les cartes sont déjà intégrées dans le site. Il faut remplacer leurs icônes, les couleurs des boutons et les références d'assets ; conserver les ondulations, la forme des boutons, les textes, les dimensions actuelles et le fonctionnement du contact lorsqu'ils correspondent déjà à la référence.

## Démarrage

1. Décompresser ce dossier dans le dépôt existant, par exemple `docs/cartes-bvo/`.
2. Ouvrir ce dépôt dans Codex.
3. Coller le contenu de `PROMPT_A_COLLER_DANS_CODEX.txt`.

Commencer par `01_BRIEF_RETOUR_BLEU_VIOLET_ORANGE.md`, puis ouvrir `maquette/REFERENCE_BLEU_VIOLET_ORANGE.png`.

## Contenu prêt à intégrer

- La référence exacte fournie par le commanditaire.
- Trois icônes séparées sur fond transparent : navigateur bleu/cyan, application violette et modules orange/corail/ambre.
- Les PNG de génération et les WebP optimisés, avec variantes à 320 et 640 px.
- Les ondulations grises et le triangle blanc du bouton en SVG.
- Le JSON des textes, couleurs, assets et besoins de contact.
- Le tableau de migration depuis la version pastel.
- Un exemple autonome HTML/CSS/JavaScript : ouvrir `exemple/index.html` dans un navigateur, sans installation.
- Les prompts de génération et une liste de vérifications.

**Ne pas réimporter en priorité les anciens briefs pastel ou monochromes.** Ne pas colorer tout le fond des cartes : la référence est blanche, avec des ondes grises. La couleur se trouve sur les icônes et les boutons.

Le hero, le logo DS, les vidéos, les cartes de publics Artiste / Association / Indépendant et les autres sections restent hors du correctif. Ce pack est complet pour cette évolution ; l'ancien pack n'est pas nécessaire pour utiliser ses ressources.
