export function PiedSite() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className={'container cf'}>
        <div className={'bottom-footer-left'}>
          <a
            href={'/'}
            className={'footer-logo-link'}
            style={{ color: '#fff', textDecoration: 'none' }}
            aria-label={'SOS SMB — Accueil'}
          >
            <img src={'/images/logo.jpeg'} alt={'SOS SMB'} className="footer-logo logo-sos" />
            <span style={{ color: '#fff', fontSize: '18px', maxWidth: '230px', display: 'block' }}>
              {'Santé mentale et bien-être pour tous au Cameroun.'}
            </span>
          </a>
          <h3
            className={'font-size-18 font-weight-bold color-yellow font-prompt letter-spacing-004'}
          ></h3>
          <div className={'social-icons cf'}>
            <h3
              className={
                'font-size-18 font-weight-bold color-yellow font-prompt letter-spacing-004'
              }
            >
              {'NOUS CONTACTER'}
            </h3>
            <a className={'social-icon'} aria-disabled={'true'}>
              <i className={'fa-brands fa-x-twitter'}></i>
            </a>
            <a className={'social-icon'} aria-disabled={'true'}>
              <i className={'fa-brands fa-instagram'}></i>
            </a>
            <a className={'social-icon'} aria-disabled={'true'}>
              <i className={'fa-brands fa-facebook-f'}></i>
            </a>
            <a className={'social-icon'} aria-disabled={'true'}>
              <i className={'fa-brands fa-youtube'}></i>
            </a>
            <a className={'social-icon'} aria-disabled={'true'}>
              <i className={'fa-brands fa-linkedin-in'}></i>
            </a>
          </div>
          <a href={'/don'} className={'button'} rel={'noopener noreferrer'}>
            {'DONNER'}
          </a>
        </div>
        <div className={'bottom-footer-right'}>
          <div className={'menu-footer-left-container'}>
            <ul id={'menu-footer-left'} className={'menu'}>
              <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                <a href={'/association'}>{'SOS SMB'}</a>
                <ul className={'sub-menu'}>
                  <li className={'menu-item'}>
                    <a href={'/association#histoire'}>{'Notre histoire'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/association#equipe'}>{'Notre équipe'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/association#mission'}>{'Mission et valeurs'}</a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className={'menu-footer-middle-container'}>
            <ul id={'menu-footer-middle'} className={'menu'}>
              <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                <a href={'/programmes'}>{'Programmes'}</a>
                <ul className={'sub-menu'}>
                  <li className={'menu-item'}>
                    <a href={'/programmes#soutien'}>{'Nos interventions'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/programmes#publics'}>{'Publics concernés'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/programmes#faq'}>{'Questions fréquentes'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/ressources'}>{'S’informer'}</a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className={'menu-footer-right-container'}>
            <ul id={'menu-footer-right'} className={'menu'}>
              <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                <a href={'/contact'}>{'Agir avec nous'}</a>
                <ul className={'sub-menu'}>
                  <li className={'menu-item'}>
                    <a href={'/contact'}>{'Contact'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/contact?motif=benevolat'}>{'Bénévolat'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/contact?motif=partenariat'}>{'Partenariats'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/don'}>{'Faire un don'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/actualites'}>{'Actualités'}</a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
        <div id={'credits'}>
          <div className={'footer-right u-pull-right'}>
            {'Copyright © 2026 SOS SMB | '}
            <a href={'/confidentialite'}>{'Confidentialité'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
