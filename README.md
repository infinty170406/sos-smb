# Reproduction de la capture StrongMinds

La page d’accueil utilise directement le fichier HTML fourni, conservé octet pour octet dans `index.html`. Les styles, images, polices, textes et scripts intégrés sont ceux de cette capture. Les anciennes sources React SOS SMB restent dans `src` et ne sont plus chargées par cette page.

## Démarrage

```bash
npm ci
npm run dev
```

Ouvrir l’adresse affichée par Vite.

## Compilation et vérification

```bash
npm run verifier
npm run preview
```

La compilation copie le HTML dans `dist/index.html` sans transformation. Les tests vérifient son empreinte SHA-256 et l’égalité des fichiers source et compilé.

## Comportement de la capture

Les liens renvoient pour l’essentiel vers StrongMinds. Certains éléments interactifs et vidéos peuvent dépendre de services externes. La capture contient un mode hors ligne accessible avec `?offline=1` pour limiter les chargements de photos externes du carrousel. Les éléments absents du fichier ne peuvent pas être reproduits à partir de celui-ci.

Avant de rendre la reproduction publique, vérifier les droits de réutilisation des contenus, images et marques de StrongMinds.
