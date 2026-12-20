import { useState } from 'react';
import { operateurs, whatsapp } from '../contenus/association';
export function Montants() {
  const [montant, choisir] = useState(5000);
  const [copie, definirCopie] = useState('');
  const message = 'Bonjour SOS SMB, je souhaite faire un don de ' + montant + ' FCFA.';
  async function copier(numero: string) {
    try {
      await navigator.clipboard.writeText(numero);
      definirCopie('Numéro copié');
    } catch {
      definirCopie('Copiez le numéro affiché manuellement.');
    }
  }
  return (
    <div className="tw:block">
      <p>Choisissez un montant suggéré.</p>
      <div className="sos-choix">
        {[1000, 2500, 5000, 10000, 25000].map((m) => (
          <button
            type="button"
            className="sos-bouton"
            key={m}
            aria-pressed={montant === m}
            onClick={() => choisir(m)}
          >
            {m.toLocaleString('fr-FR')} FCFA
          </button>
        ))}
      </div>
      {operateurs.length ? (
        operateurs.map((op) => (
          <div key={op.nom}>
            <h3>{op.nom}</h3>
            <p>
              {op.beneficiaire} · {op.numero}
            </p>
            <button type="button" className="sos-bouton" onClick={() => copier(op.numero)}>
              Copier le numéro
            </button>
          </div>
        ))
      ) : (
        <p>Demandez les numéros officiels MTN ou Orange Money avant tout transfert.</p>
      )}
      <p role="status">{copie}</p>
      <a
        className="button button-green"
        href={whatsapp + '?text=' + encodeURIComponent(message)}
        target="_blank"
        rel="noreferrer"
      >
        Contacter sur WhatsApp
      </a>
    </div>
  );
}
