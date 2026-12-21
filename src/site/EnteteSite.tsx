import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { nomComplet } from '../contenus/identite';
import { appel, coordonneesLocales } from '../contenus/association';

const groupes = [
  {
    id: 'association',
    nom: 'Qui sommes-nous',
    liens: [
      ['Notre histoire', '#histoire'],
      ['Mission, vision et valeurs', '#mission'],
      ['Notre équipe', '#equipe'],
    ],
  },
  {
    id: 'programmes',
    nom: 'Programmes',
    liens: [
      ['Nos interventions', '#soutien'],
      ['Publics concernés', '#publics'],
      ['Partenariats', '#partenariats'],
      ['Questions fréquentes', '#faq'],
    ],
  },
  {
    id: 'actualites',
    nom: 'Actualités',
    liens: [
      ['Articles et événements', ''],
      ['Galerie', '#galerie'],
    ],
  },
];

function Menu({ mobile = false, fermer }: { mobile?: boolean; fermer: () => void }) {
  const [selection, choisir] = useState('');
  const [survol, survoler] = useState('');
  const active = selection || survol;
  const { pathname } = useLocation();
  function suivre() {
    choisir('');
    survoler('');
    fermer();
  }
  return (
    <ul
      className={mobile ? 'menu' : 'nav-list'}
      id={mobile ? 'menu-primary-1' : undefined}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) choisir('');
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && active) {
          e.stopPropagation();
          e.currentTarget.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
          choisir('');
          survoler('');
        }
      }}
    >
      <li className="menu-item">
        <Link to="/" onClick={suivre}>
          Accueil
        </Link>
      </li>
      {groupes.map(({ id, nom, liens }) => {
        const cible = 'sos-menu-' + (mobile ? 'mobile' : 'bureau') + '-' + id;
        const ouvert = active === id;
        return (
          <li
            key={id}
            className="menu-item menu-item-has-children parent-menu-item-has-children"
            onMouseEnter={() => {
              if (!mobile) survoler(id);
            }}
            onMouseLeave={() => survoler('')}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) choisir('');
            }}
          >
            <button
              type="button"
              aria-controls={cible}
              aria-expanded={ouvert}
              onClick={() => {
                choisir(selection === id ? '' : id);
                survoler('');
              }}
            >
              {nom}
            </button>
            <ul id={cible} hidden={!ouvert} className={'sub-menu' + (ouvert ? ' active' : '')}>
              {liens.map(([libelle, ancre]) => (
                <li key={libelle} className="menu-item">
                  <Link to={'/' + id + ancre} onClick={suivre}>
                    {libelle}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
      {['/ressources', '/contact', '/don'].map((url, i) => (
        <li key={url} className={url === '/don' ? 'menu-item highlight' : 'menu-item'}>
          <Link to={url} aria-current={url === pathname ? 'page' : undefined} onClick={suivre}>
            {['S’informer', 'Contact', 'Faire un don'][i]}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function EnteteSite() {
  const [ouvert, basculer] = useState(false);
  const commande = useRef<HTMLButtonElement>(null);
  const quitter = useRef<HTMLButtonElement>(null);
  const panneau = useRef<HTMLDivElement>(null);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    basculer(false);
  }, [pathname, hash]);
  useLayoutEffect(() => {
    if (panneau.current) panneau.current.inert = !ouvert;
  }, [ouvert]);
  useEffect(() => {
    if (!ouvert) return;
    quitter.current?.focus({ preventScroll: true });
    const format = window.matchMedia('(min-width:1250px)');
    function fermer() {
      basculer(false);
    }
    format.addEventListener('change', fermer);
    const avant = document.body.style.overflowY;
    document.body.style.overflowY = 'hidden';
    return () => {
      format.removeEventListener('change', fermer);
      document.body.style.overflowY = avant;
    };
  }, [ouvert]);
  function fermer() {
    basculer(false);
    commande.current?.focus();
  }
  function clavier(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape') fermer();
    if (event.key !== 'Tab') return;
    const elements = [...event.currentTarget.querySelectorAll<HTMLElement>('a,button')].filter(
      (el) => el.getClientRects().length,
    );
    const premier = elements[0],
      dernier = elements[elements.length - 1];
    if (event.shiftKey && event.target === premier) {
      event.preventDefault();
      dernier.focus();
    }
    if (!event.shiftKey && event.target === dernier) {
      event.preventDefault();
      premier.focus();
    }
  }
  return (
    <header className="site-header" data-ouvert={ouvert ? 'oui' : 'non'}>
      <div className="bandeau-contact">
        <div className="bandeau-contact-interieur">
          <Link className="nom-association" to="/" onClick={() => basculer(false)}>
            {nomComplet}
          </Link>
          <div className="liens-contact">
            {coordonneesLocales.telephones.map((numero) => (
              <a href={appel(numero)} key={numero} aria-label={'Appeler le ' + numero}>
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.7 9.8a16 16 0 0 0 6.5 6.5l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z" />
                </svg>
                {numero}
              </a>
            ))}
            <a href={coordonneesLocales.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <Link to="/contact">
              Contact <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
      <a href="#main" className="button screen-reader-text button-primary">
        Aller au contenu
      </a>
      <div id="header-wrapper">
        <div className="header-inner container scroll">
          <Link to="/" aria-label="SOS SMB — Accueil" onClick={() => basculer(false)}>
            <img className="logo logo-sos" src="/images/logo.jpeg" alt="SOS SMB" />
          </Link>
          <div id="linkbar" className="nav-bar">
            <nav id="menu" className="nav-menu" aria-label="Navigation principale">
              <Menu fermer={() => basculer(false)} />
            </nav>
            <button
              id="slideout-trigger"
              type="button"
              ref={commande}
              aria-expanded={ouvert}
              aria-controls="slideout-menu"
              onClick={() => basculer(true)}
            >
              <span id="slideout-bar" className="tw:block" />
              <span className="visually-hidden">Menu</span>
            </button>
          </div>
        </div>
      </div>
      <div className="voile-menu" onClick={fermer} aria-hidden="true" />
      <div
        id="slideout-menu"
        ref={panneau}
        aria-hidden={!ouvert}
        role="dialog"
        aria-modal="true"
        aria-label="Menu mobile"
        className={ouvert ? 'open' : ''}
        onKeyDown={clavier}
      >
        <nav id="slideout-nav" aria-label="Navigation mobile">
          <button type="button" id="nav-close" ref={quitter} onClick={fermer}>
            <span className="close-lines1" />
            <span className="close-lines2" />
            <span className="visually-hidden">Fermer</span>
          </button>
          <Link
            to="/"
            className="footer-logo-link"
            aria-label="SOS SMB — Accueil"
            onClick={() => basculer(false)}
          >
            <img src="/images/logo.jpeg" alt="SOS SMB" className="footer-logo logo-sos" />
          </Link>
          <div className="menu-primary-container">
            {ouvert && <Menu mobile fermer={() => basculer(false)} />}
          </div>
        </nav>
      </div>
    </header>
  );
}
