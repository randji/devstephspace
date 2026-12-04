# DEV-STEPH

Prototype du studio de Stéphane Soilihi, sur la stack existante Next.js 15 / React 19 / TypeScript / Tailwind 4. Refonte locale du 3 décembre 2026 à partir de `PACK_CODEX_STUDIO_DS` ; aucun déploiement effectué.

## Lancer le projet

```sh
npm install
npm run dev
```

La page est disponible sur `http://localhost:3000`. Validation de production :

```sh
npm run lint
npm run build
npm start
```

Le build utilise `next/font` pour télécharger Lato si elle n’est pas encore en cache. Un accès à Google Fonts est alors nécessaire ; la police est ensuite servie localement par Next.js. Les anciens chargements redondants de fontes ont été supprimés.

## Contenu et contact

- `app/config/studio-content.json` : textes exacts du pack, nom provisoire et slogan de travail.
- `app/config/studio.ts` : configuration utilisée par la page, logo et portfolio vérifié.
- `app/config/site.ts` : adresse e-mail préexistante `contact@devsteph.fr` ; téléphone et réseaux de l’ancien site ne sont pas publiés dans cette version.
- `app/studio.css` : styles de la refonte ; fond d’origine `#fafaf9` vers `#f5f5f4`.
- `public/studio/` : illustrations optimisées, icônes, capture réelle du portfolio, posters et vidéos dérivées. Les originaux restent dans `public/video/`.

Le formulaire prépare un lien `mailto:` dans la messagerie du visiteur. Il valide nom, e-mail et message, et ne prétend jamais envoyer un message lui-même. Aucun serveur d’envoi, clé SMTP ou API de messagerie n’est configuré dans le dépôt. La réception dans la boîte du studio reste à vérifier avec son propriétaire.

La page `/mentions-legales` contient les informations connues et indique les informations professionnelles encore manquantes avant publication. Ne pas considérer cette page de prototype comme des mentions définitives.

## Recette locale

Après `npm run build` puis `npm start`, lancer dans un autre terminal :

```sh
node scripts/studio-qa.mjs
```

Ouvrir `http://localhost:4100/__qa` et choisir « Vérifier toutes les largeurs ». Le banc local contrôle le rendu réel dans des iframes de 320, 390, 768, 1280 et 1440 pixels et écrit `docs/cartes-services-bvo-v3/browser-results.json`. Il vérifie aussi les médias, les ancres, le préremplissage, la validation du contact, la pause/reprise et le repli sans JavaScript. Chaque passage recharge la page pour repartir d'un état neuf. Il n’envoie aucun e-mail. Ce serveur ne fait pas partie du site publié.

Le correctif BVO v3 du 4 décembre 2026 remplace les icônes pastel par les nouveaux WebP bleu/cyan, violet/lavande et orange/corail/ambre de `public/studio/services-bvo-v3/`, avec les contours et dégradés assortis. La forme des cartes et capsules, les ondes grises, les textes et le formulaire existant sont conservés. Le banc contrôle aussi les nouveaux `src`/`srcset`, les dégradés et l'absence de filtre ou d'opacité sur les icônes. Les observations visuelles et clavier complémentaires sont consignées dans `docs/cartes-services-bvo-v3/verification.json`. Aucun déploiement n'a été effectué pour ce correctif. Les anciens assets et rapports pastel restent archivés, sans être utilisés par les cartes actuelles.

Voir `docs/refonte/COMPTE_RENDU.md` pour les contrôles manuels, les captures et les limites.
