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
