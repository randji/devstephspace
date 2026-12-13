# Configuration et retour arrière

## Réglages actuels

| Variable | Rôle et valeur par défaut |
| --- | --- |
| `NEXT_PUBLIC_STUDIO_ORIGIN` | Origine du studio au build et sur le serveur. Par défaut https://devstephspace.vercel.app. L’ancien nom `NEXT_PUBLIC_SITE_URL` reste un recours si la nouvelle variable est vide. |
| `NEXT_PUBLIC_DEMO_ORIGIN` | Origine des liens vers la démonstration. Par défaut https://portfolioartist-eosin.vercel.app. |
| `STUDIO_ORIGIN` | Dans PortfolioArtiste seulement. Retour fixe vers `/portfolio-artiste#tarifs` sur l’origine du studio. Le drapeau artiste `demoMode` doit être faux pour un site client. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Boîte publique confirmée, indépendante des origines. Vide par défaut. L’adresse historique contact@devsteph.fr reste une référence non vérifiée. |
| `CONTACT_MODE` | `disabled` par défaut, `test` uniquement en développement local, `live` réservé à une production configurée. |
| `CONTACT_TEST_SCENARIO` | `success`, `refused`, `delay` ou `unavailable`. Le délai simulé renvoie un statut incertain. |
| `CONTACT_FROM`, `CONTACT_TO`, `CONTACT_PROVIDER_KEY` | Expéditeur vérifié, destinataire fixe et secret Resend. Obligatoires uniquement en mode réel. Jamais de préfixe public. |
| `VERCEL_ENV` | La valeur `preview` applique noindex, nofollow et interdit l’exploration. |
| `NEXT_BUILD_DIR` | Dossier de compilation isolé pour la recette. Hors tests, conserver la valeur par défaut de Next. |

Une origine ne contient ni identifiants, ni chemin, ni paramètres, ni fragment. HTTPS sans port non standard en production. En développement, HTTP avec port est accepté sur la boucle locale. Redémarrer le développement après tout changement de variable. Reconstruire les deux projets concernés pour changer les URL, le mode ou la boîte publique. Vérifier la cohérence entre la page générée et la route serveur.

## Contact et protections

Sans boîte confirmée, afficher le texte à copier. Avec une boîte confirmée et le service désactivé, le visiteur termine lui-même son envoi dans sa messagerie. Aucun message n’est sauvegardé par le site dans le stockage du navigateur. Les paramètres de lien contiennent uniquement des sélections. Le message préparé est visible en clair dans la page.

Pour la recette locale, régler `CONTACT_MODE=test` et `NEXT_PUBLIC_STUDIO_ORIGIN=http://127.0.0.1:3113` puis lancer le serveur sur cette adresse. Le transport de test reste local et refuse la production. Les réponses d’acceptation simulées sont identifiées. Ne jamais utiliser un destinataire réel dans les tests automatisés.

La route vérifie le POST JSON, l’origine, le plafond de 16 Kio, les champs et le piège antispam. Le tarif est recalculé depuis le choix. Limite de cinq demandes par adresse réseau sur quinze minutes, par processus. La mémoire conserve les empreintes des données et des adresses réseau, ainsi que l’état et le résultat technique. Les durées de validité sont de 24 h pour une demande et de quinze minutes pour le débit avec nettoyage aux requêtes suivantes. Redémarrage et multiplication des instances limitent cette protection. Avant campagne, vérifier l’adresse fournie par le proxy et appliquer une limite partagée au niveau de l’hébergement si plusieurs instances servent le trafic.

L’adaptateur utilise [l’API d’envoi Resend](https://resend.com/docs/api-reference/emails/send-email) et place l’adresse du visiteur dans le champ de réponse. Le fournisseur documente une [fenêtre d’idempotence de 24 h](https://resend.com/docs/dashboard/emails/idempotency-keys) pour une clé identique. Un nouvel onglet ou rechargement peut générer une autre clé. Après une réponse incertaine, copier la demande et rapprocher la référence côté fournisseur avant toute nouvelle tentative. Un identifiant accepté par le prestataire ne garantit pas la livraison.

### Activation future sous autorisation

1. Confirmer le responsable, le statut, l’immatriculation, l’adresse professionnelle, le contact public, les destinataires, la conservation et l’exercice des droits. Vérifier les mentions et crédits avec le propriétaire.
2. Valider le contrôle de la boîte de réception et l’expéditeur. Renseigner les trois variables privées dans l’environnement serveur. Fixer la boîte publique séparément si elle doit être affichée.
3. Seulement après accord, tester dans un environnement contrôlé avec un destinataire de test maîtrisé et un message synthétique unique. Vérifier l’acceptation, la réception effective, les indésirables, la réponse au visiteur, le prix exact et l’absence de doublon. Le mode de prévisualisation bloque le transport réel.
4. Si nécessaire, revenir à `disabled`, retirer toute boîte publique non validée et reconstruire. Garder la copie du texte disponible. Aucune opération de cette liste n’a été effectuée pendant le chantier.

## Domaine éventuel

Le domaine dsstudioweb.fr n’est pas acquis. Après acquisition seulement, sauvegarder les réglages et versions en service. Conserver les entrées de messagerie. Sur l’hébergeur, déclarer le domaine nu et www, reprendre les cibles DNS indiquées pour ce projet, puis contrôler la validation et HTTPS sur les deux hôtes. Choisir l’adresse principale avec le propriétaire.

Modifier l’origine publique du studio et l’origine de retour de la démo, puis reconstruire chaque projet. Garder l’adresse de la démo inchangée. Vérifier pages, liens profonds, formules, contact, partage, sitemap et retour de la démo. Ensuite seulement, définir les redirections permanentes des alias au même endroit en conservant chemin et requête. Exclure les prévisualisations, le POST de contact et la démo. Contrôler les boucles. Traiter la messagerie indépendamment. Mettre à jour campagnes et profils une fois le fonctionnement confirmé.

Pour annuler, désactiver d’abord ces redirections. Restaurer sur les deux projets l’origine https://devstephspace.vercel.app et les versions connues comme fonctionnelles. Reconstruire et contrôler l’aller-retour, les liens profonds et l’indexation. Préserver la messagerie en service. Les essais locaux avec studio.example ne configurent aucun domaine.
