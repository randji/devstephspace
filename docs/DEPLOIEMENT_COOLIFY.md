# DS Studio Web sur Coolify

Préparation du 30 décembre 2026 à partir de `8430daaa`. L’objectif est de partager un VPS avec Loiziir en conservant deux applications indépendantes. DS Studio ne nécessite aucune base de données. Le budget de 20 € par mois concerne les deux sites réunis.

## Première mise en ligne de test

1. Dans Coolify, créer une application depuis `randji/devstephspace`, branche `infra/ds-studio-coolify`, racine du dépôt. Choisir le [mode Dockerfile](https://coolify.io/docs/applications/builds/dockerfile), chemin `/Dockerfile`, port interne `3000`. Laisser la commande de démarrage de l’image. Aucune publication directe du port sur le VPS n’est nécessaire.
2. Choisir un sous-domaine de test disponible en HTTPS, séparé du site public et de Loiziir. Restreindre son accès si la préversion doit rester privée. Le blocage de l’indexation ne contrôle pas les accès.
3. Conserver les valeurs par défaut du Dockerfile pour le premier essai. Ne fournir aucun secret de messagerie. Déployer une seule instance et vérifier la réponse de `/robots.txt`, utilisée par le contrôle de santé du conteneur.
4. Vérifier les quatre pages sur téléphone et ordinateur, les vidéos, les menus, les deux préparations de message et le lien vers la démonstration du portfolio. Contrôler que les en-têtes de préproduction contiennent `X-Robots-Tag: noindex, nofollow`. Tester le rechargement d’une page intérieure.
5. Conserver le déploiement Vercel et la zone DNS actuels jusqu’à validation de l’ensemble. Décaler les compilations des deux applications pour limiter les pointes de mémoire.

## Réglages publics de compilation

Les pages sont générées avec [Next.js en mode autonome](https://nextjs.org/docs/15/app/api-reference/config/next-config-js/output). Les six réglages suivants sont publics. Pour les changer dans Coolify, les rendre disponibles à la compilation et reconstruire l’image. Si une valeur est aussi fournie à l’exécution, elle doit être identique.

| Variable | Valeur initiale | Rôle |
| --- | --- | --- |
| `DS_DEPLOYMENT` | `preview` | Bloque l’indexation et l’envoi réel. Utiliser `production` seulement pour la version publique. |
| `DS_HOSTING_LABEL` | Vide | Texte des coordonnées de l’hébergeur à relever sur le contrat réel. Obligatoire en production. |
| `NEXT_PUBLIC_STUDIO_ORIGIN` | `https://dsstudioweb.fr` | Domaine canonique retenu pour le plan du site et les liens. Vérifier le choix du domaine avant la bascule. |
| `NEXT_PUBLIC_DEMO_ORIGIN` | `https://portfolioartist-eosin.vercel.app` | Démonstration du portfolio, hébergée séparément. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Vide | Renseigner une adresse publique vérifiée pour proposer aussi un brouillon dans la messagerie du visiteur. |
| `CONTACT_MODE` | `disabled` | Préparation et copie locales. L’API renvoie volontairement 503 en cas de POST direct. |

Le fichier généré `studio-build.json` contient uniquement ces six valeurs. Les déploiements Vercel conservent leur configuration habituelle en l’absence de `DS_DEPLOYMENT`.

## Contact et passage en production

- Vérifier les informations de l’éditeur, les mentions relatives à l’hébergement, les données personnelles et les crédits encore signalés dans la page des mentions légales. Renseigner les informations réelles avant ouverture commerciale.
- Le passage à `production` peut se faire en gardant `CONTACT_MODE=disabled`. Suivre les étapes ci-dessous pour activer Brevo.
- L’origine autorisée du formulaire doit correspondre au domaine HTTPS exact. Rediriger les alias vers cette adresse. Vérifier que le proxy maîtrise la valeur de `X-Forwarded-For` utilisée par la limitation de fréquence. La protection contre les doublons et les compteurs restent en mémoire par instance et repartent à zéro au redémarrage.
- Vérifier le HTTPS, le plan du site, l’absence du blocage d’indexation et le retour depuis la démonstration du portfolio. Tester les deux applications ensemble avant de décider d’une augmentation de capacité.
- Avant la bascule, relever les valeurs et durées de cache des entrées DNS web. Ne modifier que les enregistrements web nécessaires. Conserver les entrées de messagerie. En cas d’incident, redéployer l’image précédente ou rétablir les anciennes entrées web vers Vercel.

## Envoi avec Brevo

Conserver le mode désactivé en préproduction. Pour le lancement, vérifier le domaine authentifié dans Brevo, la boîte Infomaniak et les mentions légales. L’adresse prévue pour l’envoi et la réception est `contact@dsstudioweb.fr`.

1. Reconstruire avec `DS_DEPLOYMENT=production`, `DS_HOSTING_LABEL` renseigné, `NEXT_PUBLIC_STUDIO_ORIGIN=https://dsstudioweb.fr`, `NEXT_PUBLIC_CONTACT_EMAIL=contact@dsstudioweb.fr` et `CONTACT_MODE=live`.
2. Dans Coolify, ajouter les trois variables ci-dessous **uniquement à l’exécution**, avant le démarrage. Garder la clé secrète hors de Git, des arguments Docker et de toute variable `NEXT_PUBLIC_*`. Le serveur refuse le démarrage en mode live si les identifiants manquent.

| Variable du serveur | Valeur |
| --- | --- |
| `CONTACT_FROM` | `contact@dsstudioweb.fr` |
| `CONTACT_TO` | `contact@dsstudioweb.fr` |
| `BREVO_API_KEY` | Clé API Brevo réservée au site, à saisir directement dans Coolify |

Les formulaires de l’accueil et du portfolio appellent le serveur du studio. Il envoie la demande au studio, avec l’adresse du visiteur pour lui répondre. Une fois la demande acceptée par Brevo, il envoie au visiteur un accusé signé Stéphane avec le besoin ou la formule choisie. La réponse du visiteur revient au studio. Prévoir jusqu’à deux courriels par demande. Le serveur tente au plus un accusé par adresse toutes les 15 minutes par instance, sauf pour les adresses du studio qui en sont exclues. Une erreur sur ce second envoi ne déclenche aucun renvoi de la demande.

Pour la recette réelle, soumettre une demande par formulaire avec deux boîtes de test contrôlées et distinctes. Vérifier la notification dans Infomaniak, la confirmation côté visiteur, les indésirables et les deux adresses proposées par « Répondre ». Le succès du formulaire indique que Brevo a accepté la notification. La réception dans la boîte principale doit être contrôlée séparément.

## Recette reproductible

Depuis la racine du dépôt sur une machine Docker avec Node 24, utiliser un port local libre.

```sh
npm ci
npm run typecheck
npm run lint
npm test
docker build -t ds-studio:preview .
docker run --rm -d --name ds-studio-preview -p 127.0.0.1:3000:3000 ds-studio:preview
```

Dès que le serveur répond, exécuter les contrôles. Le dernier test ne contacte que le serveur local et ne remplit aucun formulaire.

```sh
node scripts/check-standalone.mjs --load
docker stop ds-studio-preview
```

## Mesures locales et périmètre

Les cinq anciennes vidéos de `public/video` et cinq anciennes photos restent dans Git. Les quatre pages actuelles utilisent leurs autres médias. Le dossier public livré passe de **86,53 Mo à 8,17 Mo**. La sélection du contexte Docker représente environ 8,75 Mo de fichiers avant installation. Git peut encore télécharger le dépôt entier lors du clonage. Cette réduction concerne les fichiers distribués par le serveur, sans gain de téléchargement équivalent pour les visiteurs. Les médias publics du studio sont réutilisables pendant une heure. Les trois vidéos d’accueil totalisent 3,30 Mo.

Le serveur autonome a répondu à 400 requêtes HTTP locales après préchauffage, réparties entre les quatre pages. Chaque ligne représente 100 lectures HTML. Le p95 est le délai dans lequel 95 % ont abouti.

| Requêtes simultanées | Médiane | p95 |
| ---: | ---: | ---: |
| 1 | 5 ms | 7 ms |
| 10 | 25 ms | 35 ms |
| 50 | 109 ms | 147 ms |
| 100 | 196 ms | 211 ms |

Ces temps excluent le chargement des médias, le navigateur, le réseau externe, le proxy et Loiziir. Ils ne prédisent pas le nombre de visiteurs du VPS.

TypeScript, ESLint et 19 tests unitaires ont réussi. Les versions autonomes de préproduction et de production ont été compilées et démarrées localement. Les contrôles ont vérifié le référencement, les cinq vidéos par requêtes partielles, le refus d’une origine tierce et la validation du formulaire avec des valeurs fictives. Les quatre pages ont été ouvertes sous Chromium à 390 et 1 440 px. La préproduction permet de préparer les messages localement. Une simulation de Brevo a vérifié les deux formulaires sur mobile et ordinateur, soit quatre notifications et quatre accusés. Aucun e-mail réel n’a été envoyé.

Docker n’était pas disponible sur la machine de recette. Les fichiers d’exécution ont été assemblés selon le Dockerfile, avec une vérification séparée des règles d’exclusion. Restent à valider la construction effective de l’image, Coolify, le domaine HTTPS, les performances avec Loiziir et l’envoi réel de courriels.
