import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ModelePage } from '../site/ModelePage';
import {
  contenus,
  categories,
  ressources,
  actualites,
  filtrerPublications,
  tempsLecture,
} from '../contenus/pagesPubliques';
import {
  telephones,
  appel,
  whatsapp,
  courriels,
  operateurs,
  reseaux,
} from '../contenus/association';
import {
  demonstration,
  envoyerMessage,
  modifierMention,
  proposerTemoignage,
} from '../services/api';
import type { Article, Membre, Photo, Temoignage } from '../services/modeles';
import type { SectionReference } from '../contenus/textesInterfaces';
import { choisirPhotographie, illustrationPublication } from '../contenus/photographies';

export type DonneesPubliques = {
  actualites: Article[];
  ressources: Article[];
  equipe: Membre[];
  galerie: Photo[];
  temoignages: Temoignage[];
  textes: Record<string, string>;
};
export const donneesInitiales: DonneesPubliques = { ...contenus, actualites, ressources };

const questions = [
  [
    'Comment demander un soutien ?',
    'Appelez le 670 069 084 ou le 691 301 464, ou écrivez sur WhatsApp. Vous pouvez simplement indiquer que vous souhaitez parler à quelqu’un.',
  ],
  [
    'Puis-je contacter SOS SMB pour un proche ?',
    'Oui. Expliquez votre demande sans partager de détails personnels inutiles. L’équipe pourra vous orienter.',
  ],
  [
    'Comment organiser un atelier ?',
    'Choisissez « Formation » dans le formulaire et indiquez le lieu, le public, le thème et vos disponibilités.',
  ],
  [
    'Comment devenir bénévole ?',
    'Choisissez « Bénévolat » et précisez vos compétences, votre ville et vos disponibilités.',
  ],
];

export function Questions() {
  return (
    <div className="tw:block">
      {questions.map(([question, reponse]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{reponse}</p>
        </details>
      ))}
    </div>
  );
}

export function Equipe({ equipe }: { equipe: Membre[] }) {
  if (!equipe.length)
    return <p>Les informations sur l’équipe seront publiées par l’association.</p>;
  return (
    <>
      {equipe.map((membre) => (
        <ModelePage
          key={membre.nom}
          contenu={{
            modele: 'carte-equipe',
            titres: [membre.nom, membre.fonction],
            visuel: membre.image || '/images/profil-neutre.svg',
            actions: [{ libelle: membre.nom, vers: '/association#equipe' }],
          }}
        />
      ))}
    </>
  );
}

export function Galerie({ galerie }: { galerie: Photo[] }) {
  if (!galerie.length) return <p>Les images de l’association seront publiées ici.</p>;
  return (
    <>
      {galerie.map((photo, i) => {
        const image = illustrationPublication(photo.image, photo.legende, i);
        return (
          <ModelePage
            key={i}
            contenu={{
              modele: 'carte-galerie',
              titres: [photo.legende],
              textes: [photo.legende],
              visuel: image,
            }}
            slots={{ 'image-galerie': <img src={image} alt={photo.legende} loading="lazy" /> }}
          />
        );
      })}
    </>
  );
}

const programmes = [
  [
    'Écoute et soutien',
    'Accompagner les personnes, les familles et les aidants.',
    '/programmes#soutien',
  ],
  ['Prévention', 'Sensibiliser les jeunes et les communautés.', '/programmes#prevention'],
  [
    'Formation',
    'Renforcer les capacités des professionnels et des acteurs locaux.',
    '/programmes#formation',
  ],
  ['Partenariats', 'Développer des actions avec les institutions.', '/programmes#partenariats'],
];
export function Carrousel() {
  const utilisations = new Map<string, number>();
  return (
    <>
      {programmes.map(([titre, texte, vers], index) => (
        <ModelePage
          key={titre}
          contenu={{
            modele: 'carte-carrousel',
            titres: [titre],
            textes: [texte],
            actions: [
              { libelle: 'En savoir plus', vers },
              { libelle: 'En savoir plus', vers },
            ],
            visuel: choisirPhotographie(titre + ' ' + texte, utilisations, index),
          }}
        />
      ))}
    </>
  );
}

export function Catalogue({
  type,
  donnees,
}: {
  type: 'actualites' | 'ressources';
  donnees: DonneesPubliques;
}) {
  const [params, definirParams] = useSearchParams();
  const recherche = params.get('recherche') || '';
  const categorie = params.get('categorie') || '';
  const liste = donnees[type];
  const choix = [
    ...new Set([...(type === 'ressources' ? categories : []), ...liste.map((p) => p.categorie)]),
  ];
  const resultats: Article[] = filtrerPublications(liste, recherche, categorie);
  const utilisations = new Map<string, number>();
  function changer(cle: string, valeur: string) {
    const suivants = new URLSearchParams(params);
    if (valeur) suivants.set(cle, valeur);
    else suivants.delete(cle);
    definirParams(suivants, { replace: true });
  }
  return (
    <>
      <div className="container container-medium sos-filtres tw:flex tw:flex-wrap">
        <label>
          Rechercher
          <input
            type="search"
            value={recherche}
            placeholder="Votre recherche"
            onChange={(e) => changer('recherche', e.target.value)}
          />
        </label>
        <label>
          Catégorie
          <select value={categorie} onChange={(e) => changer('categorie', e.target.value)}>
            <option value="">Toutes les catégories</option>
            {choix.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <p role="status">
          {resultats.length} résultat{resultats.length === 1 ? '' : 's'}
        </p>
      </div>
      <div className="all-posts archive-all-posts">
        {resultats.map((p, index) => {
          const vers = '/' + type + '/' + p.id;
          return (
            <ModelePage
              key={p.id}
              contenu={{
                modele: 'carte-article',
                titres: [p.titre],
                textes: [
                  p.resume +
                    (type === 'ressources' ? ' · ' + tempsLecture(p) + ' min de lecture' : ''),
                ],
                actions: [
                  { libelle: 'Lire la suite', vers },
                  { libelle: 'Lire la suite', vers },
                ],
                visuel:
                  p.image && !/^\/images\/(?:sos\/|groupe\.webp|ecoute\.webp)/.test(p.image)
                    ? p.image
                    : choisirPhotographie(p.titre + ' ' + p.categorie, utilisations, index),
              }}
            />
          );
        })}
      </div>
    </>
  );
}

export function PublicationActions({
  publication,
  type,
}: {
  publication: Article;
  type: 'actualites' | 'ressources';
}) {
  const cle = 'sos-mention-' + publication.id;
  const [aime, definirAime] = useState(() => {
    try {
      return localStorage.getItem(cle) === '1';
    } catch {
      return false;
    }
  });
  const [erreur, definirErreur] = useState('');
  async function changerMention() {
    try {
      if (!demonstration) await modifierMention(publication.id, !aime);
      try {
        localStorage.setItem(cle, aime ? '0' : '1');
      } catch {
        /* stockage indisponible */
      }
      definirAime(!aime);
      definirErreur('');
    } catch {
      definirErreur('La mention n’a pas pu être enregistrée.');
    }
  }
  return (
    <div className="container container-small tw:flex tw:flex-wrap tw:gap-4">
      {type === 'actualites' && (
        <button className="sos-bouton" type="button" aria-pressed={aime} onClick={changerMention}>
          {aime ? 'Je n’aime plus' : 'J’aime'}
        </button>
      )}
      {erreur && <p role="alert">{erreur}</p>}
      <Link className="button button-green" to={'/' + type}>
        Retour à la liste
      </Link>
    </div>
  );
}

export function Don() {
  const [montant, choisir] = useState(5000);
  const [copie, definirCopie] = useState('');
  const message = 'Bonjour SOS SMB, je souhaite faire un don de ' + montant + ' FCFA.';
  async function copier(numero: string) {
    try {
      await navigator.clipboard.writeText(numero);
      definirCopie('Numéro copié');
    } catch {
      definirCopie('Copiez le numéro affiché manuellement.');
    }
  }
  return (
    <div className="tw:block">
      <p>Choisissez un montant suggéré.</p>
      <div className="sos-choix">
        {[1000, 2500, 5000, 10000, 25000].map((m) => (
          <button
            type="button"
            className="sos-bouton"
            key={m}
            aria-pressed={montant === m}
            onClick={() => choisir(m)}
          >
            {m.toLocaleString('fr-FR')} FCFA
          </button>
        ))}
      </div>
      {operateurs.length ? (
        operateurs.map((op) => (
          <div key={op.nom}>
            <h3>{op.nom}</h3>
            <p>
              {op.beneficiaire} · {op.numero}
            </p>
            <button type="button" className="sos-bouton" onClick={() => copier(op.numero)}>
              Copier le numéro
            </button>
          </div>
        ))
      ) : (
        <p>Demandez les numéros officiels MTN ou Orange Money avant tout transfert.</p>
      )}
      <p role="status">{copie}</p>
      <a
        className="button button-green"
        href={whatsapp + '?text=' + encodeURIComponent(message)}
        target="_blank"
        rel="noreferrer"
      >
        Contacter sur WhatsApp
      </a>
    </div>
  );
}

const motifs = [
  ['aide', 'Demande d’aide'],
  ['information', 'Information'],
  ['benevolat', 'Bénévolat'],
  ['don', 'Don'],
  ['partenariat', 'Partenariat'],
  ['formation', 'Formation'],
  ['autre', 'Autre'],
];
export function Contact() {
  const [params] = useSearchParams();
  const motif = params.get('motif') || '';
  const [urgent, signaler] = useState(false);
  const [etat, definirEtat] = useState('');
  const [brouillon, definirBrouillon] = useState('');
  async function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const form = new FormData(formulaire);
    const lire = (cle: string) => String(form.get(cle) || '').trim();
    const message = {
      nom: lire('nom'),
      courriel: lire('courriel'),
      telephone: lire('telephone'),
      sujet: lire('sujet'),
      message: lire('message'),
      urgent,
      consentement: form.has('consentement'),
    };
    if (demonstration) {
      const corps = [
        message.message,
        '',
        'Nom : ' + message.nom,
        'E-mail : ' + message.courriel,
        'Téléphone : ' + message.telephone,
        'Demande urgente : ' + (urgent ? 'Oui' : 'Non'),
      ].join('\n');
      definirBrouillon(
        'mailto:' +
          courriels[0] +
          '?subject=' +
          encodeURIComponent(message.sujet) +
          '&body=' +
          encodeURIComponent(corps),
      );
      definirEtat('Votre brouillon est prêt. Ouvrez votre messagerie pour l’envoyer.');
      return;
    }
    definirEtat('Envoi en cours…');
    try {
      await envoyerMessage(message);
      definirEtat('Votre message a été envoyé.');
      formulaire.reset();
      signaler(false);
    } catch {
      definirEtat('L’envoi a échoué. Vous pouvez écrire directement à l’association.');
    }
  }
  return (
    <>
      <p>
        Pour une urgence immédiate, appelez le <a href={appel(telephones[0])}>{telephones[0]}</a> ou
        le <a href={appel(telephones[1])}>{telephones[1]}</a>.
      </p>
      <p>
        <a href={whatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </a>{' '}
        · <a href={'mailto:' + courriels[0]}>{courriels[0]}</a>
      </p>
      <form className="sos-formulaire" onSubmit={envoyer}>
        <label>
          Nom
          <input name="nom" required maxLength={90} autoComplete="name" />
        </label>
        <label>
          E-mail
          <input name="courriel" type="email" required maxLength={254} autoComplete="email" />
        </label>
        <label>
          Téléphone facultatif
          <input name="telephone" type="tel" maxLength={25} autoComplete="tel" />
        </label>
        <label>
          Sujet
          <select
            name="sujet"
            required
            defaultValue={motifs.some(([v]) => v === motif) ? motif : ''}
          >
            <option value="">Choisir un sujet</option>
            {motifs.map(([v, t]) => (
              <option key={v} value={v}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea name="message" required maxLength={3000} rows={5} />
        </label>
        <label className="sos-case">
          <input type="checkbox" checked={urgent} onChange={(e) => signaler(e.target.checked)} />{' '}
          Demande urgente
        </label>
        {urgent && (
          <p role="alert">
            Pour une aide urgente, appelez le <a href={appel(telephones[0])}>{telephones[0]}</a>.
          </p>
        )}
        <label className="sos-case">
          <input name="consentement" type="checkbox" required /> J’accepte l’utilisation de mes
          données selon la <Link to="/confidentialite">politique de confidentialité</Link>.
        </label>
        <button className="button button-green" type="submit">
          Préparer ou envoyer le message
        </button>
        <p role="status">{etat}</p>
        {brouillon && <a href={brouillon}>Ouvrir mon application e-mail</a>}
      </form>
    </>
  );
}

export function Reseaux() {
  return reseaux.length ? (
    <p>
      {reseaux.map(([nom, lien]) => (
        <a key={nom} href={lien} target="_blank" rel="noreferrer">
          {nom}{' '}
        </a>
      ))}
    </p>
  ) : null;
}

export function Temoignages({ temoignages }: { temoignages: Temoignage[] }) {
  const [etat, definirEtat] = useState('');
  const [brouillon, definirBrouillon] = useState('');
  async function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const valeurs = new FormData(formulaire);
    const temoignage = {
      auteur: String(valeurs.get('auteur') || '').trim(),
      texte: String(valeurs.get('texte') || '').trim(),
      consentement: valeurs.has('consentement'),
    };
    if (demonstration) {
      definirBrouillon(
        'mailto:' +
          courriels[0] +
          '?subject=' +
          encodeURIComponent('Proposition de témoignage') +
          '&body=' +
          encodeURIComponent(temoignage.auteur + '\n\n' + temoignage.texte),
      );
      definirEtat('Votre brouillon est prêt. Ouvrez votre messagerie pour l’envoyer.');
      return;
    }
    try {
      await proposerTemoignage(temoignage);
      definirEtat('Votre témoignage a été transmis pour validation.');
      formulaire.reset();
    } catch {
      definirEtat('L’envoi a échoué. Vous pouvez écrire directement à l’association.');
    }
  }
  return (
    <>
      {temoignages.map((t, i) => (
        <blockquote key={i}>
          <p>{t.texte}</p>
          <cite>{t.auteur}</cite>
        </blockquote>
      ))}
      <details>
        <summary>Proposer un témoignage</summary>
        <p>
          Les témoignages sont examinés par l’équipe avant publication. Vous pouvez utiliser un
          pseudonyme.
        </p>
        <form className="sos-formulaire" onSubmit={envoyer}>
          <label>
            Nom ou pseudonyme
            <input name="auteur" required maxLength={70} />
          </label>
          <label>
            Votre témoignage
            <textarea name="texte" required rows={5} maxLength={2000} />
          </label>
          <label className="sos-case">
            <input type="checkbox" name="consentement" required /> J’accepte que ce texte soit
            examiné en vue d’une publication.
          </label>
          <button className="button button-green" type="submit">
            Préparer ou transmettre
          </button>
          <p role="status">{etat}</p>
          {brouillon && <a href={brouillon}>Ouvrir mon application e-mail</a>}
        </form>
      </details>
    </>
  );
}

export function sectionTemoignages(): SectionReference {
  return {
    modele: 'about-6',
    textes: ['Les témoignages sont proposés à l’association pour validation.'],
    actions: [{ libelle: 'Nous contacter', vers: '/contact' }],
  };
}
