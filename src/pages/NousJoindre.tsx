import { Texte, Grille } from '../composants/Sections';
import { contact } from '../contenus/contactSite';
import { coordonneesLocales, appel, reseaux } from '../contenus/association';
import { Contact } from '../fonctionnalites/Contact';
import type { Contenus } from '../services/modeles';
import { useSearchParams } from 'react-router-dom';

export function NousJoindre({ donnees }: { donnees: Contenus }) {
  const [params] = useSearchParams();
  const coordonnees = donnees.coordonnees || coordonneesLocales;
  const { telephones, courriels, whatsapp, adresse } = coordonnees;
  const { contacts, banniere } = contact;
  return (
    <>
      <Texte compact fond="mint">
        <h1>
          <span className="font-size-70 color-forest">{banniere.titre}</span>
        </h1>
        {donnees.textes.contact && <p>{donnees.textes.contact}</p>}
      </Texte>
      <Texte compact>
        <Contact key={params.get('motif') || ''} coordonnees={coordonnees} />
      </Texte>
      <Grille
        taille="four"
        titre={
          <>
            <h2 className="color-green">{contacts.titre}</h2>
            <p>{contacts.intro}</p>
          </>
        }
      >
        {[
          {
            titre: 'Urgence',
            contenu: (
              <>
                {telephones.map((t) => (
                  <p key={t}>
                    <a href={appel(t)}>{t}</a>
                  </p>
                ))}
                <p>{contacts.urgence}</p>
              </>
            ),
          },
          {
            titre: 'WhatsApp',
            contenu: (
              <p>
                <a href={whatsapp} target="_blank" rel="noreferrer">
                  Écrire à SOS SMB
                </a>
              </p>
            ),
          },
          {
            titre: 'E-mail',
            contenu: courriels.map((c) => (
              <p key={c}>
                <a href={'mailto:' + c}>{c}</a>
              </p>
            )),
          },
          {
            titre: 'Localisation',
            contenu: (
              <>
                <p>{adresse}</p>
                <p>{contacts.rendezVous}</p>
              </>
            ),
          },
        ].map(({ titre, contenu }) => (
          <div key={titre} className="single-column tw:wrap-anywhere">
            <div className="column-header">
              <h3 className="color-green">{titre}</h3>
            </div>
            {contenu}
          </div>
        ))}
      </Grille>
      {reseaux.length > 0 && (
        <div className="container container-small">
          {reseaux.map(([nom, lien]) => (
            <a key={nom} href={lien} target="_blank" rel="noreferrer">
              {nom}{' '}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
