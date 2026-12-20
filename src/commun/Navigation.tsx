import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Globe2, Heart, Menu, PhoneCall, X } from 'lucide-react';
import { Logo, SymboleWhatsapp } from './Elements';
import { appel, reseaux } from '../contenus/association';
import { utiliserSite } from './Contexte';

function utiliserLiens() {
  const { t } = utiliserSite();
  return [
    ['/', t('accueil')],
    ['/association', t('association')],
    ['/programmes', t('programmes')],
    ['/actualites', t('actualites')],
    ['/ressources', t('ressources')],
    ['/contact', 'Contact'],
  ];
}
export function Navigation() {
  const {
    t,
    langue,
    changerLangue,
    montrerAide,
    coordonnees: { telephones, whatsapp },
  } = utiliserSite();
  const liens = utiliserLiens();
  const [ouvert, ouvrir] = useState(false);
  const boutonMenu = useRef<HTMLButtonElement>(null);
  const entete = useRef<HTMLElement>(null);
  const emplacement = useLocation();
  useEffect(() => ouvrir(false), [emplacement]);
  useEffect(() => {
    if (!ouvert) return;
    function fermer(e: PointerEvent) {
      if (!entete.current?.contains(e.target as Node)) ouvrir(false);
    }
    document.addEventListener('pointerdown', fermer);
    return () => document.removeEventListener('pointerdown', fermer);
  }, [ouvert]);
  return (
    <>
      <a className="evitement" href="#contenu">
        {t('eviterMenu')}
      </a>
      <header
        ref={entete}
        className="entete"
        onKeyDown={(e) => {
          if (e.key === 'Escape' && ouvert) {
            ouvrir(false);
            boutonMenu.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) ouvrir(false);
        }}
      >
        <div className="bandeau">
          <div className="conteneur flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={montrerAide} className="flex items-center gap-2 font-extrabold">
                <PhoneCall size={15} />
                {t('besoinAide')}
                <span className="disponible">{t('horaires')}</span>
              </button>
              <span className="separateur" />
              {telephones.map((numero, i) => (
                <a className={i ? 'deuxieme' : 'premier'} href={appel(numero)} key={numero}>
                  {numero}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="whatsapp-texte">
                <SymboleWhatsapp taille={17} />
                WhatsApp
              </a>
              <span className="separateur separateur-langue" />
              <label className="langue">
                <Globe2 size={16} />
                <span>{langue.toUpperCase()}</span>
                <ChevronDown size={14} />
                <select
                  value={langue}
                  aria-label={t('choisirLangue')}
                  onChange={(e) => changerLangue(e.target.value === 'en' ? 'en' : 'fr')}
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
              </label>
            </div>
          </div>
        </div>
        <div className="conteneur barre">
          <Logo />
          <button
            className="declencheur"
            ref={boutonMenu}
            onClick={() => ouvrir(!ouvert)}
            aria-label={ouvert ? t('fermerMenu') : t('ouvrirMenu')}
            aria-expanded={ouvert}
            aria-controls="navigation"
          >
            {ouvert ? <X /> : <Menu />}
          </button>
          <nav id="navigation" className={ouvert ? 'ouvert' : ''} aria-label={t('navigation')}>
            {liens.map(([vers, nom]) => (
              <NavLink key={vers} to={vers} onClick={() => ouvrir(false)}>
                {nom}
              </NavLink>
            ))}
          </nav>
          <Link to="/don" className="bouton don">
            <Heart size={18} strokeWidth={2.3} />
            {t('faireDon')}
          </Link>
        </div>
      </header>
      <a
        className="whatsapp"
        href={whatsapp}
        aria-label={t('contacterWhatsapp')}
        target="_blank"
        rel="noreferrer"
      >
        <SymboleWhatsapp taille={32} />
      </a>
    </>
  );
}
export function PiedPage() {
  const {
    t,
    coordonnees: { telephones },
  } = utiliserSite();
  const liens = utiliserLiens();
  return (
    <footer>
      <div className="conteneur">
        <div className="grille-pied">
          <div>
            <Logo />
            <p>{t('nomAssociation')}</p>
            <p>{t('ville')}</p>
          </div>
          <div>
            <h3>{t('decouvrir')}</h3>
            {liens.slice(1, 5).map(([vers, nom]) => (
              <Link key={vers} to={vers}>
                {nom}
              </Link>
            ))}
          </div>
          <div>
            <h3>{t('rejoindre')}</h3>
            <Link to="/contact?motif=benevolat">{t('devenirBenevole')}</Link>
            <Link to="/contact?motif=partenariat">{t('proposerPartenariat')}</Link>
            <Link to="/don">{t('faireDon')}</Link>
            <Link to="/association#temoignages">{t('temoigner')}</Link>
          </div>
          <div>
            <h3>Contact</h3>
            {telephones.map((numero) => (
              <a key={numero} href={appel(numero)}>
                +237 {numero}
              </a>
            ))}
            <Link to="/contact">{t('ecrire')}</Link>
            {reseaux.map(([nom, lien]) => (
              <a key={nom} href={lien} rel="noreferrer" target="_blank">
                {nom}
              </a>
            ))}
          </div>
        </div>
        <div className="bas">
          <span>© {new Date().getFullYear()} SOS SMB</span>
          <Link to="/mentions-legales">{t('mentions')}</Link>
          <Link to="/confidentialite">{t('confidentialite')}</Link>
        </div>
      </div>
    </footer>
  );
}
