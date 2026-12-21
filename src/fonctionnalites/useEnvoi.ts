import { useState, useRef } from 'react';
import { courriels } from '../contenus/association';
import { demonstration } from '../services/api';

export function useEnvoi(destinataire = courriels[0]) {
  const [etat, definirEtat] = useState('');
  const [brouillon, definirBrouillon] = useState('');
  const [actif, definirActif] = useState(false);
  const verrou = useRef(false);
  function effacer(message = '') {
    definirBrouillon('');
    definirEtat(message);
  }
  async function transmettre(
    sujet: string,
    corps: string,
    envoi: () => Promise<void>,
    confirmation: string,
  ) {
    if (verrou.current) return false;
    if (demonstration) {
      definirBrouillon(
        'mailto:' +
          destinataire +
          '?subject=' +
          encodeURIComponent(sujet) +
          '&body=' +
          encodeURIComponent(corps),
      );
      definirEtat('Votre brouillon est prêt. Ouvrez votre messagerie pour l’envoyer.');
      return false;
    }
    verrou.current = true;
    definirActif(true);
    effacer('Envoi en cours…');
    try {
      await envoi();
      definirEtat(confirmation);
      return true;
    } catch {
      definirEtat('L’envoi a échoué. Vous pouvez écrire directement à l’association.');
      return false;
    } finally {
      verrou.current = false;
      definirActif(false);
    }
  }
  return { etat, brouillon, actif, effacer, transmettre };
}
