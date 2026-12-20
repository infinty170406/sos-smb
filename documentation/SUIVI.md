# Suivi du cahier des charges — v0.1

## Fonctionnalités du site public

- Accueil SOS SMB, charte graphique, histoire, équipe, valeurs et programmes.
- Navigation fixe adaptative, accès permanent à l’aide, lien WhatsApp, pied de page.
- FAQ, recherche et catégories d’actualités et de ressources, lecture des articles, galerie, mentions J’aime.
- Formulaires avec validation et consentement (mode démonstration sans transmission).
- Don Mobile Money avec montants suggérés, procédure et numéros configurables.
- Mentions légales et confidentialité en version de travail.
- Traductions françaises et anglaises centralisées, direction mobile-first, réduction des animations selon les préférences système.
- Balises de titre et description, routes propres, sitemap des pages principales, robots et noindex en démonstration.

## Vérifications locales effectuées

Compilation TypeScript et Vite, tests Vitest, consultation dans Chrome en grand écran, tablette et téléphone de 390 pixels. Navigation mobile, langue, aide, FAQ, filtrage, galerie, mentions, sélection de don et soumission fictive de formulaire contrôlés dans le navigateur.

## Reste à finaliser avant publication

1. Valider le contrat avec l’équipe PHP et connecter la véritable API. Vérifier les envois réels, la modération, la persistance des mentions et la sécurité. Le backend et l’administration sont hors du périmètre de ce dépôt.
2. Valider les deux numéros institutionnels, le numéro WhatsApp (premier numéro utilisé provisoirement), les trois adresses et les horaires annoncés dans les documents.
3. Fournir les coordonnées de don MTN et Orange avec les bénéficiaires, les liens sociaux officiels, les photos et textes approuvés.
4. Compléter les mentions légales (hébergeur, politique définitive de conservation, contact), valider la confidentialité et les données de l’équipe.
5. Définir le domaine et le référencement en production. Générer les URL dynamiques des publications réelles dans le sitemap. Évaluer un prérendu pour des métadonnées par page accessibles sans JavaScript.
6. Tester les navigateurs et appareils réels, mesurer l’accessibilité et les performances après intégration de l’API. Aucun score Lighthouse ni audit de sécurité complet n’est revendiqué.

Le fondu bref de la bannière remplit la fonction visuelle d’accueil. L’accès à l’aide reste immédiat pendant cette animation. Les données fictives, la configuration et les textes préparatoires doivent être remplacés ou validés avant publication.
