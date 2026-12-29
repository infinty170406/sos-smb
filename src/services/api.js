// Client HTTP — aucune requête simulée.
//
// Le backend PHP/MySQL de SOS SMB n'est pas encore exposé à ce front public.
// Ce module documente les points de raccordement prévus sans inventer d'URL,
// de contrat ni de réussite d'envoi. Aucune fonction ci-dessous ne prétend
// qu'un message a été délivré.
//
// Pour activer un envoi réel :
//   1. Définir VITE_API_BASE_URL dans un fichier .env.local.
//   2. Implémenter les endpoints côté backend (ex. POST /contact, POST /volunteer).
//   3. Remplacer les fonctions ci-dessous par les appels axios correspondants,
//      avec gestion explicite des erreurs réseau et des statuts HTTP.
//   4. Ne jamais afficher de confirmation tant que le serveur n'a pas répondu 2xx.
//
// En l'absence de backend, l'interface prépare un message dans WhatsApp ou dans
// le logiciel de messagerie de la personne (voir components/ui/ContactForm.jsx).

import axios from 'axios'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: { Accept: 'application/json' },
})

/**
 * Endpoint prévu : POST {API_BASE_URL}/contact
 * Corps attendu (à valider avec le backend) :
 * { name, email?, phone?, subject?, message, consent, locale }
 * Réponse attendue : 201 { id } — aucune donnée n'est stockée côté navigateur.
 */
export async function sendContactMessage(payload) {
  if (!API_BASE_URL) {
    throw new Error('Backend non configuré : aucun envoi automatique n’est disponible.')
  }
  const response = await apiClient.post('/contact', payload)
  return response.data
}

/**
 * Endpoint prévu : POST {API_BASE_URL}/volunteer
 * Corps attendu (à valider avec le backend) :
 * { name, email?, phone?, availability, experience?, motivation, consent, locale }
 */
export async function sendVolunteerApplication(payload) {
  if (!API_BASE_URL) {
    throw new Error('Backend non configuré : aucun envoi automatique n’est disponible.')
  }
  const response = await apiClient.post('/volunteer', payload)
  return response.data
}

/**
 * Endpoint prévu : POST {API_BASE_URL}/newsletter — non utilisé actuellement.
 * Aucune infolettre automatisée n'est annoncée sur le site.
 */
export async function subscribeToNewsletter(payload) {
  if (!API_BASE_URL) {
    throw new Error('Backend non configuré : aucune inscription automatique n’est disponible.')
  }
  const response = await apiClient.post('/newsletter', payload)
  return response.data
}
