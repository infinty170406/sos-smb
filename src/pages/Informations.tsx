import { Link } from 'react-router-dom';
import { Texte } from '../composants/Sections';
import { legal } from '../contenus/legalSite';
import { confidentialite } from '../contenus/confidentialiteSite';
import { courriels } from '../contenus/association';
import { demonstration } from '../services/api';

export function Informations({ prive = false, intro }: { prive?: boolean; intro?: string }) {
  const document = prive ? confidentialite.politique : legal.mentions;
  return (
    <Texte compact>
      <h1>{document.titre}</h1>
      <p>{intro || document.intro}</p>
      {document.sections.map(({ titre, paragraphes }) => (
        <div key={titre}>
          <h2 className="sous-titre-legal">{titre}</h2>
          {paragraphes.map((t) => (
            <p key={t}>{t.replace('sos.smb5@gmail.com', courriels[0])}</p>
          ))}
        </div>
      ))}
      {prive ? (
        <>
          <h2 className="sous-titre-legal">Messages et témoignages</h2>
          <p>
            {demonstration
              ? 'Le site prépare un brouillon. L’envoi se fait dans votre application de messagerie.'
              : 'Votre demande est transmise au serveur de l’association après votre confirmation.'}{' '}
            Les témoignages sont examinés avant toute publication.
          </p>
          <p>
            Les mentions « J’aime » sont mémorisées dans ce navigateur. Vous pouvez les retirer
            depuis chaque article ou effacer les données du site.
          </p>
        </>
      ) : (
        <p>
          <Link to="/confidentialite">Politique de confidentialité</Link>
        </p>
      )}
      <a className="button button-green" href={'mailto:' + courriels[0]}>
        Contacter SOS SMB
      </a>
    </Texte>
  );
}
