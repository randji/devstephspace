# Recette du prototype

Cette liste est une consigne de validation pour Codex dans le dépôt du site. Elle ne prétend pas que le site a déjà été modifié ou testé.

## Fidélité
- [ ] Logo DS inchangé ; hero et trois panneaux vidéo conservés.
- [ ] Nouveau nom non inventé ; slogan centralisé et modifiable.
- [ ] Trois cartes de publics et seulement trois : Artiste, Association, Indépendant.
- [ ] Aucun bouton « En savoir plus » ni panneau social sur les publics.
- [ ] Trois cartes de services distinctes, avec les textes exacts du JSON.
- [ ] Fond blanc cassé du site original ; dégradé gris très léger vers blanc sur les services et le contact.
- [ ] Aucun vert de thème, halo abricot, flou coloré ou grand aplat coloré dans ces blocs.
- [ ] Deux aperçus de projets utiles, puis méthode et contact.
- [ ] Aucune erreur de lettrage de la maquette copiée dans le HTML.

## Affichage
Vérifier au minimum 320, 390, 768, 1280 et 1440 px de largeur. Comparer les sections basses à la maquette desktop et vérifier le hero séparément.

- [ ] Pas de scroll horizontal ni débordement créé par les animations.
- [ ] Les paragraphes restent lisibles ; les boutons ne sont pas tronqués.
- [ ] Photos et vidéos sans distorsion, recadrages corrects.
- [ ] Toutes les cartes et leurs textes accessibles par défilement naturel sur mobile.
- [ ] Pas de carrousel obligatoire ou de contenu uniquement révélé au survol.
- [ ] Cibles tactiles ≥ 44 px, focus clavier visible, zoom de texte utilisable.
- [ ] Contraste suffisant sur les photos, les gris et les boutons.

## Fonctions
- [ ] Liens de services vers le contact ; préremplissage du besoin s'il existe.
- [ ] Pas de flèche décorée comme bouton sans action réelle.
- [ ] URL du portfolio vérifiée avant publication ; Taxi sans URL inventée.
- [ ] Statuts Prototype et mentions de visuels illustratifs honnêtes.
- [ ] CTA de contact utile, sans boucle vers sa propre ancre.
- [ ] Formulaire : validation, erreurs et attente cohérentes ; aucun faux succès.
- [ ] Envoi testé si un transport est déjà configuré ; sinon repli par adresse réelle et blocage clairement signalé avant publication.
- [ ] Aucun faux réseau social, lien vide ou bouton sans effet.

## Technique
- [ ] Images dimensionnées, chargement différé sous la ligne de flottaison.
- [ ] Posters pour les vidéos ; aucune lecture avec son.
- [ ] Contrôle de pause et lecture ; mode de mouvement réduit respecté.
- [ ] La page reste lisible si les animations ne s'exécutent pas.
- [ ] Aucune image cassée ni ressource à chemin local Windows ou à URL temporaire.
- [ ] Métadonnées corrigées (`Create Next App` supprimé), langue française, H1 unique.
- [ ] Footer et coordonnées vérifiés, année courante.
- [ ] Build de production et contrôles déjà présents dans le dépôt exécutés.
- [ ] Aucune erreur de console nouvelle sur le parcours principal.

## Rapport final de Codex
Indiquer ce qui a changé, les vidéos et images réellement utilisées, les vérifications faites, puis les données et connexions restant à confirmer. Joindre des captures desktop/mobile si disponibles. Ne pas annoncer une validation mobile ou un envoi réel s'ils n'ont pas été vérifiés.
