import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Headphones, Mail, Phone, X } from 'lucide-react';
import { appel, courriels, telephones, whatsapp } from '../contenus/association';
import { utiliserSite, utiliserTitre } from './Contexte';

export function SymboleWhatsapp({ taille = 22 }: { taille?: number }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M5 23a13 13 0 1 1 4.6 4.3L3 29z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M11 8.7c-1.6 0-2.6 2.3-2.6 3.7 0 3.9 6.7 11.1 11.4 11.1 2.2 0 3.7-1.3 3.9-3.5 0-.5-3.9-2.5-4.3-2.3l-1.6 1.9c-.7.6-5.3-3.1-5.4-4.5l1.4-1.9c.2-.4-1.2-3.9-1.6-4.3z"
        fill="currentColor"
      />
    </svg>
  );
}
export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="SOS SMB">
      <img
        src="/images/logo.jpeg"
        alt="SOS Santé Mentale et Bien-Être pour Tous"
        width="500"
        height="500"
      />
    </Link>
  );
}
export function Etiquette({ children }: { children: ReactNode }) {
  return <p className="etiquette">{children}</p>;
}
export function LienFleche({ vers, children }: { vers: string; children: ReactNode }) {
  return (
    <Link className="lien" to={vers}>
      {children}
      <ArrowRight size={19} aria-hidden />
    </Link>
  );
}
export function Page({
  titre,
  intro,
  surtitre,
  children,
}: {
  titre: string;
  intro: string;
  surtitre?: string;
  children: ReactNode;
}) {
  utiliserTitre(titre, intro);
  return (
    <>
      <div className="entete-page">
        <div className="conteneur">
          <Etiquette>{surtitre || 'SOS SMB'}</Etiquette>
          <h1>{titre}</h1>
          <p>{intro}</p>
        </div>
      </div>
      <div className="conteneur section">{children}</div>
    </>
  );
}
export function Fenetre({
  titre,
  fermer,
  children,
}: {
  titre: string;
  fermer: () => void;
  children: ReactNode;
}) {
  const reference = useRef<HTMLDialogElement>(null);
  const { t } = utiliserSite();
  useEffect(() => {
    const boite = reference.current!;
    boite.showModal();
    return () => boite.close();
  }, []);
  return (
    <dialog
      aria-label={titre}
      ref={reference}
      onCancel={fermer}
      onClick={(e) => {
        if (e.target === e.currentTarget) fermer();
      }}
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4 mb-5">
          <h2 className="text-3xl">{titre}</h2>
          <button
            type="button"
            className="fermer"
            onClick={fermer}
            aria-label={t('Fermer', 'Close')}
          >
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function Coordonnees() {
  const { t } = utiliserSite();
  return (
    <div className="coordonnees">
      <h3>{t('Ligne d’écoute', 'Listening line')}</h3>
      <p>{t('Tous les jours, 24 h/24', 'Every day, 24 hours a day')}</p>
      {telephones.map((numero) => (
        <a key={numero} href={appel(numero)}>
          <Phone size={19} />
          +237 {numero}
        </a>
      ))}
      <a href={whatsapp} target="_blank" rel="noreferrer">
        <SymboleWhatsapp />
        {t('Écrire sur WhatsApp', 'Chat on WhatsApp')}
      </a>
      {courriels.map((adresse) => (
        <a key={adresse} href={'mailto:' + adresse}>
          <Mail size={19} />
          {adresse}
        </a>
      ))}
    </div>
  );
}
export function BoutonAide() {
  const { montrerAide, t } = utiliserSite();
  return (
    <button className="bouton" onClick={montrerAide}>
      <Headphones size={21} />
      {t('Besoin d’aide ?', 'Need help?')}
    </button>
  );
}
