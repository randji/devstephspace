# DEV-STEPH

Prototype du studio de Stéphane Soilihi, sur la stack existante Next.js 15 / React 19 / TypeScript / Tailwind 4. Refonte complète du 8 décembre 2026 à partir de `PACK_CODEX_REFONTE_DS`, en conservant les médias et la palette BVO déjà intégrés. Publication via l’intégration GitHub → Vercel sur `main`, à la demande du propriétaire après validation.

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

## Portfolio artiste

La page de vente est disponible sur `/portfolio-artiste`, avec un lien depuis le projet Portfolio de l’accueil. Les textes et les deux offres viennent de `app/config/portfolio-content.json`. Les sept WebP séparés du pack sont dans `public/studio/portfolio-artiste/` ; la maquette n’est pas utilisée comme image de page.

Les variables `--pf-btn-*` au début de `app/portfolio-artiste/portfolio.css` centralisent la teinte, les opacités, l’angle, le texte et les contours des boutons. Le dégradé finit à alpha zéro, y compris au survol. La finition reste facilement ajustable.

Le contact réutilise le formulaire existant et son adresse configurée. `?offre=presentation` et `?offre=portfolio` conservent la formule au rechargement, au retour navigateur et dans l’e-mail préparé. Aucun serveur d’envoi ni stockage de coordonnées n’a été ajouté. La canonical et l’image sociale absolue sont activées uniquement si `NEXT_PUBLIC_SITE_URL` contient le domaine réel confirmé, sous forme d’URL absolue ; aucun domaine de production n’est présumé.

Après build et démarrage local, `node scripts/portfolio-artiste-qa.mjs` utilise Chrome et l’installation de `playwright-core` déjà présente dans `.tools/browser-qa/`. La comparaison des originaux utilise le pack fourni conservé à la racine. Résultats, captures et limites : [compte rendu Portfolio artiste](docs/portfolio-artiste/COMPTE_RENDU.md). Publication uniquement par le circuit GitHub → Vercel du projet, après autorisation du propriétaire.

Lato est chargée par `next/font/local` depuis les deux fichiers de `app/fonts/`. Aucun téléchargement Google Fonts n'est nécessaire au build.

## Contenu et contact

- `app/config/studio-content.json` : textes exacts du pack, nom provisoire et slogan de travail.
- `app/config/studio.ts` : configuration utilisée par la page, logo et portfolio vérifié.
- `app/config/site.ts` : adresse e-mail préexistante `contact@devsteph.fr` ; téléphone et réseaux de l’ancien site ne sont pas publiés dans cette version.
- `app/studio.css` : styles de la refonte ; fond blanc cassé à reliefs `#faf8f6` sous le hero.
- `public/studio/` : illustrations optimisées, icônes, capture réelle du portfolio, posters et vidéos dérivées. Les originaux restent dans `public/video/`.

Le formulaire prépare un lien `mailto:` dans la messagerie du visiteur. Il valide nom, e-mail et message, et ne prétend jamais envoyer un message lui-même. Aucun serveur d’envoi, clé SMTP ou API de messagerie n’est configuré dans le dépôt. La réception dans la boîte du studio reste à vérifier avec son propriétaire.

La page `/mentions-legales` contient les informations connues et indique les informations professionnelles encore manquantes avant publication. Ne pas considérer cette page de prototype comme des mentions définitives.

## Recette locale

Après `npm run build` puis `npm start`, lancer dans un autre terminal :

```sh
node scripts/studio-qa.mjs
```

Ouvrir `http://127.0.0.1:4100/__qa` et choisir « Vérifier la refonte ». `studio-qa.mjs` conserve l'entrée historique et appelle le banc unique `refonte-qa.mjs`. Il contrôle 320 × 568, 360 × 700, 390 × 740, 390 × 844, 768 × 1024 et 1280 × 800, puis le texte agrandi, les médias, le menu, les liens, le formulaire et les interactions du carrousel. Les délais de rotation sont réels (6 secondes) : laisser la recette s'exécuter environ 90 secondes sans modifier le viewport ni changer d'onglet. Les modes mouvement réduit, onglet masqué et refus d'autoplay sont aussi simulés dans des pages réservées à ce banc. Le rapport est écrit dans `docs/refonte-20261208/browser-results.json`.

Le banc n'envoie aucun e-mail et ne fait pas partie du site publié. Les contrôles tactiles, clavier et visuels complémentaires sont décrits dans `docs/refonte-20261208/COMPTE_RENDU.md`.

Le correctif BVO v3 du 4 décembre 2026 remplace les icônes pastel par les nouveaux WebP bleu/cyan, violet/lavande et orange/corail/ambre de `public/studio/services-bvo-v3/`, avec les contours et dégradés assortis. La forme des cartes et capsules, les ondes grises, les textes et le formulaire existant sont conservés. Le banc contrôle aussi les nouveaux `src`/`srcset`, les dégradés et l'absence de filtre ou d'opacité sur les icônes. Les observations visuelles et clavier complémentaires sont consignées dans `docs/cartes-services-bvo-v3/verification.json`. Aucun déploiement n'a été effectué pour ce correctif. Les anciens assets et rapports pastel restent archivés, sans être utilisés par les cartes actuelles.

Les dossiers `docs/refonte/`, `docs/cartes-services-pastel/` et `docs/cartes-services-bvo-v3/` conservent les rapports des versions précédentes. Le rapport courant est `docs/refonte-20261208/COMPTE_RENDU.md`.
