# Références des interfaces StrongMinds

Le dossier `reference/strongminds-interfaces/` contient douze exports de structure. Ouvrir `index.html` pour consulter les pages.

Les exports conservent les éléments HTML, les classes, les règles CSS intégrées et les feuilles de style téléchargées. Les textes sont remplacés par des textes de repérage en français. Les scripts, formulaires actifs, outils de suivi et intégrations externes ne sont pas conservés. Un petit script local permet de consulter le menu. Les images, certaines polices et les ressources référencées par CSS nécessitent une connexion au site source. Les composants dépendant du JavaScript original, notamment certains carrousels, sont présentés sous une forme simplifiée.

Le fichier `manifest.json` associe chaque source publique à sa page SOS SMB et conserve l’empreinte du HTML reçu. La page d’accueil de référence se trouve déjà dans `reference/StrongMinds_Accueil.html`.

Pour régénérer les exports, utiliser Python 3 avec `lxml` et `curl`, puis exécuter `python scripts/extraire-strongminds.py`. L’option `--sources CHEMIN` permet d’utiliser des fichiers HTML déjà téléchargés. Les fichiers de consultation `index.html`, `reference.css` et `reference.js` sont maintenus séparément.

Les références servent à comparer les dispositions et les comportements visuels. Les textes, images, statistiques et scripts du site public StrongMinds ne doivent pas être publiés avec SOS SMB sans autorisation. Les contenus du site SOS SMB restent fondés sur ses documents. Aucun fichier de l’application publique n’est modifié par l’export.
