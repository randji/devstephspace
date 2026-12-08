# Repères relevés sur le site public

Source : `https://devstephspace.vercel.app/`, consultée le 8 décembre 2026 pour préparer le brief. Cet état public peut différer du code local : vérifier le dépôt avant de modifier les fichiers.

## Ordre observé

Hero → Votre univers. Vos projets. → Le studio / services → Du concret, à découvrir. → Un projet, un interlocuteur. → Contact / formulaire → pied de page.

Le hero public observé affiche encore « DEV-STEPH » et utilise les trois vidéos originales. Le nouveau hero demandé est celui de la référence du pack.

## Titres de services actuels

- Votre site internet — Présentez votre activité et donnez envie de vous contacter.
- Votre application — Un outil sur mesure pour vos clients et votre quotidien.
- Les solutions du studio — Des outils déjà conçus, à adapter à vos besoins.

Palette et fichiers : bleu / `icon-site-bleu`, violet / `icon-application-violet`, orange / `icon-solutions-orange`, dans `/studio/services-bvo-v3/`.

## Projets publics actuels

| Projet | Description | Destination |
|---|---|---|
| Portfolio artiste | Un univers à partager. | `https://portfolioartist-eosin.vercel.app/` |
| Taxi entre nous | Simplifier la mise en relation. | `#contact-form` |

Le premier visuel est légendé « Prototype — capture réelle » ; le second « Prototype — visuel illustratif ». Deux projets sont actuellement visibles. Le troisième bloc Illustration / conception vient du croquis de l'utilisateur et doit être constitué sans inventer de réalisation client.

## Méthode

« Un projet, un interlocuteur. » : On échange / Je conçois / On lance.

## Navigation et formulaire

IDs présents : `audiences-title`, `studio`, `services-title`, `projets`, `projects-title`, `method-title`, `contact`, `contact-title`, `contact-form`.

Le nouvel ID `publics` doit être ajouté sur la première section après le hero si aucun équivalent n'existe dans le dépôt ; la flèche de bas de hero doit y mener.

Le formulaire actuel prépare un e-mail dans la messagerie vers `contact@devsteph.fr`. Champs : nom, e-mail, besoin facultatif, message. Les contenus précisent qu'aucun envoi automatique ni stockage n'a lieu sur le site. Préserver ce fonctionnement tant que le projet ne possède pas une version plus récente.

## Vidéos actuelles

- `/studio/video/danseur.mp4`
- `/studio/video/peintre.mp4`
- `/studio/video/artisan.mp4`

Elles sont incluses sous `public/hero-ds/videos/` comme copies de référence, avec les posters et le logo original ; les fichiers existants du dépôt doivent être réutilisés si équivalents.
