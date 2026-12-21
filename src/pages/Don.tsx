import { Link } from 'react-router-dom';
import { Banniere, Colonnes, Texte, Invitation } from '../composants/Sections';
import { Montants } from '../fonctionnalites/Montants';
import { don } from '../contenus/donSite';

export function Don({ intro }: { intro?: string }) {
  const { banniere, invitation, montants, recu, transparence, questions } = don;
  return (
    <>
      <Banniere
        image="communaute-08"
        titre={banniere.titre}
        intro={intro || banniere.texte}
        position="top-right"
        decor="aucun"
      />
      <Invitation texte={invitation.texte} vers="#montants" action="Choisir un montant" />
      <Colonnes
        id="montants"
        format="paycheck-donation two-even-columns"
        gauche={
          <>
            <h2>{montants.titre}</h2>
            <p>{montants.texte}</p>
          </>
        }
      >
        <Montants />
      </Colonnes>
      <Texte large fond="yellow">
        <p>
          <strong className="font-size-25">{recu.texte}</strong>
        </p>
      </Texte>
      <Texte large fond="sos" id="transparence">
        <h2>
          <span className="font-bebas font-size-35 color-white">{transparence.titre}</span>
        </h2>
        <p>{transparence.intro}</p>
        {transparence.actions.map(({ nom, description }) => (
          <div key={nom}>
            <h3>
              <span className="font-bebas font-size-35 color-white">{nom}</span>
            </h3>
            <p>{description}</p>
          </div>
        ))}
        <ul>
          {transparence.suivi.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Texte>
      <Texte compact fond="mint">
        <p className="font-size-18">{questions.textes[0]}</p>
        <p>
          <strong>{questions.textes[1]}</strong>
        </p>
        <Link className="button button-green" to="/contact?motif=don">
          Poser une question
        </Link>
      </Texte>
    </>
  );
}
