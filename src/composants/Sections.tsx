import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import ornement from '../assets/ornement-droit.svg';

export function Banniere({
  id,
  titre,
  image,
  intro,
  position = 'center',
  secondaire = false,
  decor = 'right',
}: {
  id?: string;
  titre: string;
  image: 'communaute-03' | 'ecoute-03' | 'formation-10' | 'formation-04' | 'communaute-08';
  intro?: string;
  position?: string;
  secondaire?: boolean;
  decor?: 'right' | 'left' | 'aucun';
}) {
  const Titre = secondaire ? 'h2' : 'h1';
  return (
    <section id={id} className="layout-section section-sos-hero">
      <div
        className={
          'block-sos-hero text-left tw:bg-cover tw:bg-center background-position-' +
          position +
          ' photo-' +
          image
        }
      >
        <div className="container container-medium">
          <div className="main-text">
            <Titre className="titre-banniere">
              <span className="color-white font-size-70">{titre}</span>
            </Titre>
            {intro && (
              <p>
                <strong className="color-white font-size-25">{intro}</strong>
              </p>
            )}
          </div>
        </div>
        {decor !== 'aucun' && <img src={ornement} className={decor + '-flourish'} alt="" />}
        <div className="hero-gradient-wrap" />
      </div>
    </section>
  );
}

export function Texte({
  id,
  children,
  fond = 'white',
  compact = false,
  large = false,
}: {
  id?: string;
  children: ReactNode;
  fond?: 'white' | 'mint' | 'sos' | 'yellow';
  compact?: boolean;
  large?: boolean;
}) {
  return (
    <section id={id} className="layout-section section-sos-single-column">
      <div
        className={[
          'block-sos-single-column',
          'bg-' + fond,
          compact ? 'column-padding-small' : 'column-padding-regular',
          fond === 'sos' ? 'color-white' : '',
        ].join(' ')}
      >
        <div className={'container container-small' + (large ? ' container-medium' : '')}>
          {children}
        </div>
      </div>
    </section>
  );
}

export function Colonnes({
  id,
  gauche,
  children,
  format = 'two-columns-text',
}: {
  id?: string;
  gauche: ReactNode;
  children: ReactNode;
  format?:
    'two-columns-text' | 'fifty-fifty' | 'paycheck-donation two-even-columns' | 'text-and-button';
}) {
  const fond = format === 'fifty-fifty' ? ' bg-white' : '';
  return (
    <section id={id} className="layout-section section-sos-two-column">
      <div className={'cf block-sos-two-column ' + format}>
        <div className={format === 'text-and-button' ? 'container' : 'container container-medium'}>
          <div className={'left-column' + fond}>
            <div className="left-column-content">{gauche}</div>
          </div>
          <div className={'right-column' + fond}>
            <div className="right-column-content">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Invitation({
  id,
  texte,
  vers = '/contact',
  action = 'Nous contacter',
  children,
}: {
  id?: string;
  texte: string;
  vers?: string;
  action?: string;
  children?: ReactNode;
}) {
  return (
    <Colonnes format="text-and-button" id={id} gauche={<p>{texte}</p>}>
      <Link className="button button-green" to={vers}>
        {action}
      </Link>
      {children}
    </Colonnes>
  );
}

export function Grille({
  titre,
  id,
  children,
  taille,
  vert = false,
}: {
  id?: string;
  titre: ReactNode;
  children: ReactNode;
  taille: 'two' | 'three' | 'four' | 'five';
  vert?: boolean;
}) {
  return (
    <section id={id} className="layout-section section-sos-divided-columns">
      <div
        className={
          'block-sos-divided-columns ' +
          (vert ? 'bg-sos divider-color-bg-white' : 'bg-white divider-color-bg-yellow')
        }
      >
        <div className="container container-medium">
          <div className="content-above-columns">{titre}</div>
          <div className={'divided-columns ' + taille + '-columns carousel-no'}>{children}</div>
        </div>
      </div>
    </section>
  );
}
