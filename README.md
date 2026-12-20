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

## Direction artistique SOS SMB

L’identité visuelle de l’accueil est appliquée par `src/styles/direction-artistique.css` et `src/contenus/appliquerIdentiteVisuelle.js`. Le logo fourni est utilisé dans les menus, le pied de page et l’icône du navigateur. La palette privilégie les verts, les fonds clairs et une typographie lisible.

L’accès téléphonique reste visible et le bouton WhatsApp utilise le numéro indiqué dans le cahier des charges. Une courte animation d’ouverture respecte la préférence de réduction des animations.

Les images `ecoute.webp` et `groupe.webp` sont des illustrations provisoires. Elles doivent être remplacées par des photos autorisées des activités de SOS SMB. La vidéo de référence est remplacée par un emplacement d’attente. Les autres liens historiques restent à raccorder aux pages de l’association.
