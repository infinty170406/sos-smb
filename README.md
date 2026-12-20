# Migration de la capture StrongMinds

Le projet utilise React 18, Vite et Tailwind CSS 4. La référence reste conservée dans `reference/StrongMinds_Accueil.html`.

## Démarrage

```bash
npm ci
npm run dev
```

## Vérification

```bash
npm run verifier
npm run preview
```

## Organisation

- `src/entree.jsx` initialise React et charge la capture.
- `src/migration/Capture.jsx` rend les conteneurs et les sections avec React. Le contenu interne des sections conserve provisoirement son HTML de référence.
- `src/styles/tailwind-migration.css` fournit les utilités Tailwind préfixées `tw:`. Preflight est désactivé pour préserver les styles existants.
- `vite.config.mjs` charge les styles de l’en-tête et fournit la capture aux composants.
- `reference/StrongMinds_Accueil.html` conserve le fichier fourni sans modification.

Les scripts de la capture sont initialisés après le rendu React. Le script du carrousel est adapté au chargement asynchrone. La conversion des interactions jQuery et des styles internes vers des composants React et des utilités Tailwind peut se faire section par section.

Les textes français de l’accueil SOS SMB se trouvent dans `src/contenus/textes-fr.json`. Ils sont appliqués à la capture au chargement par `src/contenus/appliquerTextes.js`. Le titre et la description sont définis dans `src/contenus/metadonnees.js`.

Les anciennes sources SOS SMB restent présentes dans `src` et `tests`. Elles ne sont pas chargées par cette page.

## Limites

Le fichier contient encore des styles et scripts historiques ainsi que des liens externes. Cette étape conserve les liens et les médias de la référence, qui peuvent encore afficher ou ouvrir du contenu StrongMinds. Les remplacer demandera une étape dédiée. Certaines photos du carrousel et les vidéos peuvent dépendre de services externes. Le paramètre `?offline=1` limite les chargements externes du carrousel.

Les tests vérifient la conservation de la capture et la compilation. Une comparaison visuelle dans un navigateur reste nécessaire pour valider chaque interaction après migration. Vérifier les droits de réutilisation avant publication publique.

## Logo SOS SMB

La composition visuelle de référence est rétablie. Le logo SOS SMB actuel reste affiché dans les menus, le pied de page et l’icône du navigateur. Les textes français sont conservés.

Les médias de référence peuvent encore représenter StrongMinds. Ils sont à remplacer par des médias autorisés de SOS SMB avant publication.

## Couleurs de l’interface

Les bleus de la référence sont adaptés en vert par `src/contenus/couleursInterface.js`. Les sections principales utilisent `#287544`, les fonds foncés `#174B35` et les fonds clairs `#DCEBDC`. Les ornements SVG sont également adaptés. Le logo et les photographies restent inchangés.

## Illustrations SOS SMB

Les photos illustratives originales sont générées pour les thèmes de SOS SMB et stockées dans `public/images/sos`. Elles ne représentent pas des bénéficiaires ni des activités réelles de l’association. Elles pourront être remplacées par des photos autorisées.

Les bannières, cadres, proportions et emplacements de la référence sont conservés. Les images et logos ne redirigent plus vers une autre page. Les anciens liens vidéo associés aux miniatures ont été retirés. Les liens textuels indépendants restent disponibles.
