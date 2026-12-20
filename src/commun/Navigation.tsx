import { Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Globe2, Heart, Menu, PhoneCall, X } from 'lucide-react';
import { Logo, SymboleWhatsapp } from './Elements';
import { appel, telephones, whatsapp, reseaux } from '../contenus/association';
import { utiliserSite } from './Contexte';

function utiliserLiens() {
  const { t } = utiliserSite();
  return [
    ['/', t('Accueil', 'Home')],
    ['/association', t('Qui sommes-nous ?', 'About us')],
    ['/programmes', t('Programmes', 'Programs')],
    ['/actualites', t('Actualités', 'News')],
    ['/ressources', t('S’informer', 'Resources')],
    ['/contact', 'Contact'],
  ];
}
export function Navigation() {
  const { t, langue, changerLangue, montrerAide } = utiliserSite();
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
        {t('Aller au contenu', 'Skip to content')}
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
                {t('Besoin d’aide ?', 'Need help?')}
                <span className="disponible">{t('24h/24 et 7j/7', '24/7')}</span>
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
                  aria-label={t('Choisir la langue', 'Choose language')}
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
            aria-label={
              ouvert ? t('Fermer le menu', 'Close menu') : t('Ouvrir le menu', 'Open menu')
            }
            aria-expanded={ouvert}
            aria-controls="navigation"
          >
            {ouvert ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            className={ouvert ? 'ouvert' : ''}
            aria-label={t('Navigation principale', 'Main navigation')}
          >
            {liens.map(([vers, nom]) => (
              <NavLink key={vers} to={vers} onClick={() => ouvrir(false)}>
                {nom}
              </NavLink>
            ))}
          </nav>
          <Link to="/don" className="bouton don">
            <Heart size={18} strokeWidth={2.3} />
            {t('Faire un don', 'Donate')}
          </Link>
        </div>
      </header>
      <a
        className="whatsapp"
        href={whatsapp}
        aria-label={t('Contacter SOS SMB sur WhatsApp', 'Contact SOS SMB on WhatsApp')}
        target="_blank"
        rel="noreferrer"
      >
        <SymboleWhatsapp taille={32} />
      </a>
    </>
  );
}
export function PiedPage() {
  const { t } = utiliserSite();
  const liens = utiliserLiens();
  return (
    <footer>
      <div className="conteneur">
        <div className="grille-pied">
          <div>
            <Logo />
            <p>
              {t(
                'SOS Santé Mentale et Bien-Être pour Tous',
                'SOS Mental Health and Well-Being for All',
              )}
            </p>
            <p>{t('Yaoundé, Cameroun', 'Yaoundé, Cameroon')}</p>
          </div>
          <div>
            <h3>{t('Découvrir', 'Explore')}</h3>
            {liens.slice(1, 5).map(([vers, nom]) => (
              <Link key={vers} to={vers}>
                {nom}
              </Link>
            ))}
          </div>
          <div>
            <h3>{t('Nous rejoindre', 'Join us')}</h3>
            <Link to="/contact?motif=benevolat">{t('Devenir bénévole', 'Volunteer')}</Link>
            <Link to="/contact?motif=partenariat">
              {t('Proposer un partenariat', 'Become a partner')}
            </Link>
            <Link to="/don">{t('Faire un don', 'Donate')}</Link>
            <Link to="/association#temoignages">{t('Témoigner', 'Share your story')}</Link>
          </div>
          <div>
            <h3>Contact</h3>
            {telephones.map((numero) => (
              <a key={numero} href={appel(numero)}>
                +237 {numero}
              </a>
            ))}
            <Link to="/contact">{t('Nous écrire', 'Write to us')}</Link>
            {reseaux.map(([nom, lien]) => (
              <a key={nom} href={lien} rel="noreferrer" target="_blank">
                {nom}
              </a>
            ))}
          </div>
        </div>
        <div className="bas">
          <span>© {new Date().getFullYear()} SOS SMB</span>
          <Link to="/mentions-legales">{t('Mentions légales', 'Legal notice')}</Link>
          <Link to="/confidentialite">{t('Confidentialité', 'Privacy')}</Link>
        </div>
      </div>
    </footer>
  );
}
