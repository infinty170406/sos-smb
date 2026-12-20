import { Banniere, Texte, Grille, Invitation } from '../composants/Sections';
import { association } from '../contenus/associationSite';
import { Temoignages } from '../fonctionnalites/Temoignages';
import type { Contenus } from '../services/modeles';

export function Association({ donnees }: { donnees: Contenus }) {
  const { banniere, valeurs, invitation } = association;
  return (
    <>
      <Banniere
        image="communaute-03"
        position="center-left"
        titre={banniere.titre}
        intro={donnees.textes.association || banniere.texte}
      />
      {(['histoire', 'mission', 'vision', 'axes'] as const).map((id) => {
        const section = association[id];
        const [premier, ...suite] = section.titre.split(' ');
        return (
          <Texte
            key={id}
            id={id}
            compact={id === 'histoire'}
            large
            fond={id === 'mission' || id === 'axes' ? 'mint' : 'white'}
          >
            <h2>
              <span className="sm-heading">
                {premier} <span className="text-underline">{suite.join(' ')}</span>
              </span>
            </h2>
            {('textes' in section ? section.textes : [section.texte]).map((texte) => (
              <p key={texte}>
                <span className="font-glacial font-size-24">{texte}</span>
              </p>
            ))}
          </Texte>
        );
      })}
      <Grille
        id="valeurs"
        taille="five"
        titre={
          <h2>
            <span className="font-size-50 sm-heading">
              {valeurs.titre.split(' ')[0]}
              <br />
              <span className="text-underline">{valeurs.titre.split(' ')[1]}</span>
            </span>
          </h2>
        }
      >
        {valeurs.principes.map(({ nom, description }) => (
          <div className="single-column" key={nom}>
            <p>
              <span className="font-size-35 font-bebas">{nom}</span>
            </p>
            <p>{description}</p>
          </div>
        ))}
      </Grille>
      <section id="equipe" className="layout-section section-sos-team">
        <div className="block-sos-team">
          <div className="container container-medium">
            <h2>{association.equipe.titre}</h2>
            <div className="team-category leadership-category cf">
              {donnees.equipe.length === 0 && (
                <p>Les informations sur l’équipe seront publiées par l’association.</p>
              )}
              {donnees.equipe.map((membre) => (
                <div className="team-member" key={membre.nom}>
                  <img src={membre.image || '/images/profil-neutre.svg'} alt="" loading="lazy" />
                  <h3>{membre.nom}</h3>
                  <h4>{membre.fonction}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Invitation texte={invitation.texte}>
        <Temoignages temoignages={donnees.temoignages} />
      </Invitation>
    </>
  );
}
