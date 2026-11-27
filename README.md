# Invitation Vaillants Héros — 2026

Déposer index.html, config.js et le dossier photos/ à la racine du dépôt GitHub. Dans Settings > Pages, choisir Deploy from a branch, main, / (root). L'heure est à confirmer dans config.js. Le site ne nécessite pas de bibliothèque externe ni de compilation.

## Ajouter des photos
Déposer les images autorisées dans photos/, puis ajouter une entrée dans souvenirs de config.js. Ex. :
```js
{ image: 'photos/barbecue.jpg', titre: 'Le barbecue', texte: 'Un moment de fraternité.' },
```
La galerie reste masquée si aucune photo n'est renseignée. Les images manquantes sont également masquées. Attention : un dépôt public rend les images publiques.

## Confirmation de présence
Le formulaire est un aperçu non soumis tant que rsvpUrl est vide. Utiliser le fichier Apps Script fourni séparément (ne pas publier le classeur ni le script dans le dépôt). Créer un projet dans le compte des Vaillants Héros, coller le fichier, exécuter initialiserSuivi, puis Déployer > Nouveau déploiement > Application Web, exécuter en tant que propriétaire, accès à tous si le compte le permet. Copier l'URL /exec dans rsvpUrl dans config.js. Tester en navigation privée, vérifier une réponse de test dans le classeur et supprimer cette réponse avant diffusion. Vérifier que seuls les responsables autorisés accèdent au classeur. Les réponses répétées doivent être contrôlées manuellement. Date limite côté serveur : 18 décembre 2026 à 23 h 59, Québec.
