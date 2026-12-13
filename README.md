# DS Studio

Le studio utilise Next.js 15, React 19, TypeScript, Tailwind 4 et les polices Lato locales. L’accueil, l’offre artiste et les mentions sont rendus à la compilation. Le contact utilise une route Node distincte. Garder un hébergement compatible avec cette route.

- [Bilan et limites de la recette du 13 décembre 2026](docs/ds-studio-20261213/BILAN.md)
- [Matrice et preuves](docs/ds-studio-20261213/CONTROLES.csv)
- [Configuration, migration et retour arrière](docs/ds-studio-20261213/CONFIGURATION.md)
- [Exemple sans identifiants](.env.example)

## Développement

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Le contact fonctionne par défaut en préparation et copie, sans envoi. Pour simuler le serveur, choisir explicitement le mode test et l’origine exacte de développement dans un fichier local ignoré. Les valeurs publiques et le mode de contact doivent être cohérents à la compilation et au démarrage.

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
