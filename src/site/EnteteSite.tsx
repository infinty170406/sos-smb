import type { MouseEvent, KeyboardEvent } from 'react';
export function EnteteSite({
  ouvert,
  basculer,
  sousMenu,
  definirSousMenu,
}: {
  ouvert: boolean;
  basculer: (ouvert: boolean) => void;
  sousMenu: string | null;
  definirSousMenu: (id: string | null) => void;
}) {
  function clic(e: MouseEvent<HTMLElement>) {
    const cible = e.target instanceof Element ? e.target.closest('a') : null;
    if (!cible) return;
    if (cible.id === 'slideout-trigger' || cible.id === 'nav-close') {
      e.preventDefault();
      basculer(cible.id === 'slideout-trigger' ? !ouvert : false);
      definirSousMenu(null);
      return;
    }
    const id = cible.getAttribute('aria-controls');
    if (id?.startsWith('sos-menu-')) {
      e.preventDefault();
      definirSousMenu(sousMenu === id ? null : id);
      return;
    }
    basculer(false);
    definirSousMenu(null);
  }
  function clavier(e: KeyboardEvent<HTMLElement>) {
    if (e.key === 'Escape') {
      basculer(false);
      definirSousMenu(null);
    }
    if (
      e.key === ' ' &&
      e.target instanceof HTMLAnchorElement &&
      e.target.getAttribute('role') === 'button'
    ) {
      e.preventDefault();
      e.target.click();
    }
  }
  return (
    <header
      onClick={clic}
      onKeyDown={clavier}
      data-ouvert={ouvert ? 'oui' : 'non'}
      data-sous-menu={sousMenu || ''}
      className={'site-header'}
    >
      <a href={'#main'} className={'button screen-reader-text button-primary'}>
        {'Aller au contenu'}
      </a>
      <div id={'header-wrapper'}>
        <div className={'header-inner container scroll'}>
          <a href={'/'} aria-label={'SOS SMB — Accueil'}>
            <img
              className={'logo logo-sos'}
              src={'/images/logo.jpeg'}
              alt={'SOS Santé Mentale et Bien-Être pour Tous'}
            />
          </a>
          <div id={'linkbar'} className={'nav-bar'}>
            <nav id={'menu'} className={'nav-menu'} role={'navigation'}>
              <ul className={'nav-list'}>
                <li className={'menu-item'}>
                  <a href={'/'}>{'Accueil'}</a>
                </li>
                <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                  <a
                    href={'#'}
                    role={'button'}
                    aria-controls={'sos-menu-bureau-association'}
                    aria-expanded={sousMenu === 'sos-menu-bureau-association'}
                  >
                    {'Qui sommes-nous'}
                  </a>
                  <ul className={'sub-menu'} id={'sos-menu-bureau-association'}>
                    <li className={'menu-item'}>
                      <a href={'/association#histoire'}>{'Notre histoire'}</a>
                    </li>
                    <li className={'menu-item'}>
                      <a href={'/association#mission'}>{'Mission, vision et valeurs'}</a>
                    </li>
                    <li className={'menu-item'}>
                      <a href={'/association#equipe'}>{'Notre équipe'}</a>
                    </li>
                  </ul>
                </li>
                <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                  <a
                    href={'#'}
                    role={'button'}
                    aria-controls={'sos-menu-bureau-programmes'}
                    aria-expanded={sousMenu === 'sos-menu-bureau-programmes'}
                  >
                    {'Programmes'}
                  </a>
                  <ul className={'sub-menu'} id={'sos-menu-bureau-programmes'}>
                    <li className={'menu-item'}>
                      <a href={'/programmes#soutien'}>{'Nos interventions'}</a>
                    </li>
                    <li className={'menu-item'}>
                      <a href={'/programmes#publics'}>{'Publics concernés'}</a>
                    </li>
                    <li className={'menu-item'}>
                      <a href={'/programmes#partenariats'}>{'Partenariats'}</a>
                    </li>
                    <li className={'menu-item'}>
                      <a href={'/programmes#faq'}>{'Questions fréquentes'}</a>
                    </li>
                  </ul>
                </li>
                <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                  <a
                    href={'#'}
                    role={'button'}
                    aria-controls={'sos-menu-bureau-actualites'}
                    aria-expanded={sousMenu === 'sos-menu-bureau-actualites'}
                  >
                    {'Actualités'}
                  </a>
                  <ul className={'sub-menu'} id={'sos-menu-bureau-actualites'}>
                    <li className={'menu-item'}>
                      <a href={'/actualites'}>{'Articles et événements'}</a>
                    </li>
                    <li className={'menu-item'}>
                      <a href={'/actualites#galerie'}>{'Galerie'}</a>
                    </li>
                  </ul>
                </li>
                <li className={'menu-item'}>
                  <a href={'/ressources'}>{'S’informer'}</a>
                </li>
                <li className={'menu-item'}>
                  <a href={'/contact'}>{'Contact'}</a>
                </li>
                <li className={'menu-item highlight'}>
                  <a href={'/don'}>{'Faire un don'}</a>
                </li>
              </ul>
            </nav>
            <a
              href={'#'}
              id={'slideout-trigger'}
              aria-expanded={ouvert}
              aria-controls={'slideout-menu'}
            >
              <div id={'slideout-bar'}></div>
              <span className={'visually-hidden'}>{'MENU'}</span>
            </a>
          </div>
        </div>
      </div>
      <div id={'slideout-menu'} aria-hidden={!ouvert}>
        <nav id={'slideout-nav'}>
          <a href={'/'} className={'footer-logo-link'} aria-label={'SOS SMB — Accueil'}>
            <img
              src={'/images/logo.jpeg'}
              alt={'SOS Santé Mentale et Bien-Être pour Tous'}
              className={'footer-logo logo-sos'}
            />
          </a>
          <div className={'menu-primary-container'}>
            <ul id={'menu-primary-1'} className={'menu'}>
              <li className={'menu-item'}>
                <a href={'/'}>{'Accueil'}</a>
              </li>
              <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                <a
                  href={'#'}
                  role={'button'}
                  aria-controls={'sos-menu-mobile-association'}
                  aria-expanded={sousMenu === 'sos-menu-mobile-association'}
                >
                  {'Qui sommes-nous'}
                </a>
                <ul className={'sub-menu'} id={'sos-menu-mobile-association'}>
                  <li className={'menu-item'}>
                    <a href={'/association#histoire'}>{'Notre histoire'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/association#mission'}>{'Mission, vision et valeurs'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/association#equipe'}>{'Notre équipe'}</a>
                  </li>
                </ul>
              </li>
              <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                <a
                  href={'#'}
                  role={'button'}
                  aria-controls={'sos-menu-mobile-programmes'}
                  aria-expanded={sousMenu === 'sos-menu-mobile-programmes'}
                >
                  {'Programmes'}
                </a>
                <ul className={'sub-menu'} id={'sos-menu-mobile-programmes'}>
                  <li className={'menu-item'}>
                    <a href={'/programmes#soutien'}>{'Nos interventions'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/programmes#publics'}>{'Publics concernés'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/programmes#partenariats'}>{'Partenariats'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/programmes#faq'}>{'Questions fréquentes'}</a>
                  </li>
                </ul>
              </li>
              <li className={'menu-item menu-item-has-children parent-menu-item-has-children'}>
                <a
                  href={'#'}
                  role={'button'}
                  aria-controls={'sos-menu-mobile-actualites'}
                  aria-expanded={sousMenu === 'sos-menu-mobile-actualites'}
                >
                  {'Actualités'}
                </a>
                <ul className={'sub-menu'} id={'sos-menu-mobile-actualites'}>
                  <li className={'menu-item'}>
                    <a href={'/actualites'}>{'Articles et événements'}</a>
                  </li>
                  <li className={'menu-item'}>
                    <a href={'/actualites#galerie'}>{'Galerie'}</a>
                  </li>
                </ul>
              </li>
              <li className={'menu-item'}>
                <a href={'/ressources'}>{'S’informer'}</a>
              </li>
              <li className={'menu-item'}>
                <a href={'/contact'}>{'Contact'}</a>
              </li>
              <li className={'menu-item highlight'}>
                <a href={'/don'}>{'Faire un don'}</a>
              </li>
            </ul>
          </div>
          <div className={'header-donate-wrap'}>
            <a href={'/don'} className={'button'}>
              {'Faire un don'}
            </a>
          </div>
          <div className={'social-icons cf'}>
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
          <a href={'#'} id={'nav-close'}>
            <div className={'close-lines1'}></div>
            <div className={'close-lines2'}></div>
            <span className={'visually-hidden'}>{'FERMER'}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
