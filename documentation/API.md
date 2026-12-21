# Contrat proposé pour l’API publique

Ce document précise le format attendu par le frontend. Le backend PHP/MySQL est développé séparément. Confirmer les chemins et le schéma avec son équipe avant mise en ligne. Le navigateur n’accède jamais directement à MySQL.

Configurer `VITE_API_URL` avec l’URL de base (inclure le préfixe API du serveur). Une valeur vide conserve le mode démonstration. Dans ce mode, aucune écriture réseau n’est réalisée. Les mentions restent dans le navigateur et les formulaires préparent un brouillon local. Toute modification des champs ou du consentement l’invalide.

Utiliser une URL HTTPS sans identifiants ni paramètres, ou un préfixe de même origine tel que `/api`. Le client refuse les redirections et les réponses HTML. Le délai maximal d’attente est de quinze secondes. Les origines HTTPS des images distantes doivent figurer dans `VITE_ORIGINES_IMAGES` à la compilation.

## Routes

| Méthode et chemin | Rôle |
| --- | --- |
| GET /contenus?langue=fr | Récupérer les contenus publics en français. Utiliser en pour l’anglais. |
| POST /contact | Valider et transmettre un message à l’association. |
| POST /temoignages | Placer un témoignage en attente de modération. |
| PUT /actualites/:id/mention | Enregistrer une mention J’aime. |
| DELETE /actualites/:id/mention | Retirer la mention du même visiteur. |

Les GET renvoient HTTP 200 et du JSON. Les POST, PUT et DELETE renvoient un code 2xx uniquement lorsque l’action a effectivement réussi. En cas d’échec, renvoyer un code adapté (400/422 pour les champs invalides, 429 pour les abus, 5xx pour les problèmes serveur). Le frontend affiche un état d’erreur sans reprendre le texte potentiellement sensible de la réponse.

## Contenus

Exemple minimal du corps de réponse GET.

```json
{
  "actualites": [],
  "ressources": [],
  "galerie": [],
  "equipe": [],
  "temoignages": [],
  "textes": {
    "association": "Présentation courte",
    "programmes": "Présentation des interventions"
  }
}
```

Les propriétés correspondent aux types TypeScript de `src/services/modeles.ts`. Chaque vidéo ou autre contenu futur sera ajouté au contrat avec l’équipe backend. Les actualités et ressources possèdent les champs suivants.

| Champ | Type et contrainte |
| --- | --- |
| id | Chaîne stable entre FR/EN, lettres, chiffres et tirets. |
| titre, categorie, resume | Chaînes localisées. |
| paragraphes | Tableau de textes simples, sans HTML. |
| image | URL HTTPS autorisée ou chemin public absolu commençant par /. Facultatif. |
| date | Date ISO 8601. Facultative. |
| mentions | Entier positif ou nul. Facultatif. |

Retourner uniquement les articles publiés et témoignages approuvés. Les membres contiennent nom, fonction et image facultative. La galerie contient image et legende. Les témoignages publiés contiennent auteur et texte. Le dictionnaire textes permet de remplacer les introductions des pages avec les clés association, programmes, ressources, don, contact, mentions-legales et confidentialite.

Le serveur peut fournir un objet coordonnees avec les champs telephones (tableau de numéros nationaux camerounais à neuf chiffres), courriels (tableau), whatsapp (URL wa.me au format international) et adresse (chaîne). En absence de cet objet, le site conserve les coordonnées institutionnelles configurées localement.

## Envoi de message

```json
{
  "nom": "Exemple",
  "courriel": "test@example.org",
  "telephone": "",
  "sujet": "information",
  "message": "Message fictif",
  "urgent": false,
  "consentement": true
}
```

Les motifs autorisés sont aide, information, benevolat, don, partenariat, formation et autre. Limites frontend en caractères : nom 90, courriel 254, telephone 25, message 3000. Le téléphone est facultatif. Le consentement doit être explicite. La case urgent permet de signaler une demande, mais le formulaire ne remplace jamais la ligne d’écoute.

## Témoignages

Le POST attend auteur (70 caractères), texte (2000 caractères) et consentement (true). La publication reste sous le contrôle des modérateurs. Ne pas publier automatiquement un nouveau témoignage.

## Sécurité et mise en production

- Revalider les entrées, appliquer les limites et les protections anti-spam côté serveur. Le navigateur ne peut garantir à lui seul la validité des demandes.
- Utiliser HTTPS et limiter CORS aux domaines réellement autorisés. Autoriser les méthodes GET, POST, PUT et DELETE et les en-têtes Accept et Content-Type. Définir une stratégie de session ou d’identification anonyme des mentions avec l’équipe backend.
- Ne transmettre aucun secret via les variables VITE_. Les identifiants MySQL, JWT et Cloudinary privés restent exclusivement côté serveur.
- Limiter la collecte, la journalisation et l’accès aux messages, définir la durée de conservation et la procédure de suppression avec l’association.
- Confirmer l’adresse destinataire de la messagerie et le fonctionnement réel des envois avant d’activer VITE_API_URL.
