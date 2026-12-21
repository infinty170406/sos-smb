# Vérifications avant publication

## Tests reproductibles

Sur une installation propre, exécuter les étapes du [README](../README.md) en mode démonstration. La commande `npm run verifier` enchaîne analyse statique, compilation, tests unitaires avec couverture et scénarios Chromium. Le rapport de couverture Vitest exclut les interactions exécutées dans Playwright.

Les contrôles navigateur utilisent des fenêtres de 390, 820 et 1 440 pixels. Ils vérifient les neuf pages principales et deux publications, les ancres, les titres, les images, les erreurs de chargement et les règles automatisables d’accessibilité. Des scénarios dédiés vérifient la navigation au clavier, le menu mobile, les brouillons, le consentement, les montants, le carrousel et la recherche.

## Validation avec l’association

- Confirmer les coordonnées, les modalités de don, les textes légaux, les droits de réutilisation des médias et des polices.
- Vérifier le rendu sur les appareils ciblés, la lecture vidéo et ses sous-titres, la navigation au lecteur d’écran et la lisibilité des textes sur les photos.
- Contrôler les pages après déploiement avec le domaine officiel. Vérifier les URL canoniques, le plan du site, les en-têtes HTTP et le rechargement direct d’une publication.

## Intégration du serveur

1. Configurer l’API de préproduction et les origines d’images autorisées. Un préfixe local comme `/api` exige un routage spécifique vers le serveur avant la règle de repli de l’application.
2. Valider les échanges du [contrat](API.md) avec des données fictives. Contrôler la réception effective, la modération, la gestion des erreurs et l’absence de journalisation des messages sensibles.
3. Vérifier les autorisations, la limitation des demandes, la durée de conservation, la procédure d’effacement et l’accès aux témoignages avec l’équipe responsable du serveur.
4. Si le serveur fournit des publications dynamiques, compléter le plan du site avec les adresses publiées par celui-ci. La compilation inclut uniquement les routes fixes quand une API est configurée.
