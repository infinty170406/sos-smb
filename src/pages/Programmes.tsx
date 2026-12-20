import { Plus } from 'lucide-react';
import { utiliserSite } from '../commun/Contexte';
import { Page, BoutonAide, LienFleche } from '../commun/Elements';

export function Programmes() {
  const { t, contenus } = utiliserSite();
  const axes = [
    [t('orientation'), t('texteOrientation'), 'aide'],
    [t('prevention'), t('textePrevention'), 'partenariat'],
    [t('ateliers'), t('texteAteliers'), 'formation'],
    [t('inclusion'), t('texteInclusion'), 'partenariat'],
  ];
  const questions = [
    [t('questionContact'), t('reponseContact')],
    [t('questionProche'), t('reponseProche')],
    [t('questionAtelier'), t('reponseAtelier')],
    [t('questionBenevolat'), t('reponseBenevolat')],
  ];
  return (
    <Page
      titre={t('nosProgrammes')}
      intro={contenus.textes.programmes || t('introductionProgrammes')}
    >
      <div className="grid sm:grid-cols-2 gap-12">
        {axes.map(([titre, texte, motif], i) => (
          <section className="espace border-t border-emerald-900/25 pt-6" key={motif + i}>
            <span className="text-espoir font-extrabold">0{i + 1}</span>
            <h2 className="text-3xl">{titre}</h2>
            <p>{texte}</p>
            <LienFleche vers={'/contact?motif=' + motif}>{t('contacter')}</LienFleche>
          </section>
        ))}
      </div>
      <div className="colonnes mt-20">
        <div className="espace">
          <h2>{t('questions')}</h2>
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
