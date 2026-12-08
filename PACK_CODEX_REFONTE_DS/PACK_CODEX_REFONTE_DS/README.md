# Refonte DS — pack complet et brief unique

## Utilisation

1. Décompresser ce dossier dans un emplacement accessible à Codex, à côté du projet ou dans un dossier de référence du projet.
2. Transmettre à Codex `PROMPT_A_COLLER_DANS_CODEX.txt`.
3. Codex lit `BRIEF_CODEX_REFONTE_DS.md`, regarde le hero et les croquis, puis réalise l'intégration dans le dépôt existant.

## Contenu

| Chemin | Contenu |
|---|---|
| `BRIEF_CODEX_REFONTE_DS.md` | Brief unique couvrant la page entière |
| `PROMPT_A_COLLER_DANS_CODEX.txt` | Message de lancement prêt à coller |
| `reference/HERO_DS_REFERENCE_VALIDEE.png` | Hero mobile corrigé |
| `reference/croquis/` | Deux dessins originaux de l'utilisateur |
| `reference/ETAT_PUBLIC_OBSERVE.md` | Textes et liens relevés sur le site actuel |
| `public/hero-ds/` | Logo original, vidéos, posters, polices et icônes du hero |
| `public/studio/backgrounds/` | Fonds à reliefs desktop/mobile, PNG et WebP |
| `public/studio/services-bvo-v3/` | Icônes de services et décor actuels |
| `public/studio/images/` | Images actuelles des projets Portfolio et Taxi |
| `bases-integration/` | Bases du hero et du fond à adapter à la refonte |
| `reference/MEDIAS_SITE_ACTUEL.json` | Sources publiques des médias de services et projets |
| `reference/SOURCES_HERO.json` | Sources publiques du logo, des vidéos, des posters et polices |
| `CONTROLES_DU_PACK.md` | Contrôles effectués sur le pack et limites |
| `MANIFEST_SHA256.json` | Empreintes des fichiers pour vérifier l'archive |

Les anciens briefs séparés ne sont pas inclus afin d'éviter des consignes divergentes. Le brief consolidé contient toutes les décisions à appliquer. Les bases de code sont des aides, pas un site complet ni une intégration déclarée testée.

L'intégration doit réutiliser les fichiers du vrai dépôt lorsqu'ils existent déjà. `public/` n'est pas à copier aveuglément. Les PNG de fond sont des masters ; utiliser les WebP pour le site.

Le site n'a pas été modifié dans cette conversation. Ce pack est le dossier de référence à transmettre à Codex pour réaliser le travail dans le projet.
