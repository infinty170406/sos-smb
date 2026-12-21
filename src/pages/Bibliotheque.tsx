import { Banniere, Colonnes, Grille, Invitation, Texte } from '../composants/Sections';
import { ressources } from '../contenus/ressourcesSite';
import { illustrationPublication } from '../contenus/photographies';
import { Catalogue } from '../fonctionnalites/Catalogue';
import type { Contenus } from '../services/modeles';

export function Ressources({ donnees }: { donnees: Contenus }) {
  const { banniere, comprendre, prevention, invitation, bibliotheque } = ressources;
  const { titres, textes } = bibliotheque;
  return (
    <>
      <Banniere
        image="formation-04"
        titre={banniere.titre}
        position="bottom-right"
        intro={donnees.textes.ressources}
      />
      <Colonnes
        gauche={
          <>
            <p>
              <strong className="font-size-25 color-green">{comprendre.surtitre}</strong>
            </p>
            <p>
              <span className="sm-heading">{comprendre.titre}</span>
            </p>
          </>
        }
      >
        {comprendre.textes.map((t) => (
          <p key={t}>
            <strong>{t}</strong>
          </p>
        ))}
      </Colonnes>
      <Grille
        taille="two"
        titre={
          <h2>
            <span className="font-size-50 color-green">{prevention.titre}</span>
          </h2>
        }
      >
        {prevention.textes.map((t, i) => (
          <div className="single-column" key={t}>
            <img
              src={i === 0 ? '/images/pexels/ecoute-07.webp' : '/images/pexels/formation-02.webp'}
              alt=""
              loading="lazy"
            />
            <p>
              <strong className="color-green">{t}</strong>
            </p>
          </div>
        ))}
      </Grille>
      <Invitation texte={invitation.texte} />
      <Grille
        taille="three"
        vert
        titre={
          <h2>
            <span className="color-white font-size-70">{textes[0]}</span>
          </h2>
        }
      >
        {[
          [titres[0], textes[1]],
          [titres[1], textes[2]],
          [textes[3], textes[4]],
        ].map(([titre, texte]) => (
          <div key={titre} className="single-column">
            <div className="column-header">
              <h3 className="titre-affiche">
                <span className="color-white font-size-70">{titre}</span>
              </h3>
            </div>
            <p className="color-white">{texte}</p>
          </div>
        ))}
      </Grille>
      <h2 className="archive-header">{titres[0]}</h2>
      <div className="container container-medium cf">
        <Catalogue type="ressources" donnees={donnees} />
      </div>
    </>
  );
}
export function Actualites({ donnees }: { donnees: Contenus }) {
  return (
    <>
      <h1 className="archive-header">Actualités</h1>
      <div className="container container-medium cf">
        <Catalogue type="actualites" donnees={donnees} />
      </div>
      <Texte id="galerie" compact large>
        <h2>
          <span className="sm-heading">Galerie</span>
        </h2>
        <p>
          <span className="font-glacial font-size-24">
            Illustrations et images publiées par SOS SMB.
          </span>
        </p>
      </Texte>
      <section className="layout-section section-sos-multimedia">
        <div className="block-sos-multimedia">
          <div className="container container-medium">
            <div className="multimedia-container cf">
              {!donnees.galerie.length && <p>Les images de l’association seront publiées ici.</p>}
              {donnees.galerie.map(({ legende, image }, i) => (
                <div className="single-multimedia" key={image + legende}>
                  <h2>{legende}</h2>
                  <div className="photo-galerie">
                    <img src={illustrationPublication(image, legende, i)} alt="" loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
