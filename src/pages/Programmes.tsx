import { Plus } from 'lucide-react';
import { utiliserSite } from '../commun/Contexte';
import { Page, BoutonAide, LienFleche } from '../commun/Elements';

export function Programmes() {
  const { t, contenus } = utiliserSite();
  const axes = [
    [
      t('Écoute et orientation', 'Listening and referrals'),
      t(
        'Pour les jeunes, les adultes et leurs proches qui souhaitent parler, être accompagnés ou trouver un service adapté.',
        'For young people, adults and loved ones looking for a conversation, guidance or an appropriate service.',
      ),
      'aide',
    ],
    [
      t('Prévention et sensibilisation', 'Prevention and awareness'),
      t(
        'Dans les écoles, les universités et les entreprises, nous ouvrons la discussion sur le stress, les addictions, les émotions et la stigmatisation.',
        'In schools, universities and workplaces, we start conversations about stress, addiction, emotions and stigma.',
      ),
      'partenariat',
    ],
    [
      t('Ateliers et formations', 'Workshops and training'),
      t(
        'Ateliers pratiques pour les familles, les aidants et les professionnels sur l’écoute, les relations et la gestion des émotions.',
        'Practical workshops for families, carers and professionals about listening, relationships and managing emotions.',
      ),
      'formation',
    ],
    [
      t('Inclusion et plaidoyer', 'Inclusion and advocacy'),
      t(
        'Avec nos partenaires, nous défendons les droits des personnes en situation de handicap et luttons contre les violences basées sur le genre.',
        'Together with partners we advocate for people with disabilities and work to prevent gender-based violence.',
      ),
      'partenariat',
    ],
  ];
  const questions = [
    [
      t('Comment prendre contact ?', 'How do I get in touch?'),
      t(
        'Choisissez l’appel, WhatsApp ou le formulaire. Expliquez brièvement ce que vous recherchez. L’équipe pourra vous orienter vers un programme ou un interlocuteur adapté.',
        'Choose a call, WhatsApp or the form. Briefly describe what you are looking for. Our team can guide you towards a program or an appropriate contact.',
      ),
    ],
    [
      t('Puis-je appeler pour un proche ?', 'Can I call about a loved one?'),
      t(
        'Oui. Vous pouvez demander une orientation sans divulguer de renseignements permettant d’identifier cette personne.',
        'Yes. You can ask for guidance without sharing identifying details about the person.',
      ),
    ],
    [
      t('Comment organiser un atelier ?', 'How do I organise a workshop?'),
      t(
        'Sélectionnez « Formation » sur la page Contact. Indiquez le public, votre ville, la thématique et les dates envisagées.',
        'Choose “Training” on the contact page. Include your audience, city, topic and preferred dates.',
      ),
    ],
    [
      t('Comment devenir bénévole ?', 'How can I volunteer?'),
      t(
        'Choisissez « Bénévolat » dans le formulaire de contact et indiquez vos compétences et vos disponibilités.',
        'Choose “Volunteering” on the contact form and share your skills and availability.',
      ),
    ],
  ];
  return (
    <Page
      titre={t('Nos programmes', 'Our programs')}
      intro={
        contenus.textes.programmes ||
        t(
          'Des actions de proximité pour les jeunes, les familles, les écoles et les milieux professionnels au Cameroun.',
          'Local initiatives for young people, families, schools and workplaces across Cameroon.',
        )
      }
    >
      <div className="grid sm:grid-cols-2 gap-12">
        {axes.map(([titre, texte, motif], i) => (
          <section className="espace border-t border-emerald-900/25 pt-6" key={motif + i}>
            <span className="text-espoir font-extrabold">0{i + 1}</span>
            <h2 className="text-3xl">{titre}</h2>
            <p>{texte}</p>
            <LienFleche vers={'/contact?motif=' + motif}>
              {t('Nous contacter', 'Contact us')}
            </LienFleche>
          </section>
        ))}
      </div>
      <div className="colonnes mt-20">
        <div className="espace">
          <h2>{t('Questions fréquentes', 'Frequently asked questions')}</h2>
          <BoutonAide />
        </div>
        <div>
          {questions.map(([question, reponse], i) => (
            <details key={i} className="group border-b border-emerald-900/25">
              <summary className="flex items-center justify-between py-5 font-bold gap-3">
                {question}
                <Plus className="shrink-0 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="pb-6">{reponse}</p>
            </details>
          ))}
        </div>
      </div>
    </Page>
  );
}
