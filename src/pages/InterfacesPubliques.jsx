import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { contenus, categories, ressources, actualites, filtrerPublications, tempsLecture } from '../contenus/pagesPubliques';
import { telephones, appel, whatsapp, courriels, operateurs, reseaux } from '../contenus/association';
import { chargerContenus, demonstration, envoyerMessage, modifierMention, proposerTemoignage } from '../services/api';
import '../styles/interfaces-publiques.css';

const titres = {
  '/association': 'Qui sommes-nous',
  '/programmes': 'Nos programmes',
  '/actualites': 'Actualités',
  '/ressources': 'S’informer',
  '/don': 'Faire un don',
  '/contact': 'Contact',
  '/mentions-legales': 'Mentions légales',
  '/confidentialite': 'Politique de confidentialité',
};

function LienAction({ vers, children }) {
  return <Link className="button button-green sos-action" to={vers}>{children}</Link>;
}

function Introduction({ titre, introduction, rubrique }) {
  return (
    <section className="layout-section section-strongminds-two-column sos-introduction">
      <div className="cf block-strongminds-two-column two-columns-text">
        <div className="container container-medium sos-introduction-interieure">
          <div className="left-column">
            <p className="sos-rubrique">{rubrique || 'SOS SMB'}</p>
            <h1>{titre}</h1>
          </div>
          <div className="right-column">
            <div className="right-column-content"><p>{introduction}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Section({ id, titre, children, accent = false }) {
  return (
    <section id={id} className={'layout-section section-strongminds-two-column sos-section' + (accent ? ' sos-section-accent' : '')}>
      <div className="cf block-strongminds-two-column two-columns-text">
        <div className="container container-medium sos-section-interieure">
          <div className="left-column"><h2>{titre}</h2></div>
          <div className="right-column"><div className="right-column-content">{children}</div></div>
        </div>
      </div>
    </section>
  );
}

function Association({ donnees }) {
  return <>
    <Introduction titre={titres['/association']} introduction={donnees.textes.association || "SOS Santé Mentale et Bien-Être pour Tous est une association camerounaise engagée dans l’écoute, la prévention et l’accompagnement psychologique."} />
    <Section id="histoire" titre="Notre histoire">
      <p>En mai 2020, une randonnée au mont Eloumden, à Yaoundé, a réuni un groupe de jeunes autour de questions de stress et de bien-être. À l’initiative de F. Kloran Sardou Ukpong, alors étudiant en psychologie, cette rencontre a donné naissance à SOS SMB.</p>
      <p>Depuis, l’association mobilise les personnes et les communautés autour de la santé mentale.</p>
    </Section>
    <Section id="mission" titre="Notre mission" accent>
      <p>Offrir aux personnes et aux communautés un soutien psychologique et émotionnel, ainsi que des possibilités d’éducation et de formation. SOS SMB favorise aussi l’intégration de la santé mentale dans les questions de développement.</p>
    </Section>
    <Section id="vision" titre="Notre vision">
      <p>Construire une société inclusive et solidaire où la santé mentale est reconnue comme un droit pour tous. Chaque personne doit pouvoir accéder à l’écoute, à l’éducation et à l’accompagnement sans stigmatisation.</p>
    </Section>
    <Section id="valeurs" titre="Nos valeurs" accent>
      <ul className="sos-liste">{['Empathie', 'Confidentialité', 'Bienveillance', 'Inclusion', 'Respect', 'Engagement', 'Solidarité', 'Égalité', 'Intégrité', 'Diversité'].map(v => <li key={v}>{v}</li>)}</ul>
    </Section>
    <Section id="axes" titre="Nos axes d’intervention">
      <p>Traumatisme et résilience, dépression, anxiété, gestion du stress et des émotions, prévention du suicide, addictions et lutte contre la stigmatisation.</p>
      <p>Nos actions abordent également la santé mentale des jeunes, en milieu scolaire et au travail, les relations interpersonnelles, la santé maternelle et néonatale, ainsi que la santé sexuelle et reproductive et les questions liées aux IST et au VIH.</p>
      <p>Nous nous intéressons aussi au handicap, à l’inclusion, à la migration, au vieillissement, au bien-être numérique, au changement climatique et aux droits et politiques en santé mentale.</p>
      <LienAction vers="/programmes">Découvrir nos programmes</LienAction>
    </Section>
    <Section id="equipe" titre="Notre équipe" accent>
      {donnees.equipe.length ? donnees.equipe.map(m => <div key={m.nom}><h3>{m.nom}</h3><p>{m.fonction}</p></div>) : <p>Les informations sur l’équipe seront publiées par l’association.</p>}
      <LienAction vers="/contact?motif=partenariat">Contacter l’association</LienAction>
    </Section>
    <Temoignages donnees={donnees} />
  </>;
}

function Temoignages({ donnees }) {
  const [etat, definirEtat] = useState('');
  const [brouillon, definirBrouillon] = useState('');
  async function envoyer(event) {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const valeurs = new FormData(formulaire);
    const temoignage = {
      auteur: String(valeurs.get('auteur') || '').trim(),
      texte: String(valeurs.get('texte') || '').trim(),
      consentement: valeurs.has('consentement'),
    };
    if (demonstration) {
      definirBrouillon('mailto:' + courriels[0] + '?subject=' + encodeURIComponent('Proposition de témoignage') + '&body=' + encodeURIComponent(temoignage.auteur + '\n\n' + temoignage.texte));
      definirEtat('Votre brouillon est prêt. Ouvrez votre messagerie pour l’envoyer.');
      return;
    }
    definirEtat('Envoi en cours…');
    try {
      await proposerTemoignage(temoignage);
      definirEtat('Votre témoignage a été transmis pour validation.');
      formulaire.reset();
    } catch { definirEtat('L’envoi a échoué. Vous pouvez écrire directement à l’association.'); }
  }
  return <Section id="temoignages" titre="Témoignages" accent>
    {donnees.temoignages.map((t, i) => <blockquote key={i}><p>{t.texte}</p><cite>{t.auteur}</cite></blockquote>)}
    <details>
      <summary>Proposer un témoignage</summary>
      <p>Les témoignages sont examinés par l’équipe avant toute publication. Vous pouvez utiliser un pseudonyme.</p>
      <form className="sos-formulaire" onSubmit={envoyer}>
        <label>Nom ou pseudonyme<input name="auteur" required maxLength={70} /></label>
        <label>Votre témoignage<textarea name="texte" required rows={5} maxLength={2000} /></label>
        <label className="sos-case"><input type="checkbox" name="consentement" required /> J’accepte que ce texte soit examiné en vue d’une publication.</label>
        <button type="submit" className="sos-bouton">Préparer ou transmettre</button>
        <p role="status">{etat}</p>
        {brouillon && <a href={brouillon}>Ouvrir mon application e-mail</a>}
      </form>
    </details>
  </Section>;
}

const programmes = [
  ['soutien', 'Écoute et soutien psychologique', 'Écouter les personnes en difficulté, les proches et les aidants. Selon les besoins, l’équipe peut proposer un accompagnement ou une orientation vers un professionnel adapté.'],
  ['prevention', 'Sensibilisation et prévention', 'Des échanges et des ressources pour comprendre les difficultés psychologiques, prévenir la stigmatisation et mieux connaître les possibilités de soutien.'],
  ['formation', 'Formation et renforcement des capacités', 'Des ateliers, conférences et rencontres pour les jeunes, les établissements scolaires, les professionnels et les communautés.'],
  ['communautes', 'Actions communautaires', 'Mobiliser les communautés, les foyers et les centres d’accueil autour du bien-être des personnes vulnérables et des groupes exposés à la discrimination.'],
  ['partenariats', 'Partenariats et collaborations', 'Travailler avec les institutions, les professionnels et les organisations pour développer des actions adaptées aux besoins des publics.'],
  ['plaidoyer', 'Recherche et plaidoyer', 'Favoriser la prise en compte de la santé mentale dans les politiques de santé, d’éducation, d’inclusion et de développement.'],
];

const questions = [
  ['Comment demander un soutien ?', 'Appelez l’un des numéros de l’association ou écrivez sur WhatsApp. Vous pouvez simplement indiquer que vous souhaitez parler à quelqu’un.'],
  ['Puis-je contacter SOS SMB pour un proche ?', 'Oui. Expliquez votre demande sans partager de détails personnels inutiles. L’équipe pourra vous orienter sur les démarches possibles.'],
  ['Comment organiser un atelier ?', 'Choisissez « Formation » dans le formulaire de contact et indiquez le lieu, le public, le thème et vos disponibilités.'],
  ['Comment devenir bénévole ?', 'Choisissez « Bénévolat » dans le formulaire et précisez vos compétences, votre ville et vos disponibilités.'],
];

function Programmes({ donnees }) {
  return <>
    <Introduction titre={titres['/programmes']} introduction={donnees.textes.programmes || "Des services d’écoute, de prévention, de formation et d’orientation pour les personnes et les communautés."} />
    {programmes.map(([id, titre, texte], i) => <Section key={id} id={id} titre={titre} accent={i % 2 === 1}>
      <p>{texte}</p><LienAction vers={'/contact?motif=' + (id === 'formation' ? 'formation' : id === 'partenariats' ? 'partenariat' : 'aide')}>Nous contacter</LienAction>
    </Section>)}
    <Section id="publics" titre="Les publics concernés">
      <p>Enfants, adolescents, jeunes, adultes et personnes âgées, familles et aidants, personnes vulnérables ou en situation de handicap, milieux scolaires, universitaires et professionnels.</p>
    </Section>
    <Section id="etapes" titre="Comment nous contacter" accent>
      <ol><li>Choisissez le téléphone, WhatsApp ou le formulaire de contact.</li><li>Indiquez le type de soutien ou d’information recherché.</li><li>Échangez avec l’équipe sur les possibilités d’accompagnement.</li></ol>
      <LienAction vers="/contact">Accéder au contact</LienAction>
    </Section>
    <Section id="faq" titre="Questions fréquentes">
      {questions.map(([q, r]) => <details key={q}><summary>{q}</summary><p>{r}</p></details>)}
    </Section>
  </>;
}

function Catalogue({ type, donnees }) {
  const estRessource = type === 'ressources';
  const liste = donnees[type];
  const [params, definirParams] = useSearchParams();
  const recherche = params.get('recherche') || '';
  const categorie = params.get('categorie') || '';
  const choix = estRessource ? [...new Set([...categories, ...liste.map(p => p.categorie)])] : [...new Set(liste.map(p => p.categorie))];
  const resultats = filtrerPublications(liste, recherche, categorie);
  function changer(cle, valeur) {
    const suivants = new URLSearchParams(params);
    if (valeur) suivants.set(cle, valeur); else suivants.delete(cle);
    definirParams(suivants, { replace: true });
  }
  return <>
    <Introduction titre={estRessource ? titres['/ressources'] : titres['/actualites']} introduction={estRessource
      ? 'Articles, guides et outils pour mieux comprendre la santé mentale, prévenir les difficultés et soutenir les personnes autour de soi.'
      : 'Retrouvez les nouvelles, les informations et les actions de SOS SMB auprès des personnes et des communautés.'} />
    <section className="sos-catalogue container container-medium">
      <h2>{estRessource ? 'Bibliothèque de ressources' : 'Articles et événements'}</h2>
      <div className="sos-filtres">
        <label>Rechercher<input type="search" value={recherche} onChange={e => changer('recherche', e.target.value)} placeholder="Votre recherche" /></label>
        <label>Catégorie<select value={categorie} onChange={e => changer('categorie', e.target.value)}>
          <option value="">Toutes les catégories</option>{choix.map(c => <option key={c}>{c}</option>)}
        </select></label>
      </div>
      <p role="status">{resultats.length} résultat{resultats.length === 1 ? '' : 's'}</p>
      <div className="sos-grille">{resultats.map(p => <article className="sos-carte" key={p.id}>
        <p className="sos-rubrique">{p.categorie}{estRessource && ' · ' + tempsLecture(p) + ' min de lecture'}</p>
        <h3><Link to={'/' + type + '/' + p.id}>{p.titre}</Link></h3>
        <p>{p.resume}</p>
        <Link className="sos-lien" to={'/' + type + '/' + p.id}>Lire la suite</Link>
      </article>)}</div>
    </section>
    {estRessource ? <RappelAide /> : <Section id="galerie" titre="Galerie" accent>
      {donnees.galerie.length ? <div className="sos-galerie">{donnees.galerie.map((g, i) => <figure key={i}>
        <img src={g.image} alt={g.legende} loading="lazy" /><figcaption>{g.legende}</figcaption>
      </figure>)}</div> : <p>Les images de l’association seront publiées ici.</p>}
    </Section>}
  </>;
}

function RappelAide() {
  return <Section titre="Besoin de soutien ?" accent>
    <p>Pour parler à l’association, appelez le <a href={appel(telephones[0])}>{telephones[0]}</a> ou le <a href={appel(telephones[1])}>{telephones[1]}</a>.</p>
    <LienAction vers="/contact">Voir les contacts</LienAction>
  </Section>;
}

function Publication({ type, donnees }) {
  const { id } = useParams();
  const publication = donnees[type].find(p => p.id === id);
  const cle = 'sos-mention-' + id;
  const [aime, definirAime] = useState(() => {
    try { return localStorage.getItem(cle) === '1'; } catch { return false; }
  });
  const [erreur, definirErreur] = useState('');
  async function changerMention() {
    try {
      if (!demonstration) await modifierMention(id, !aime);
      try { localStorage.setItem(cle, aime ? '0' : '1'); } catch { /* stockage indisponible */ }
      definirAime(!aime);
      definirErreur('');
    } catch { definirErreur('La mention n’a pas pu être enregistrée.'); }
  }
  if (!publication) return <Introuvable />;
  return <>
    <Introduction rubrique={publication.categorie} titre={publication.titre} introduction={publication.resume} />
    <Section titre={type === 'ressources' ? tempsLecture(publication) + ' min de lecture' : 'Notre actualité'}>
      {publication.paragraphes.map((p, i) => <p key={i}>{p}</p>)}
      {type === 'actualites' && <><button className="sos-bouton" type="button" aria-pressed={aime} onClick={changerMention}>{aime ? 'Je n’aime plus' : 'J’aime'}</button>{erreur && <p role="alert">{erreur}</p>}</>}
      <p><Link className="sos-lien" to={'/' + type}>{type === 'ressources' ? 'Retour à la bibliothèque' : 'Retour aux actualités'}</Link></p>
    </Section>
    {type === 'ressources' && <RappelAide />}
  </>;
}

function MoyenDon({ operateur }) {
  const [etat, definirEtat] = useState('');
  async function copier() {
    try {
      await navigator.clipboard.writeText(operateur.numero);
      definirEtat('Numéro copié');
    } catch { definirEtat('Copiez le numéro affiché manuellement.'); }
  }
  return <div className="sos-carte">
    <h3>{operateur.nom}</h3><p>{operateur.beneficiaire}</p>
    <p>{operateur.numero}</p><button className="sos-bouton" type="button" onClick={copier}>Copier le numéro</button>
    <p role="status">{etat}</p>
  </div>;
}

function Don({ donnees }) {
  const [montant, choisir] = useState(5000);
  const message = 'Bonjour SOS SMB, je souhaite faire un don de ' + montant + ' FCFA.';
  return <>
    <Introduction titre={titres['/don']} introduction={donnees.textes.don || "Votre soutien contribue aux ressources de sensibilisation, aux formations et à l’accompagnement des personnes et des communautés."} />
    <Section titre="Choisir un montant">
      <p>Vous pouvez choisir un montant suggéré ou proposer une autre contribution.</p>
      <div className="sos-choix">{[1000, 2500, 5000, 10000, 25000].map(m => <button type="button" className="sos-bouton" key={m} aria-pressed={montant === m} onClick={() => choisir(m)}>{m.toLocaleString('fr-FR')} FCFA</button>)}</div>
      <p>Les dons peuvent soutenir la préparation de guides, l’organisation d’ateliers ou les actions d’écoute. L’affectation dépend des besoins de l’association.</p>
    </Section>
    <Section titre="Don par Mobile Money" accent>
      {operateurs.length ? <div className="sos-grille">{operateurs.map(op => <MoyenDon key={op.nom} operateur={op} />)}</div>
        : <p>Demandez les numéros officiels MTN ou Orange Money à l’association avant tout transfert.</p>}
      <ol><li>Vérifiez le numéro et le nom du bénéficiaire auprès de l’association.</li><li>Effectuez le transfert depuis votre service Mobile Money.</li><li>Conservez le reçu et transmettez-le à l’association par WhatsApp ou e-mail.</li></ol>
      <a className="button button-green sos-action" href={whatsapp + '?text=' + encodeURIComponent(message)} target="_blank" rel="noreferrer">Contacter sur WhatsApp</a>
    </Section>
    <Section id="transparence" titre="Transparence">
      <p>Vérifiez toujours les coordonnées du bénéficiaire auprès de SOS SMB. Vous pouvez demander des informations sur l’utilisation de votre contribution à l’association.</p>
      <LienAction vers="/contact?motif=don">Poser une question</LienAction>
    </Section>
  </>;
}

const motifs = [
  ['aide', 'Demande d’aide'], ['information', 'Information'], ['benevolat', 'Bénévolat'],
  ['don', 'Don'], ['partenariat', 'Partenariat'], ['formation', 'Formation'], ['autre', 'Autre'],
];

function Contact({ donnees }) {
  const [params] = useSearchParams();
  const motif = params.get('motif');
  const [urgent, signaler] = useState(false);
  const [etat, definirEtat] = useState('');
  const [brouillon, definirBrouillon] = useState('');
  async function envoyer(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lire = cle => String(form.get(cle) || '').trim();
    const message = { nom: lire('nom'), courriel: lire('courriel'), telephone: lire('telephone'), sujet: lire('sujet'), message: lire('message'), urgent, consentement: form.has('consentement') };
    if (demonstration) {
      const corps = [message.message, '', 'Nom : ' + message.nom, 'E-mail : ' + message.courriel, 'Téléphone : ' + message.telephone, 'Demande urgente : ' + (urgent ? 'Oui' : 'Non')].join('\n');
      definirBrouillon('mailto:' + courriels[0] + '?subject=' + encodeURIComponent(message.sujet) + '&body=' + encodeURIComponent(corps));
      definirEtat('Votre brouillon est prêt. Ouvrez votre messagerie pour l’envoyer.');
      return;
    }
    definirEtat('Envoi en cours…');
    try {
      await envoyerMessage(message);
      definirEtat('Votre message a été envoyé.');
      event.target.reset();
      signaler(false);
    } catch { definirEtat('L’envoi a échoué. Vous pouvez réessayer ou écrire directement à l’association.'); }
  }
  return <>
    <Introduction titre={titres['/contact']} introduction={donnees.textes.contact || "Une question, une demande de soutien ou une proposition de collaboration ? Retrouvez les coordonnées de SOS SMB et choisissez comment nous joindre."} />
    <Section titre="Nous joindre">
      <p>Pour une demande urgente, appelez directement le <a href={appel(telephones[0])}>{telephones[0]}</a> ou le <a href={appel(telephones[1])}>{telephones[1]}</a>. La ligne d’urgence est disponible 24 h/24 et 7 j/7.</p>
      <p><a href={whatsapp} target="_blank" rel="noreferrer">Écrire sur WhatsApp</a></p>
      <p><a href={'mailto:' + courriels[0]}>{courriels[0]}</a></p>
      <p>Yaoundé, Cameroun. Pour un rendez-vous, contactez l’association afin de confirmer les horaires.</p>
      {reseaux.length > 0 && <p>Suivre SOS SMB {reseaux.map(([nom, lien]) => <a key={nom} href={lien} target="_blank" rel="noreferrer">{nom} </a>)}</p>}
    </Section>
    <Section titre="Écrire à l’association" accent>
      <p>Pour une urgence immédiate, privilégiez le téléphone. Évitez de transmettre des informations médicales détaillées dans ce formulaire.</p>
      <form className="sos-formulaire" onSubmit={envoyer}>
        <label>Nom<input name="nom" required maxLength={90} autoComplete="name" /></label>
        <label>E-mail<input name="courriel" type="email" required maxLength={254} autoComplete="email" /></label>
        <label>Téléphone facultatif<input name="telephone" type="tel" maxLength={25} autoComplete="tel" /></label>
        <label>Sujet<select name="sujet" required defaultValue={motifs.some(([v]) => v === motif) ? motif : ''}>
          <option value="">Choisir un sujet</option>{motifs.map(([v, texte]) => <option key={v} value={v}>{texte}</option>)}
        </select></label>
        <label>Message<textarea name="message" required maxLength={3000} rows={5} /></label>
        <label className="sos-case"><input type="checkbox" checked={urgent} onChange={e => signaler(e.target.checked)} /> Demande urgente</label>
        {urgent && <p role="alert">Pour une aide urgente, appelez le <a href={appel(telephones[0])}>{telephones[0]}</a> ou le <a href={appel(telephones[1])}>{telephones[1]}</a>.</p>}
        <label className="sos-case"><input name="consentement" type="checkbox" required /> J’accepte l’utilisation de mes données pour traiter ma demande conformément à la <Link to="/confidentialite">politique de confidentialité</Link>.</label>
        <button className="sos-bouton" type="submit">Préparer ou envoyer le message</button>
        <p role="status">{etat}</p>
        {brouillon && <a href={brouillon}>Ouvrir mon application e-mail</a>}
      </form>
    </Section>
  </>;
}

function Mentions() {
  return <>
    <Introduction titre={titres['/mentions-legales']} introduction="Informations relatives à l’association et à la publication de ce site." />
    <Section titre="Association éditrice">
      <p>SOS Santé Mentale et Bien-Être pour Tous, association camerounaise basée à Yaoundé.</p>
      <p>Enregistrement n° 000926/RDA/JO6/SAAJP/BAPP, sous la loi n° 90/053 du 19 décembre 1990 portant sur la liberté d’association.</p>
      <p>Contact <a href={'mailto:' + courriels[0]}>{courriels[0]}</a></p>
    </Section>
    <Section titre="Publication du site" accent>
      <p>Les contenus institutionnels sont publiés sous la responsabilité de SOS SMB. Le site a été conçu avec le concours bénévole de Levasseur Dially.</p>
      <p>Pour toute question concernant les contenus, <Link to="/contact?motif=information">contactez l’association</Link>.</p>
      <Link to="/confidentialite">Politique de confidentialité</Link>
    </Section>
  </>;
}

function Confidentialite() {
  return <>
    <Introduction titre={titres['/confidentialite']} introduction="Cette page explique comment les informations que vous partagez servent à traiter votre demande." />
    <Section titre="Données de contact">
      <p>Le formulaire demande votre nom, votre e-mail, votre sujet et votre message. Le téléphone est facultatif. Ces informations servent à répondre à votre demande.</p>
      <p>Évitez de transmettre des dossiers médicaux ou des informations personnelles concernant d’autres personnes. Si l’envoi passe par votre messagerie, vous choisissez quand transmettre le message.</p>
    </Section>
    <Section titre="Services externes" accent>
      <p>Les liens vers WhatsApp et les réseaux sociaux ouvrent des services soumis à leurs propres règles de confidentialité.</p>
    </Section>
    <Section titre="Vos demandes">
      <p>Pour demander l’accès, la correction ou la suppression des informations que vous avez transmises, écrivez à <a href={'mailto:' + courriels[0]}>{courriels[0]}</a>.</p>
      <Link to="/mentions-legales">Consulter les mentions légales</Link>
    </Section>
  </>;
}

function Introuvable() {
  return <>
    <Introduction titre="Page introuvable" introduction="Cette adresse ne correspond à aucune page du site." />
    <Section titre="Poursuivre la navigation"><LienAction vers="/">Retour à l’accueil</LienAction></Section>
  </>;
}

export function InterfacesPubliques() {
  const { pathname, search } = useLocation();
  const [donnees, definirDonnees] = useState({ ...contenus, ressources, actualites });
  const [avertissement, definirAvertissement] = useState('');
  useEffect(() => {
    if (demonstration) return;
    const controleur = new AbortController();
    chargerContenus('fr', controleur.signal).then(definirDonnees).catch(() => {
      if (!controleur.signal.aborted) definirAvertissement('Les contenus actualisés sont momentanément indisponibles.');
    });
    return () => controleur.abort();
  }, []);
  return <main id="contenu-page" className="page-sos" tabIndex={-1}>
    {avertissement && <p role="status">{avertissement}</p>}
    <Routes>
      <Route path="/association" element={<Association donnees={donnees} />} />
      <Route path="/programmes" element={<Programmes donnees={donnees} />} />
      <Route path="/actualites" element={<Catalogue type="actualites" donnees={donnees} />} />
      <Route path="/ressources" element={<Catalogue type="ressources" donnees={donnees} />} />
      <Route path="/actualites/:id" element={<Publication key={pathname} type="actualites" donnees={donnees} />} />
      <Route path="/ressources/:id" element={<Publication key={pathname} type="ressources" donnees={donnees} />} />
      <Route path="/don" element={<Don donnees={donnees} />} />
      <Route path="/contact" element={<Contact key={pathname + search} donnees={donnees} />} />
      <Route path="/mentions-legales" element={<Mentions />} />
      <Route path="/confidentialite" element={<Confidentialite />} />
      <Route path="*" element={<Introuvable />} />
    </Routes>
  </main>;
}
