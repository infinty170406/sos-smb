import { Link } from 'react-router-dom';
import { reseaux } from '../contenus/association';
const colonnes = [
  {
    position: 'left',
    titre: 'SOS SMB',
    vers: '/association',
    liens: [
      ['Notre histoire', '/association#histoire'],
      ['Notre équipe', '/association#equipe'],
      ['Mission et valeurs', '/association#mission'],
    ],
  },
  {
    position: 'middle',
    titre: 'Programmes',
    vers: '/programmes',
    liens: [
      ['Nos interventions', '/programmes#soutien'],
      ['Publics concernés', '/programmes#publics'],
      ['Questions fréquentes', '/programmes#faq'],
      ['S’informer', '/ressources'],
    ],
  },
  {
    position: 'right',
    titre: 'Agir avec nous',
    vers: '/contact',
    liens: [
      ['Contact', '/contact'],
      ['Bénévolat', '/contact?motif=benevolat'],
      ['Partenariats', '/contact?motif=partenariat'],
      ['Faire un don', '/don'],
      ['Actualités', '/actualites'],
    ],
  },
];
export function PiedSite() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="container cf">
        <div className="bottom-footer-left">
          <Link to="/" className="footer-logo-link">
            <img src="/images/logo.jpeg" alt="SOS SMB — Accueil" className="footer-logo logo-sos" />
            <span className="tw:block tw:text-white tw:text-[18px] tw:max-w-[230px]">
              Santé mentale et bien-être pour tous au Cameroun.
            </span>
          </Link>
          <div className="social-icons cf">
            <h2 className="font-size-18 font-weight-bold color-yellow font-prompt letter-spacing-004">
              <Link to="/contact">NOUS CONTACTER</Link>
            </h2>
            {reseaux.map(([nom, lien]) => (
              <a key={nom} href={lien} target="_blank" rel="noreferrer">
                {nom}{' '}
              </a>
            ))}
          </div>
          <Link to="/don" className="button">
            DONNER
          </Link>
        </div>
        <nav className="bottom-footer-right" aria-label="Liens de pied de page">
          {colonnes.map(({ position, titre, vers, liens }) => (
            <div key={position} className={'menu-footer-' + position + '-container'}>
              <ul id={'menu-footer-' + position} className="menu">
                <li className="menu-item menu-item-has-children parent-menu-item-has-children">
                  <Link to={vers}>{titre}</Link>
                  <ul className="sub-menu">
                    {liens.map(([libelle, url]) => (
                      <li className="menu-item" key={url}>
                        <Link to={url}>{libelle}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              </ul>
            </div>
          ))}
        </nav>
        <div id="credits">
          <div className="footer-right u-pull-right">
            Copyright © {new Date().getFullYear()} SOS SMB |{' '}
            <Link to="/confidentialite">Confidentialité</Link> ·{' '}
            <Link to="/mentions-legales">Mentions légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
