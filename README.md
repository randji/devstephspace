# DS Studio

Le studio utilise Next.js 15, React 19, TypeScript, Tailwind 4 et les polices Lato locales. L’accueil, l’offre artiste et les mentions sont rendus à la compilation. Le contact utilise une route Node distincte. Garder un hébergement compatible avec cette route.

- [Préparation du VPS, configuration Coolify et tests](docs/DEPLOIEMENT_COOLIFY.md)
- [Hero ordinateur et rythme Référence — recette du 15 décembre 2026](docs/ds-studio-v2-20261215/BILAN.md)
- [Galerie de contrôle et vidéos comparatives](docs/ds-studio-v2-20261215/GALERIE.html)
- [Bilan et limites de la recette précédente, du 13 décembre 2026](docs/ds-studio-20261213/BILAN.md)
- [Matrice et preuves](docs/ds-studio-20261213/CONTROLES.csv)
- [Configuration, migration et retour arrière](docs/ds-studio-20261213/CONFIGURATION.md)
- [Exemple sans identifiants](.env.example)

## Développement

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Le contact fonctionne par défaut en préparation et copie, sans envoi. Pour simuler le serveur, choisir explicitement le mode test et l’origine exacte de développement dans un fichier local ignoré. Les valeurs publiques et le mode de contact doivent être cohérents à la compilation et au démarrage.

L’essai V2 local utilise `npm run dev -- --hostname localhost --port 3110` : accueil sans ancre sur http://localhost:3110/, comparaisons sur `/?rythme=initial#projets` et `/?rythme=ajuste#projets`. Le paramètre de rythme est lu uniquement en développement ; « Ajusté » est la valeur par défaut. Les deux modes conservent la même géométrie. Les réglages sont dans `app/config/motion.ts`, séparés des durées du carrousel. Les scripts `ds-v2-qa.mjs`, `ds-v2-interactions.mjs` et `ds-v2-record.mjs` utilisent Chrome, Playwright et FFmpeg déjà présents sous `.tools/`. Aucun sélecteur d’essai n’est ajouté au site.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Points d’entrée

- `app/config/studio-content.json` et `app/config/portfolio-content.json` regroupent les textes et les illustrations. Le slogan reste modifiable.
- `lib/parcours.mjs` définit la marque, les origines de référence, les choix et les tarifs. `app/config/public.ts` lit les réglages publics. `app/config/motion.ts` sépare l’attente de la durée du mouvement.
- `components/store/Herobanner.tsx` réutilise les vidéos d’origine. `components/sections/studio-page.tsx` assemble la suite de l’accueil. Les captures de la démo et le taxi sont dans `public/studio/demo/` et `public/studio/taxi/`.
- `app/portfolio-artiste/page.tsx` conserve les liens de sélection et les ancres historiques. `components/forms/contact-form.tsx` est commun aux deux pages.
- `app/api/contact/route.ts` et `lib/contact/server.mjs` gèrent les contrôles et les transports serveur. Le dépôt distinct PortfolioArtiste porte le retour depuis la démo.

Les anciennes recettes et captures sous `docs/` restent des archives de leurs versions. Pour les attentes actuelles, utiliser les scripts `scripts/ds-*.mjs` décrits dans le bilan. Les packs de travail et les captures de recette restent hors de `public/`.
