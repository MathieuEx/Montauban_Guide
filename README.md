# Montauban, un samedi

Guide pour les invités du mariage : que voir, où déjeuner et où boire un verre à Montauban un samedi, entre 12h et 15h30.

Site statique, sans installation : ouvrir `index.html` dans un navigateur.

## Modifier le contenu

| Fichier | Contenu |
| --- | --- |
| `data/lieux.js` | Lieux à voir |
| `data/restaurants.js` | Restaurants, prix, horaires |
| `data/bars.js` | Bars |
| `data/notes.js` | Notes et petits mots des mariés |

**Noter les restaurants et les bars** : en bas du site, cliquer sur « Noter les adresses », remplir, puis « Copier nos notes » et coller le résultat dans `data/notes.js`. Tant que ce fichier n'est pas modifié, les notes ne sont visibles que sur l'appareil utilisé.

## Mettre en ligne avec GitHub Pages

Dans le dépôt GitHub : Settings > Pages > Deploy from a branch, puis choisir la branche et le dossier `/ (root)`.

## Sources

Horaires et prix relevés en ligne en janvier 2027 (offices de tourisme, sites des établissements, annuaires), à confirmer avant le jour J. Fond de carte : Overture Maps, © contributeurs OpenStreetMap (ODbL). Carte : Leaflet (licence dans `vendor/leaflet/LICENSE`).
