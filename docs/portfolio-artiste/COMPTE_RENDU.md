# Portfolio artiste — 10 décembre 2026

Page de vente complète sur **`/portfolio-artiste`**, réalisée et vérifiée initialement sur la branche **`feat/portfolio-artiste`** sans publication. Le propriétaire a ensuite demandé son intégration à **`main`** et son envoi sur GitHub, via le circuit GitHub → Vercel du dépôt. Le pack original et son archive accompagnent les sources et les captures de recette ; les pièces jointes locales de l’outil restent préservées.

## Intégration

Le README et les composants existants ont servi de conventions ; aucun `AGENTS.md` n’a été trouvé dans le dépôt. Le brief, le contenu JSON, le guide des assets, les styles indicatifs et la maquette du pack ont été lus. La maquette a été examinée comme référence de composition. La page est du HTML/React avec de vrais titres, textes, prix et listes sélectionnables.

Le logo réel `/logoDSteph.png`, Lato locale et le pied de page existant sont conservés. Le nom du studio dans le footer reste celui de la configuration existante. La navigation reprend le fonctionnement modal natif du hero, adapté à une page claire et sans vidéo. Aucun changement du hero ou du carrousel de l’accueil.

Les offres sont Présentation à **300 €** et Portfolio **à partir de 790 €**, paiement unique. Les listes et les trois mentions sont intégralement présentes, dont domaine et hébergement en supplément, contenus fournis par le client et gestion autonome en option sur devis. Aucune administration, prestation illimitée ou mention fiscale ajoutée.

Les sept WebP sont identiques aux originaux du pack. Les six visuels isolés conservent leur alpha ; la photographie de démonstration est opaque. Next Image réserve les dimensions et adapte les tailles. Le seul grand visuel prioritaire est celui du hero. Aucun faux lecteur, vidéo ou iframe ajouté. Les visuels portent une légende illustrative et ne sont pas présentés comme une réalisation client.

Les capsules commencent par une teinte champagne à faible opacité et finissent entièrement transparentes, sans fond opaque, également au survol. Les variables de teinte, d’opacité principale/secondaire, d’angle, de contour, de survol et de texte sont regroupées en tête de `portfolio.css`. La finition reste ajustable. Le focus est visible et le mouvement réduit respecté.

## Fichiers

- `app/portfolio-artiste/page.tsx` et `portfolio.css` : page, SEO et styles limités à cette page.
- `app/config/portfolio-content.json` : contenu structuré du pack.
- `components/sections/portfolio-navigation.tsx` : navigation, menu modal, fermeture par Escape, retour/transfert du focus et ancres.
- `components/contact/portfolio-offer-link.tsx` : sélection de formule, URL partageable et transfert au contact sans effacer le brouillon.
- `components/forms/contact-form.tsx` : paramètres optionnels pour les offres et le bouton, synchronisation URL/historique, récapitulatif lisible de la formule, e-mail préparé avec formule et prix. Le comportement par défaut de l’accueil est conservé.
- `components/layout/footer.tsx` : destination de contact paramétrable, valeur par défaut conservée.
- `components/sections/studio-page.tsx` : lien vers les formules depuis le projet Portfolio existant.
- `public/studio/portfolio-artiste/` : les sept visuels WebP séparés.
- `scripts/portfolio-artiste-qa.mjs` : recette ciblée sur Chrome, avec l’outillage déjà installé hors des dépendances de production.
- `README.md` et ce dossier : utilisation, résultats et captures.

## Vérifications

Commandes exécutées avec succès sur le résultat final :

```text
npm.cmd run lint
npx.cmd tsc --noEmit
npm.cmd run build
npm.cmd run start -- --hostname 127.0.0.1 --port 3000
node scripts/portfolio-artiste-qa.mjs
git diff --check
```

La route est prérendue statiquement. La recette passe ses **48 contrôles**. Détails : [browser-results.json](browser-results.json).

- Chrome Windows : 320 × 568, 360 × 740, 390 × 844, 768 × 1024, 1024 × 800, 1280 × 900 et 1440 × 1000. Aucun débordement horizontal ni bouton coupé. Images entières ; cartes empilées sur petit écran et CTA alignés en bas sur ordinateur.
- Texte à 200 % sur 320, 390, 768 et 1440 px, avec retour à la ligne du contenu et des capsules. Le débordement initial du titre Présentation, du lien e-mail et du texte d’un bouton a été corrigé sans masquer le débordement globalement.
- Clavier : lien d’évitement, ouverture du menu, confinement du focus, Escape, restitution du focus, destination des ancres et focus visible sur le bouton d’e-mail. Le test attend la fermeture effective du menu et son transfert de focus.
- Contraste minimal mesuré du texte des capsules : **9,23:1** sur les fonds utilisés. Dégradé calculé et transparence de fin vérifiés au repos et au survol.
- Choix des deux offres, conservation du message en changeant d’offre, rechargement et retour navigateur, synchronisation du sélecteur et rejet d’une offre inconnue.
- Formulaire : refus du formulaire vide et de l’e-mail invalide ; acceptation des champs valides ; navigation `mailto:contact@devsteph.fr` réellement observée dans Chrome, avec formule, prix et message dans le brouillon. Le lien e-mail direct du formulaire conserve aussi la formule choisie. Aucun e-mail envoyé par la recette et aucun faux succès affiché.
- Aucune coordonnée dans localStorage/sessionStorage. Seule la formule figure dans l’URL. Contenu commercial et contact direct visibles sans JavaScript.
- Liens internes, ancres, décodage de toutes les images, alpha et identité des originaux. Aucun média local en 404, aucune erreur JavaScript ou console observée. Le contact de l’accueil a aussi été vérifié après modification du composant partagé.
- La démo `https://portfolioartist-eosin.vercel.app/` a été interrogée en lecture seule : HTTP 200, titre « Portfolio danse — démonstration ». Les trois liens de démonstration utilisent cette destination.

Captures réelles examinées visuellement à 390 et 1440 px : [mobile](page-390.png), [ordinateur](page-1440.png), [tarifs mobile](tarifs-390.png), [tarifs ordinateur](tarifs-1440.png), [texte à 200 % sur 320 px](texte-200-320.png). L’espacement, les visuels séparés, le logo, les deux offres et les capsules ont été comparés à la direction du pack.

## Limites

Validation locale dans Chrome Windows avec viewports émulés. Safari/iOS, Firefox, appareils physiques et lecteurs d’écran n’ont pas été testés. L’ouverture effective du logiciel de messagerie de chaque visiteur et la réception d’un e-mail ne sont pas garanties par un formulaire `mailto:` ; aucun backend d’envoi n’existe dans le projet.

Aucun domaine canonique confirmé n’est configuré dans le dépôt. La canonical et l’URL de l’image sociale sont donc conditionnelles à `NEXT_PUBLIC_SITE_URL`, à renseigner avec le domaine réel dans le circuit de publication. Les informations professionnelles encore manquantes dans les mentions légales existantes restent celles du prototype. Cette recette valide le build local ; l’état du déploiement Vercel reste distinct de la réussite du push GitHub.
