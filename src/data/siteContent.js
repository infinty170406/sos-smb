// Contenus institutionnels de SOS SMB.
// Les informations présentées ici proviennent du contenu fourni par l'association.
// Les données non vérifiées (statistiques d'impact, horaires 24/7, numéros de don,
// identités de membres non confirmés, témoignages) ont été retirées.

export const organization = {
  name: 'S.O.S Santé Mentale et Bien-Être pour Tous',
  shortName: 'SOS SMB',
  founded: '2020',
  registration: '000926/RDA/JO6/SAAJP/BAPP',
  formerRegistration: '0139/RDA/JO6/SAAJP/BAPP',
  formerName: 'AGJEMES',
  law: 'Loi n° 90/053 du 19 décembre 1990',
  motto: {
    fr: 'Écouter — Accompagner — Rétablir',
    en: 'Listen — Support — Restore',
  },
  slogan: {
    fr: 'Parce que la santé est d’abord mentale',
    en: 'Because health begins with the mind',
  },
}

export const contactDetails = {
  email: 'sos.smb5@gmail.com',
  emailHref: 'mailto:sos.smb5@gmail.com',
  whatsapp: 'https://wa.me/237670069084',
  location: {
    fr: 'Yaoundé, Cameroun',
    en: 'Yaoundé, Cameroon',
  },
  lines: [
    {
      id: 'mtn',
      label: 'MTN Cameroun',
      number: '+237 670 069 084',
      href: 'tel:+237670069084',
      note: {
        fr: 'Ligne d’écoute et de contact',
        en: 'Listening and contact line',
      },
    },
    {
      id: 'orange',
      label: 'Orange Cameroun',
      number: '+237 691 301 464',
      href: 'tel:+237691301464',
      note: {
        fr: 'Ligne d’écoute et de contact',
        en: 'Listening and contact line',
      },
    },
  ],
}

export const socialLinks = [
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'SOS Santé Mentale et Bien-Être pour Tous',
    href: 'https://www.facebook.com/search/top?q=SOS%20Sant%C3%A9%20Mentale%20et%20Bien-%C3%8Atre%20pour%20Tous',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'SOS Santé Mentale et Bien-Être pour Tous',
    href: 'https://www.linkedin.com/search/results/all/?keywords=SOS%20Sant%C3%A9%20Mentale%20et%20Bien-%C3%8Atre%20pour%20Tous',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    handle: 'SOS Santé Mentale et Bien-Être pour Tous',
    href: 'https://www.tiktok.com/search?q=SOS%20Sant%C3%A9%20Mentale%20et%20Bien-%C3%8Atre%20pour%20Tous',
  },
]

export const navItems = [
  { key: 'home', to: '/' },
  { key: 'about', to: '/qui-sommes-nous' },
  { key: 'programs', to: '/programmes' },
  { key: 'news', to: '/actualites' },
  { key: 'learn', to: '/s-informer' },
  { key: 'shop', to: '/boutique' },
  { key: 'donate', to: '/faire-un-don' },
  { key: 'contact', to: '/contact' },
]

export const quickNavItems = ['home', 'programs', 'news', 'contact']

export const facts = [
  {
    value: '2020',
    label: { fr: 'Année de naissance de l’initiative', en: 'Year the initiative began' },
  },
  {
    value: '22',
    label: { fr: 'Axes thématiques d’intervention', en: 'Thematic areas of action' },
  },
  {
    value: '10',
    label: { fr: 'Valeurs institutionnelles', en: 'Institutional values' },
  },
  {
    value: '2',
    label: { fr: 'Lignes téléphoniques de contact', en: 'Telephone contact lines' },
  },
]

export const officialValues = [
  {
    id: 'empathie',
    art: 'empathy',
    image: '/images/empathie.png',
    title: { fr: 'Empathie', en: 'Empathy' },
    text: {
      fr: 'Accueillir l’autre avec compassion et sans jugement dans son vécu émotionnel.',
      en: 'Welcome the other person with compassion and without judgement in their emotional experience.',
    },
    tone: 'green',
  },
  {
    id: 'confidentialite',
    image: '/images/confidentialite.png',
    title: { fr: 'Confidentialité', en: 'Confidentiality' },
    text: {
      fr: 'Protéger la vie privée et les informations confiées, dans le respect du secret professionnel et du cadre légal.',
      en: 'Protect privacy and the information shared with us, within professional secrecy and the legal framework.',
    },
    tone: 'blue',
  },
  {
    id: 'bienveillance',
    art: 'care',
    image: '/images/bienveillance.png',
    title: { fr: 'Bienveillance', en: 'Care' },
    text: {
      fr: 'Offrir une présence chaleureuse et sécurisante à chaque étape du cheminement.',
      en: 'Offer a warm and reassuring presence at every stage of the journey.',
    },
    tone: 'purple',
  },
  {
    id: 'inclusion',
    art: 'inclusion',
    image: '/images/inclusion.png',
    title: { fr: 'Inclusion', en: 'Inclusion' },
    text: {
      fr: 'Soutenir toute personne sans distinction de statut, de genre ou de vulnérabilité.',
      en: 'Support every person without distinction of status, gender or vulnerability.',
    },
    tone: 'green',
  },
  {
    id: 'respect',
    art: 'respect',
    image: '/images/respect.png',
    title: { fr: 'Respect', en: 'Respect' },
    text: {
      fr: 'Honorer la dignité de chaque être humain et de son histoire.',
      en: 'Honour the dignity of every human being and their story.',
    },
    tone: 'blue',
  },
  {
    id: 'engagement',
    art: 'accompaniment',
    image: '/images/engagement.png',
    title: { fr: 'Engagement', en: 'Commitment' },
    text: {
      fr: 'Se mobiliser durablement pour le bien-être des communautés au Cameroun.',
      en: 'Mobilise sustainably for the wellbeing of communities in Cameroon.',
    },
    tone: 'purple',
  },
  {
    id: 'solidarite',
    art: 'solidarity',
    image: '/images/solidarite.png',
    title: { fr: 'Solidarité', en: 'Solidarity' },
    text: {
      fr: 'Tisser des liens d’entraide entre professionnels, pairs aidants et personnes accompagnées.',
      en: 'Build bonds of mutual support between professionals, peer supporters and the people we accompany.',
    },
    tone: 'green',
  },
  {
    id: 'egalite',
    image: '/images/egalite.png',
    title: { fr: 'Égalité', en: 'Equality' },
    text: {
      fr: 'Promouvoir un accès équitable à l’information et aux soins de santé mentale.',
      en: 'Promote equitable access to mental health information and care.',
    },
    tone: 'blue',
  },
  {
    id: 'integrite',
    image: '/images/integrite.png',
    title: { fr: 'Intégrité', en: 'Integrity' },
    text: {
      fr: 'Agir avec transparence, rigueur et éthique dans chacune de nos actions.',
      en: 'Act with transparency, rigour and ethics in all our actions.',
    },
    tone: 'purple',
  },
  {
    id: 'diversite',
    image: '/images/diversite.png',
    title: { fr: 'Diversité', en: 'Diversity' },
    text: {
      fr: 'Valoriser la pluralité des vécus, des cultures et des chemins de résilience.',
      en: 'Value the diversity of experiences, cultures and paths to resilience.',
    },
    tone: 'green',
  },
]

export const thematicCategories = [
  { id: 'all', label: { fr: 'Tous', en: 'All' } },
  { id: 'clinical', label: { fr: 'Clinique', en: 'Clinical' } },
  { id: 'wellbeing', label: { fr: 'Bien-être', en: 'Wellbeing' } },
  { id: 'community', label: { fr: 'Communautaire', en: 'Community' } },
  { id: 'prevention', label: { fr: 'Prévention', en: 'Prevention' } },
  { id: 'professional', label: { fr: 'Professionnel', en: 'Professional' } },
  { id: 'advocacy', label: { fr: 'Plaidoyer', en: 'Advocacy' } },
]

export const thematicAxes = [
  {
    id: 1,
    category: 'clinical',
    title: { fr: 'Traumatisme et résilience', en: 'Trauma and resilience' },
    desc: {
      fr: 'Accompagnement des chocs psychologiques, des deuils et de la reconstruction émotionnelle.',
      en: 'Support through psychological shock, grief and emotional rebuilding.',
    },
  },
  {
    id: 2,
    category: 'clinical',
    title: { fr: 'Dépression, angoisse et anxiété', en: 'Depression, distress and anxiety' },
    desc: {
      fr: 'Repérage précoce des troubles de l’humeur et des crises d’angoisse.',
      en: 'Early identification of mood disorders and anxiety attacks.',
    },
  },
  {
    id: 3,
    category: 'wellbeing',
    title: { fr: 'Stress et gestion du stress', en: 'Stress and stress management' },
    desc: {
      fr: 'Techniques de régulation, relaxation et hygiène de vie au quotidien.',
      en: 'Regulation techniques, relaxation and everyday wellbeing habits.',
    },
  },
  {
    id: 4,
    category: 'prevention',
    title: { fr: 'Dépendance et addiction', en: 'Dependence and addiction' },
    desc: {
      fr: 'Soutien face aux substances psychoactives et aux dépendances comportementales.',
      en: 'Support with psychoactive substances and behavioural addictions.',
    },
  },
  {
    id: 5,
    category: 'wellbeing',
    title: { fr: 'Bien-être et qualité de vie', en: 'Wellbeing and quality of life' },
    desc: {
      fr: 'Développement personnel, estime de soi et recherche d’équilibre intérieur.',
      en: 'Personal development, self-esteem and the search for inner balance.',
    },
  },
  {
    id: 6,
    category: 'clinical',
    title: { fr: 'Gestion des émotions et des crises', en: 'Emotions and crisis management' },
    desc: {
      fr: 'Apaisement des tempêtes intérieures, des conflits et des urgences psychologiques.',
      en: 'Soothing inner storms, conflicts and psychological emergencies.',
    },
  },
  {
    id: 7,
    category: 'community',
    title: { fr: 'Stigmatisation et discrimination', en: 'Stigma and discrimination' },
    desc: {
      fr: 'Lutte contre les tabous sociaux et le rejet des personnes en souffrance mentale.',
      en: 'Tackling social taboos and the rejection of people experiencing mental distress.',
    },
  },
  {
    id: 8,
    category: 'prevention',
    title: { fr: 'Prévention du suicide', en: 'Suicide prevention' },
    desc: {
      fr: 'Sensibilisation, repérage des signaux d’alerte et orientation vers les professionnels compétents.',
      en: 'Awareness, recognition of warning signs and referral to qualified professionals.',
    },
  },
  {
    id: 9,
    category: 'community',
    title: { fr: 'Santé mentale des jeunes et des communautés', en: 'Youth and community mental health' },
    desc: {
      fr: 'Ateliers en milieu scolaire, éveil aux émotions et soutien communautaire de proximité.',
      en: 'School workshops, emotional awareness and local community support.',
    },
  },
  {
    id: 10,
    category: 'wellbeing',
    title: { fr: 'Relations interpersonnelles', en: 'Interpersonal relationships' },
    desc: {
      fr: 'Communication non violente, gestion des conflits familiaux et de couple.',
      en: 'Non-violent communication, family and couple conflict management.',
    },
  },
  {
    id: 11,
    category: 'community',
    title: { fr: 'Santé mentale et éducation', en: 'Mental health and education' },
    desc: {
      fr: 'Prévention du décrochage, anxiété de performance et climat scolaire.',
      en: 'Preventing school dropout, performance anxiety and improving school climate.',
    },
  },
  {
    id: 12,
    category: 'professional',
    title: { fr: 'Santé mentale au travail', en: 'Mental health at work' },
    desc: {
      fr: 'Prévention de l’épuisement professionnel, harcèlement et bien-être en entreprise.',
      en: 'Preventing burnout and harassment, and promoting wellbeing at work.',
    },
  },
  {
    id: 13,
    category: 'clinical',
    title: { fr: 'Santé mentale et maladie chronique', en: 'Mental health and chronic illness' },
    desc: {
      fr: 'Soutien psychologique aux personnes vivant avec des affections de longue durée.',
      en: 'Psychological support for people living with long-term conditions.',
    },
  },
  {
    id: 14,
    category: 'clinical',
    title: { fr: 'Santé maternelle et néonatale', en: 'Maternal and newborn health' },
    desc: {
      fr: 'Baby blues, dépression post-partum et santé mentale des mères.',
      en: 'Baby blues, postpartum depression and mothers’ mental health.',
    },
  },
  {
    id: 15,
    category: 'prevention',
    title: { fr: 'Santé sexuelle et reproductive', en: 'Sexual and reproductive health' },
    desc: {
      fr: 'Accompagnement de la détresse liée aux diagnostics et aux parcours de traitement.',
      en: 'Support with distress related to diagnoses and treatment pathways.',
    },
  },
  {
    id: 16,
    category: 'community',
    title: { fr: 'Genre et violences basées sur le genre', en: 'Gender and gender-based violence' },
    desc: {
      fr: 'Assistance psychosociale aux personnes victimes d’abus et autonomisation des femmes.',
      en: 'Psychosocial assistance to survivors of abuse and women’s empowerment.',
    },
  },
  {
    id: 17,
    category: 'community',
    title: { fr: 'Santé mentale et migration', en: 'Mental health and migration' },
    desc: {
      fr: 'Accompagnement des personnes déplacées internes et réfugiées au Cameroun.',
      en: 'Support for internally displaced people and refugees in Cameroon.',
    },
  },
  {
    id: 18,
    category: 'wellbeing',
    title: { fr: 'Bien-être numérique et médias', en: 'Digital wellbeing and media' },
    desc: {
      fr: 'Prévention du cyberharcèlement et de la dépendance aux écrans.',
      en: 'Preventing cyberbullying and screen dependence.',
    },
  },
  {
    id: 19,
    category: 'community',
    title: { fr: 'Environnement et changement climatique', en: 'Environment and climate change' },
    desc: {
      fr: 'Éco-anxiété et résilience face aux catastrophes environnementales.',
      en: 'Eco-anxiety and resilience in the face of environmental disasters.',
    },
  },
  {
    id: 20,
    category: 'clinical',
    title: { fr: 'Santé mentale et vieillissement', en: 'Mental health and ageing' },
    desc: {
      fr: 'Lutte contre l’isolement des aînés et soutien aux troubles neurocognitifs.',
      en: 'Tackling isolation among older people and supporting neurocognitive disorders.',
    },
  },
  {
    id: 21,
    category: 'community',
    title: { fr: 'Santé mentale et handicap', en: 'Mental health and disability' },
    desc: {
      fr: 'Inclusion sociale, respect des droits et accompagnement psycho-éducatif.',
      en: 'Social inclusion, respect for rights and psycho-educational support.',
    },
  },
  {
    id: 22,
    category: 'advocacy',
    title: { fr: 'Droits et politiques en santé mentale', en: 'Mental health rights and policy' },
    desc: {
      fr: 'Plaidoyer pour une meilleure intégration de la santé mentale dans les politiques publiques.',
      en: 'Advocacy for better integration of mental health into public policy.',
    },
  },
]

export const programs = [
  {
    id: 'ecoute',
    art: 'listening',
    tone: 'green',
    title: {
      fr: 'Écoute et accompagnement individuel',
      en: 'Individual listening and support',
    },
    text: {
      fr: 'Des entretiens d’écoute et d’orientation par téléphone, par WhatsApp ou en présentiel, selon les disponibilités de l’équipe. L’objectif : offrir un espace bienveillant, aider à nommer ce qui pèse et orienter vers la ressource adaptée.',
      en: 'Listening and orientation sessions by phone, WhatsApp or in person, depending on the team’s availability. The aim: offer a caring space, help name what feels heavy and guide people towards the right resource.',
    },
    audience: {
      fr: 'Toute personne traversant une difficulté émotionnelle, un stress, un deuil ou une période d’isolement.',
      en: 'Anyone going through emotional difficulty, stress, grief or a period of isolation.',
    },
    access: {
      fr: 'Contacter l’une des lignes ou écrire sur WhatsApp. Une orientation vers un professionnel peut être proposée si la situation le nécessite.',
      en: 'Contact one of the lines or write on WhatsApp. A referral to a professional may be suggested if the situation requires it.',
    },
    tags: {
      fr: ['Écoute', 'Orientation', 'Téléphone / WhatsApp'],
      en: ['Listening', 'Referral', 'Phone / WhatsApp'],
    },
  },
  {
    id: 'groupes',
    art: 'solidarity',
    tone: 'blue',
    title: {
      fr: 'Groupes de parole et ateliers de résilience',
      en: 'Peer groups and resilience workshops',
    },
    text: {
      fr: 'Des espaces collectifs pour partager, écouter et apprendre ensemble. Les ateliers abordent la gestion du stress, des émotions, du deuil et de l’isolement, dans le respect de la parole de chacun.',
      en: 'Collective spaces to share, listen and learn together. Workshops explore stress, emotions, grief and isolation, with respect for each person’s voice.',
    },
    audience: {
      fr: 'Jeunes, adultes, familles et groupes de proximité qui souhaitent échanger dans un cadre sécurisé.',
      en: 'Young people, adults, families and community groups who wish to talk in a safe setting.',
    },
    access: {
      fr: 'Les dates et modalités sont communiquées par l’équipe. Contactez-nous pour connaître les prochains rendez-vous.',
      en: 'Dates and arrangements are shared by the team. Contact us to find out about upcoming sessions.',
    },
    tags: {
      fr: ['Collectif', 'Résilience', 'Ateliers'],
      en: ['Collective', 'Resilience', 'Workshops'],
    },
  },
  {
    id: 'sensibilisation',
    art: 'hope',
    tone: 'purple',
    title: {
      fr: 'Sensibilisation scolaire et universitaire',
      en: 'School and university awareness',
    },
    text: {
      fr: 'Des rencontres et des ateliers pour parler de santé mentale sans tabou, reconnaître les signes d’alerte et ouvrir des espaces de parole dans les établissements.',
      en: 'Talks and workshops to discuss mental health without taboo, recognise warning signs and open spaces for dialogue in schools.',
    },
    audience: {
      fr: 'Élèves, étudiants, enseignants, encadrants et communautés éducatives.',
      en: 'Pupils, students, teachers, youth workers and educational communities.',
    },
    access: {
      fr: 'Les établissements et partenaires peuvent nous écrire pour proposer une intervention.',
      en: 'Schools and partners can write to us to propose a session.',
    },
    tags: {
      fr: ['Jeunesse', 'Éducation', 'Prévention'],
      en: ['Youth', 'Education', 'Prevention'],
    },
  },
  {
    id: 'crise',
    art: 'anxiety',
    tone: 'green',
    title: {
      fr: 'Intervention de crise et orientation',
      en: 'Crisis response and referral',
    },
    text: {
      fr: 'Une première réponse aux situations de détresse aiguë, avec la priorité donnée à la sécurité, à l’apaisement et à l’orientation vers les structures compétentes. SOS SMB n’est pas un service d’urgence médicale.',
      en: 'An initial response to acute distress, prioritising safety, calming and referral to the appropriate structures. SOS SMB is not an emergency medical service.',
    },
    audience: {
      fr: 'Personnes en situation de crise ou proches inquiets pour une personne de leur entourage.',
      en: 'People in crisis or relatives worried about someone close to them.',
    },
    access: {
      fr: 'Appeler une ligne de contact. En cas de danger immédiat, contacter les services d’urgence compétents.',
      en: 'Call a contact line. In case of immediate danger, contact the appropriate emergency services.',
    },
    tags: {
      fr: ['Crise', 'Orientation', 'Sécurité'],
      en: ['Crisis', 'Referral', 'Safety'],
    },
  },
  {
    id: 'plaidoyer',
    art: 'rebuilding',
    tone: 'blue',
    title: {
      fr: 'Formation, plaidoyer et recherche',
      en: 'Training, advocacy and research',
    },
    text: {
      fr: 'Participer à la réflexion sur les politiques de santé mentale, outiller les communautés et documenter les réalités du terrain pour mieux orienter les actions.',
      en: 'Contributing to reflection on mental health policy, equipping communities and documenting realities on the ground to guide action better.',
    },
    audience: {
      fr: 'Institutions, organisations partenaires, professionnels et communautés.',
      en: 'Institutions, partner organisations, professionals and communities.',
    },
    access: {
      fr: 'Écrire à l’association pour proposer une collaboration ou demander des informations.',
      en: 'Write to the association to propose a collaboration or request information.',
    },
    tags: {
      fr: ['Plaidoyer', 'Formation', 'Partenariats'],
      en: ['Advocacy', 'Training', 'Partnerships'],
    },
  },
]

export const timeline = [
  {
    year: 'Mai 2020',
    title: { fr: 'L’éco-jogging fondateur au Mont Eloumden', en: 'The founding eco-jogging on Mount Eloumden' },
    text: {
      fr: 'Un groupe de jeunes, majoritairement élèves et étudiants, se retrouve pour un éco-jogging au Mont Eloumden (Yaoundé, Cameroun), l’une des sept montagnes de la ville. L’initiative de Freddy Kloran Sardou UKPONG, alors étudiant en fin de cycle Licence de Psychologie à l’Université de Yaoundé 1, vise à profiter de la nature, déstresser et apprendre à gérer le stress et les émotions afin d’aborder les examens de fin d’année avec calme et sérénité.',
      en: 'A group of young people, mostly pupils and students, gathers for an eco-jogging excursion on Mount Eloumden (Yaoundé, Cameroon), one of the city’s seven hills. Initiated by Freddy Kloran Sardou UKPONG, then a final-year Psychology undergraduate at the University of Yaoundé 1, the goal was to enjoy nature, relieve stress and learn to manage emotions ahead of final exams with calm and serenity.',
    },
  },
  {
    year: '1re légalisation',
    title: { fr: 'Création d’AGJEMES (n° 0139/RDA/JO6/SAAJP/BAPP)', en: 'Legal registration as AGJEMES (No. 0139/RDA/JO6/SAAJP/BAPP)' },
    text: {
      fr: 'Régie par la loi n° 90/053 du 19 décembre 1990 portant sur la liberté d’association, l’organisation est légalisée pour la première fois sous le n° 0139/RDA/JO6/SAAJP/BAPP avec pour dénomination : Action Genrée avec les Jeunes pour l’Émergence des Mentalités et l’Éveil à la Santé (AGJEMES).',
      en: 'Governed by Law No. 90/053 of 19 December 1990 on freedom of association, the organisation is first registered under No. 0139/RDA/JO6/SAAJP/BAPP as Action Genrée avec les Jeunes pour l’Émergence des Mentalités et l’Éveil à la Santé (AGJEMES).',
    },
  },
  {
    year: '2e Assemblée Générale',
    title: { fr: 'S.O.S Santé Mentale et Bien-Être pour Tous (n° 000926/RDA/JO6/SAAJP/BAPP)', en: 'S.O.S Mental Health and Well-Being for All (No. 000926/RDA/JO6/SAAJP/BAPP)' },
    text: {
      fr: 'Après une mûre réflexion lors de la deuxième Assemblée Générale, le nom est modifié pour devenir SOS Santé Mentale et Bien-Être pour Tous (SOS SMB), légalement enregistré sous le n° 000926/RDA/JO6/SAAJP/BAPP, afin de placer l’approche psychologique au cœur de toutes les questions de développement.',
      en: 'Following thoughtful deliberation at the second General Assembly, the association adopts its current name, SOS Mental Health and Well-Being for All (SOS SMB), legally registered under No. 000926/RDA/JO6/SAAJP/BAPP, placing the psychological approach at the heart of every development issue.',
    },
  },
  {
    year: 'Aujourd’hui',
    title: { fr: 'Écouter — Accompagner — Rétablir', en: 'Listen — Support — Restore' },
    text: {
      fr: 'À travers 22 axes thématiques, des descentes sur le terrain, des formations, des livrets pratiques (Collection 100% AGIR) et du plaidoyer, SOS SMB mobilise les communautés et les acteurs locaux autour du bien-être mental au Cameroun.',
      en: 'Across 22 thematic areas, field outreach, training workshops, practical booklets (100% AGIR Collection) and advocacy, SOS SMB mobilises communities and local actors around mental wellbeing in Cameroon.',
    },
  },
]

export const teamMembers = [
  {
    id: 'founder',
    name: 'Freddy Kloran Sardou UKPONG',
    role: {
      fr: 'Fondateur · Psychologue Clinicien, Psychologue du Travail & Acteur humanitaire',
      en: 'Founder · Clinical Psychologist, Work Psychologist & Humanitarian Actor',
    },
    bio: {
      fr: 'Initiateur de SOS SMB en mai 2020 alors qu’il achevait sa Licence de Psychologie à l’Université de Yaoundé 1. Leader engagé au sein de l’AEFALSH (chargé des cafés scientifiques, directeur des affaires académiques, directeur de la communication) et de plusieurs clubs universitaires (Communication, Santé, UNESCO et Croix Rouge — formations, écoute et soutien psychosocial), il porte aujourd’hui une approche holistique de la santé mentale au Cameroun.',
      en: 'Initiator of SOS SMB in May 2020 while completing his Bachelor’s in Psychology at the University of Yaoundé 1. A committed student leader within AEFALSH and university clubs (Communication, Health, UNESCO and Red Cross — training, listening and psychosocial support), he now leads a holistic vision for mental health in Cameroon.',
    },
  },
]

export const officialContext = {
  eyebrow: { fr: 'Contexte & justification', en: 'Context & rationale' },
  title: {
    fr: 'Pourquoi une approche holistique de la santé mentale au Cameroun ?',
    en: 'Why a holistic approach to mental health in Cameroon?',
  },
  paragraphs: {
    fr: [
      'Au Cameroun, la santé mentale reste un enjeu majeur mais souvent méconnu et insuffisamment considéré. Pourtant, le bien-être psychologique est intimement lié à d’autres dimensions fondamentales de la vie : santé globale, éducation, formation professionnelle, renforcement de capacités, insertion socio-économique, système familial, communautés, culture, environnement, climat, médias et conditions de vie.',
      'Les difficultés psychologiques rencontrées par beaucoup de Camerounais — et notamment les adolescents et les jeunes — sont exacerbées par une connaissance peu répandue de la prévention, le manque d’empathie et de soutien intégré, l’absence de compétences en gestion des émotions, résilience et coping, et une très faible implication de l’approche psychologique dans les questions de santé, d’éducation et de formation.',
      'Face aux difficultés scolaires, académiques, sanitaires, familiales et sociales, ce déséquilibre conduit trop souvent à la perte de repères et de sens, au découragement, aux addictions aux substances psychoactives, à la recrudescence des IST/MST, aux violences et aux abus. L’approche sectorielle centrée uniquement sur la santé ne suffit plus : il faut placer la santé mentale et l’approche psychologique au cœur de toutes les politiques de développement pour bâtir un futur durable.',
    ],
    en: [
      'In Cameroon, mental health remains a major challenge yet is often misunderstood and under-prioritised. Psychological wellbeing is deeply intertwined with overall health, education, vocational training, socio-economic inclusion, family life, culture, environment, climate, media and living conditions.',
      'Psychological difficulties faced by many Cameroonians — especially adolescents and young people — are worsened by limited awareness of prevention, lack of integrated support, insufficient skills in emotional management and resilience, and low integration of psychological approaches across health, education and training.',
      'Left unaddressed, these pressures can lead to loss of direction, despair, substance abuse, rising STIs, violence and relational difficulties. A purely sector-based health approach is no longer enough: we must place mental health and psychology at the core of all development efforts for a sustainable future.',
    ],
  },
}

export const officialObjectives = [
  {
    num: '01',
    text: {
      fr: 'Promouvoir la santé mentale et le bien-être à travers l’éducation, la sensibilisation, la formation, les interventions psychologiques et le soutien psychosocial.',
      en: 'Promote mental health and wellbeing through education, awareness, training, psychological interventions and psychosocial support.',
    },
  },
  {
    num: '02',
    text: {
      fr: 'Favoriser l’intégration de la santé mentale dans les politiques publiques : santé, éducation, formation, environnement, climat, communication et inclusion.',
      en: 'Advocate for integrating mental health into public policies across health, education, training, environment, climate, communication and inclusion.',
    },
  },
  {
    num: '03',
    text: {
      fr: 'Travailler à l’élimination des MST/IST/VIH et autres pathologies graves, ainsi qu’à l’élimination des souffrances psycho-traumatiques et au soutien des victimes.',
      en: 'Work towards eliminating STIs/HIV and other serious illnesses, as well as psycho-traumatic suffering, while supporting victims.',
    },
  },
  {
    num: '04',
    text: {
      fr: 'Promouvoir l’assistance au profit des personnes vulnérables et en situation de handicap.',
      en: 'Promote assistance and inclusion for vulnerable people and persons living with disabilities.',
    },
  },
  {
    num: '05',
    text: {
      fr: 'Favoriser la lutte contre les violences basées sur le genre (VBG), l’éducation à la santé sexuelle et reproductive (SSR) et l’autonomisation des jeunes et des filles en particulier par l’entrepreneuriat social.',
      en: 'Combat gender-based violence (GBV), advance sexual and reproductive health education (SRH) and empower young people — especially girls — through social entrepreneurship.',
    },
  },
]

export const officialActions = {
  fr: [
    'Sensibilisation et Éducation',
    'Soutien Psychologique',
    'Prévention et Intervention',
    'Formation et Capacitation',
    'Accompagnement et Orientation',
    'Référencement',
    'Soutien aux Groupes Vulnérables, aux Familles et aux Aidants',
    'Diagnostic et Suivi Psychothérapeutique',
    'Recherches et Plaidoyers',
    'Développement des Programmes de Santé Mentale et Bien-Être',
  ],
  en: [
    'Awareness and Education',
    'Psychological Support',
    'Prevention and Intervention',
    'Training and Capacity Building',
    'Accompaniment and Orientation',
    'Referral Services',
    'Support for Vulnerable Groups, Families and Caregivers',
    'Psychotherapeutic Assessment and Follow-up',
    'Research and Advocacy',
    'Mental Health and Wellbeing Program Development',
  ],
}

export const officialMeans = {
  fr: [
    'Consultations',
    'Focus groups',
    'Orientation et Conseil',
    'Intervention psychologique urgente',
    'Conférences et tables rondes',
    'Activités récréatives et sportives',
    'Ateliers artistiques',
    'Débriefing et Défusing',
    'Enquêtes et Recherche',
    'Participation aux projets et programmes',
  ],
  en: [
    'Consultations',
    'Focus groups',
    'Orientation and Counselling',
    'Urgent psychological intervention',
    'Conferences and roundtables',
    'Recreational and sports activities',
    'Artistic workshops',
    'Debriefing and Defusing',
    'Surveys and Research',
    'Participation in projects and programs',
  ],
}

export const officialTargets = {
  fr: [
    'Enfants, Adolescents et Jeunes',
    'Personnes vulnérables',
    'Adultes et Personnes Âgées',
    'Survivant·e·s',
    'Victimes d’Abus et Auteurs',
    'Communautés Stigmatisées et Vulnérables',
    'Milieux Professionnels',
    'Environnement Scolaire et Académique',
    'Foyers et Centres d’Accueil et/ou Sportifs',
  ],
  en: [
    'Children, Adolescents and Youth',
    'Vulnerable Persons',
    'Adults and Older Persons',
    'Survivors',
    'Victims and Perpetrators of Abuse',
    'Stigmatised and Vulnerable Communities',
    'Workplaces',
    'School and Academic Environments',
    'Shelters, Care Centres and Sports Centres',
  ],
}

export const officialSolutions = {
  fr: [
    'Création et développement des ressources éducatives, formatives et informatives en santé mentale',
    'Conception d’outils pratiques en santé mentale (livrets, guides)',
    'Implication des communautés',
    'Soutien en ligne',
    'Activités de loisirs et relaxantes',
    'Descentes sur le terrain : établissements scolaires, universitaires, centres, communautés, médias et réseaux sociaux',
    'Organisation de conférences et tables rondes en présentiel et en ligne',
    'Renforcement des capacités et ateliers de formation pratiques',
    'Partenariats et collaborations',
  ],
  en: [
    'Creation of educational, training and informational mental health resources',
    'Design of practical mental health tools (booklets, guides)',
    'Community engagement',
    'Online support',
    'Recreational and relaxing activities',
    'Field outreach across schools, universities, centres, communities, media and social networks',
    'In-person and online conferences and roundtables',
    'Capacity building and practical training workshops',
    'Partnerships and collaborations',
  ],
}

export const newsArticles = [
  {
    slug: 'reperer-et-traverser-la-tempete-interieure',
    art: 'storm',
    category: { fr: 'Comprendre', en: 'Understanding' },
    date: '2026-11-14',
    readTime: 5,
    title: {
      fr: 'Repérer et traverser la tempête intérieure',
      en: 'Recognising and navigating the inner storm',
    },
    excerpt: {
      fr: 'La tristesse et l’épuisement ne sont pas des faiblesses. Ce sont parfois des signaux qui invitent à ralentir, à nommer ce qui pèse et à demander de l’aide.',
      en: 'Sadness and exhaustion are not weaknesses. They can be signals inviting us to slow down, name what feels heavy and ask for help.',
    },
    body: [
      {
        fr: 'Face à une période de surcharge mentale ou d’épuisement émotionnel, nous avons souvent tendance à résister, à minimiser ou à masquer notre souffrance derrière un masque de normalité. Au Cameroun, le poids des attentes sociales et le tabou qui entoure la vulnérabilité psychologique renforcent parfois ce silence.',
        en: 'When mental overload or emotional exhaustion sets in, we often try to resist, minimise or hide our suffering behind a mask of normality. In Cameroon, the weight of social expectations and the taboo around psychological vulnerability can deepen that silence.',
      },
      {
        fr: 'Pourtant, la douleur de l’âme est un signal, au même titre que la douleur physique. Reconnaître que « rien ne va plus » n’est pas un aveu de faiblesse : c’est un premier pas lucide. Comme un arbre courbé par le vent, l’esprit a besoin de souplesse pour ne pas se briser.',
        en: 'Yet emotional pain is a signal, just like physical pain. Admitting that things are not okay is not an admission of weakness: it is a lucid first step. Like a tree bending in the wind, the mind needs flexibility in order not to break.',
      },
      {
        fr: 'Demander de l’aide peut prendre plusieurs formes : parler à une personne de confiance, appeler une ligne d’écoute, rencontrer un professionnel, ou simplement retrouver un rythme de sommeil et d’alimentation plus stable. L’important est de ne pas rester seul·e avec ce qui pèse.',
        en: 'Asking for help can take many forms: speaking to someone you trust, calling a listening line, meeting a professional, or simply regaining a steadier rhythm of sleep and meals. What matters is not staying alone with what feels heavy.',
      },
      {
        fr: 'À SOS SMB, l’écoute se veut respectueuse, sans jugement et tournée vers l’orientation. Vous n’avez pas à traverser la nuit seul·e. Une voix bienveillante peut être un premier repère sur le chemin du rétablissement.',
        en: 'At SOS SMB, listening is respectful, non-judgemental and focused on orientation. You do not have to cross the night alone. A caring voice can be a first landmark on the path to recovery.',
      },
    ],
    keyPoints: [
      { fr: 'La souffrance psychique est un signal, pas une faiblesse.', en: 'Psychological suffering is a signal, not a weakness.' },
      { fr: 'Nommer ce qui pèse est déjà un premier pas.', en: 'Naming what feels heavy is already a first step.' },
      { fr: 'Demander de l’aide peut commencer par un simple appel.', en: 'Asking for help can begin with a simple call.' },
    ],
  },
  {
    slug: 'sante-mentale-et-communautes',
    art: 'community',
    category: { fr: 'Communauté', en: 'Community' },
    date: '2026-11-08',
    readTime: 4,
    title: {
      fr: 'Santé mentale et communautés : pourquoi parler change tout',
      en: 'Mental health and communities: why speaking up changes everything',
    },
    excerpt: {
      fr: 'Briser le silence ne résout pas tout, mais cela ouvre un espace. Dans les quartiers, les écoles et les familles, la parole partagée peut devenir un premier soutien.',
      en: 'Breaking the silence does not solve everything, but it opens a space. In neighbourhoods, schools and families, shared words can become a first form of support.',
    },
    body: [
      {
        fr: 'La santé mentale n’est pas une affaire strictement individuelle. Elle se construit aussi dans les relations, les lieux de vie, les conditions matérielles et le regard que la société porte sur la souffrance.',
        en: 'Mental health is not purely individual. It is also shaped by relationships, living environments, material conditions and the way society looks at suffering.',
      },
      {
        fr: 'Dans de nombreuses communautés, parler de dépression, d’anxiété ou de traumatisme reste difficile. La peur d’être jugé, de peser sur les autres ou d’être exclu peut conduire à l’isolement. Pourtant, le fait de pouvoir nommer son vécu devant une personne bienveillante change déjà la manière de le porter.',
        en: 'In many communities, talking about depression, anxiety or trauma remains difficult. Fear of judgement, of being a burden or of exclusion can lead to isolation. Yet being able to name one’s experience in front of a caring person already changes the way it is carried.',
      },
      {
        fr: 'Les actions de proximité — ateliers, groupes de parole, rencontres en milieu scolaire — ne remplacent pas les soins. Elles créent cependant des ponts : elles informent, réduisent la honte et orientent vers les professionnels lorsque cela est nécessaire.',
        en: 'Community actions — workshops, peer groups, school meetings — do not replace care. But they create bridges: they inform, reduce shame and refer people to professionals when needed.',
      },
      {
        fr: 'Chacun peut contribuer : écouter sans interrompre, éviter les conseils rapides, respecter la confidentialité et proposer une orientation. Ces gestes simples peuvent faire une réelle différence.',
        en: 'Everyone can contribute: listening without interrupting, avoiding quick advice, respecting confidentiality and offering orientation. These simple gestures can make a real difference.',
      },
    ],
    keyPoints: [
      { fr: 'La santé mentale se construit aussi collectivement.', en: 'Mental health is also built collectively.' },
      { fr: 'La parole réduit l’isolement et la honte.', en: 'Speaking up reduces isolation and shame.' },
      { fr: 'Écouter sans juger est déjà un geste de soutien.', en: 'Listening without judgement is already an act of support.' },
    ],
  },
  {
    slug: 'trois-gestes-pour-reguler-le-stress',
    art: 'breath',
    category: { fr: 'Prendre soin', en: 'Self-care' },
    date: '2026-11-02',
    readTime: 4,
    title: {
      fr: 'Trois gestes simples pour réguler le stress au quotidien',
      en: 'Three simple ways to regulate everyday stress',
    },
    excerpt: {
      fr: 'Respirer, ancrer son attention et retrouver un rythme : des outils accessibles pour traverser les moments de tension, sans remplacer un accompagnement professionnel.',
      en: 'Breathing, grounding attention and restoring rhythm: accessible tools for tense moments, without replacing professional support.',
    },
    body: [
      {
        fr: 'Le stress chronique n’est pas une fatalité. C’est une réaction du corps et de l’esprit face à une pression perçue. On peut apprendre à l’accueillir, à le reconnaître et à introduire de petits espaces de régulation dans la journée.',
        en: 'Chronic stress is not inevitable. It is a reaction of body and mind to perceived pressure. We can learn to acknowledge it, recognise it and introduce small spaces of regulation into the day.',
      },
      {
        fr: 'Premier geste : ralentir la respiration. Une respiration plus lente, centrée sur l’expiration, peut aider le corps à sortir progressivement de l’alerte. Deuxième geste : s’ancrer dans l’instant avec la méthode 5-4-3-2-1 — nommer cinq choses que l’on voit, quatre que l’on touche, trois que l’on entend, deux que l’on sent, une que l’on goûte.',
        en: 'First: slow the breath. Slower breathing, with attention on the exhale, can help the body gradually leave alert mode. Second: ground yourself in the present with the 5-4-3-2-1 method — name five things you see, four you can touch, three you hear, two you smell and one you taste.',
      },
      {
        fr: 'Troisième geste : retrouver un rythme. Marcher quelques minutes, boire de l’eau, réduire les écrans avant le sommeil, parler à une personne de confiance. Ces routines ne suppriment pas les causes du stress, mais elles redonnent un peu de prise.',
        en: 'Third: restore rhythm. Walk for a few minutes, drink water, reduce screens before sleep, talk to someone you trust. These routines do not remove the causes of stress, but they give back a sense of agency.',
      },
      {
        fr: 'Si le stress devient persistant, s’il perturbe le sommeil, le travail ou les relations, il est important d’en parler à un professionnel. Les outils de bien-être sont des appuis, pas un substitut à un accompagnement adapté.',
        en: 'If stress persists and disrupts sleep, work or relationships, it is important to speak to a professional. Wellbeing tools are supports, not a substitute for appropriate care.',
      },
    ],
    keyPoints: [
      { fr: 'Ralentir la respiration aide le corps à se réguler.', en: 'Slowing the breath helps the body regulate.' },
      { fr: 'L’ancrage 5-4-3-2-1 ramène l’attention au présent.', en: 'The 5-4-3-2-1 grounding method brings attention back to the present.' },
      { fr: 'Un stress persistant mérite un accompagnement.', en: 'Persistent stress deserves professional support.' },
    ],
  },
]

export const resources = [
  {
    slug: 'comprendre-lanxiete',
    art: 'anxiety',
    category: { fr: 'Comprendre', en: 'Understanding' },
    type: { fr: 'Guide', en: 'Guide' },
    readTime: 6,
    tone: 'blue',
    title: {
      fr: 'Comprendre l’anxiété : quand le corps et les pensées s’emballent',
      en: 'Understanding anxiety: when body and thoughts race',
    },
    excerpt: {
      fr: 'Une introduction claire aux manifestations de l’anxiété et aux premiers repères pour demander de l’aide.',
      en: 'A clear introduction to how anxiety shows up and to the first steps for seeking help.',
    },
    body: [
      {
        fr: 'L’anxiété est une réaction normale face à une situation perçue comme incertaine ou menaçante. Elle devient problématique lorsqu’elle est intense, durable ou qu’elle envahit la vie quotidienne.',
        en: 'Anxiety is a normal reaction to a situation perceived as uncertain or threatening. It becomes problematic when it is intense, lasting or takes over daily life.',
      },
      {
        fr: 'Elle peut se manifester par des pensées qui tournent en boucle, une tension musculaire, des palpitations, des troubles du sommeil, une irritabilité ou une difficulté à se concentrer.',
        en: 'It may show up as looping thoughts, muscle tension, palpitations, sleep difficulties, irritability or trouble concentrating.',
      },
      {
        fr: 'Plusieurs approches peuvent aider : comprendre ses déclencheurs, apprendre des techniques de régulation, parler à un professionnel et, lorsque cela est indiqué, bénéficier d’un accompagnement thérapeutique.',
        en: 'Several approaches can help: understanding triggers, learning regulation techniques, talking to a professional and, when appropriate, receiving therapeutic support.',
      },
    ],
    keyPoints: [
      { fr: 'L’anxiété devient un problème lorsqu’elle dure et handicape le quotidien.', en: 'Anxiety becomes a problem when it lasts and interferes with daily life.' },
      { fr: 'Les symptômes physiques sont réels et fréquents.', en: 'Physical symptoms are real and common.' },
      { fr: 'En parler permet d’explorer des pistes adaptées.', en: 'Talking about it opens the way to suitable support.' },
    ],
  },
  {
    slug: 'soutenir-un-proche',
    art: 'listening',
    category: { fr: 'Accompagner', en: 'Supporting' },
    type: { fr: 'Fiche pratique', en: 'Practical guide' },
    readTime: 5,
    tone: 'green',
    title: {
      fr: 'Soutenir un proche en détresse sans le brusquer',
      en: 'Supporting someone in distress without pushing them',
    },
    excerpt: {
      fr: 'Quelques repères pour écouter, proposer de l’aide et rester présent sans envahir l’autre.',
      en: 'Some landmarks for listening, offering help and staying present without taking over.',
    },
    body: [
      {
        fr: 'Lorsqu’un proche traverse une période difficile, le désir d’aider peut être fort. La première étape consiste souvent à écouter sans interrompre, sans minimiser et sans chercher immédiatement à résoudre.',
        en: 'When someone close to us is going through a difficult time, the desire to help can be strong. The first step is often to listen without interrupting, without minimising and without immediately trying to fix things.',
      },
      {
        fr: 'Des phrases simples peuvent ouvrir la conversation : « Je suis là si tu veux en parler », « Qu’est-ce qui t’aiderait aujourd’hui ? ». Il est important de respecter le rythme et le refus de l’autre.',
        en: 'Simple phrases can open the conversation: “I am here if you want to talk”, “What would help you today?”. It is important to respect the other person’s pace and their right to decline.',
      },
      {
        fr: 'Si la personne évoque des pensées suicidaires, ne restez pas seul·e face à la situation. Encouragez-la à contacter un professionnel et, en cas de danger immédiat, alertez les services compétents.',
        en: 'If the person mentions suicidal thoughts, do not stay alone with the situation. Encourage them to contact a professional and, in case of immediate danger, alert the appropriate services.',
      },
    ],
    keyPoints: [
      { fr: 'Écouter sans juger avant de proposer des solutions.', en: 'Listen without judgement before suggesting solutions.' },
      { fr: 'Poser des questions ouvertes et respecter le rythme.', en: 'Ask open questions and respect the pace.' },
      { fr: 'En cas de danger, impliquer un professionnel.', en: 'In case of danger, involve a professional.' },
    ],
  },
  {
    slug: 'premiers-secours-crise-dangoisse',
    art: 'breath',
    category: { fr: 'Réagir', en: 'Responding' },
    type: { fr: 'Fiche réflexe', en: 'Quick guide' },
    readTime: 4,
    tone: 'purple',
    title: {
      fr: 'Premiers secours face à une crise d’angoisse',
      en: 'First aid during a panic attack',
    },
    excerpt: {
      fr: 'Ce que l’on peut dire, faire et éviter lorsqu’une personne traverse une crise de panique.',
      en: 'What to say, do and avoid when someone is having a panic attack.',
    },
    body: [
      {
        fr: 'Une crise d’angoisse peut être impressionnante : sensation d’étouffement, palpitations, vertiges, peur de perdre le contrôle. Elle est souvent brève, mais très éprouvante pour la personne qui la vit.',
        en: 'A panic attack can be frightening: a feeling of suffocation, palpitations, dizziness, fear of losing control. It is often brief, but very distressing for the person experiencing it.',
      },
      {
        fr: 'Restez calme, parlez doucement et proposez une présence sans forcer. Aidez la personne à s’ancrer dans l’espace : nommer ce qu’elle voit, sentir ses pieds au sol, respirer plus lentement si elle le peut.',
        en: 'Stay calm, speak gently and offer your presence without forcing. Help the person ground themselves: naming what they see, feeling their feet on the floor, breathing more slowly if they can.',
      },
      {
        fr: 'Évitez les injonctions comme « calme-toi » ou les longues explications. Si les crises se répètent, si la personne est seule ou en danger, orientez vers un professionnel ou les services d’urgence compétents.',
        en: 'Avoid commands such as “calm down” or long explanations. If attacks recur, if the person is alone or in danger, refer them to a professional or the appropriate emergency services.',
      },
    ],
    keyPoints: [
      { fr: 'Rester calme et parler doucement.', en: 'Stay calm and speak gently.' },
      { fr: 'Aider à s’ancrer dans le présent.', en: 'Help the person ground themselves in the present.' },
      { fr: 'Orienter si les crises se répètent.', en: 'Refer if attacks recur.' },
    ],
  },
  {
    slug: 'reconnaitre-lepuisement',
    art: 'rebuilding',
    category: { fr: 'Prévenir', en: 'Preventing' },
    type: { fr: 'Guide', en: 'Guide' },
    readTime: 5,
    tone: 'blue',
    title: {
      fr: 'Reconnaître les signes de l’épuisement',
      en: 'Recognising the signs of burnout',
    },
    excerpt: {
      fr: 'Fatigue persistante, perte d’élan, irritabilité : quand le corps et l’esprit envoient un signal.',
      en: 'Persistent fatigue, loss of drive, irritability: when body and mind send a signal.',
    },
    body: [
      {
        fr: 'L’épuisement professionnel ou académique s’installe souvent progressivement. Il ne se résume pas à une fatigue passagère : il touche l’énergie, la motivation, le sommeil et le sentiment d’efficacité.',
        en: 'Professional or academic burnout often develops gradually. It is not just temporary tiredness: it affects energy, motivation, sleep and the sense of effectiveness.',
      },
      {
        fr: 'Certains signes doivent attirer l’attention : sommeil qui ne répare plus, irritabilité, difficulté à se concentrer, sentiment de ne plus pouvoir faire face, isolement ou recours à des substances pour tenir.',
        en: 'Some signs deserve attention: sleep that no longer restores, irritability, difficulty concentrating, feeling unable to cope, isolation or using substances to keep going.',
      },
      {
        fr: 'Parler à un professionnel, revoir la charge de travail, retrouver des temps de récupération et solliciter des relais sont des démarches importantes. L’épuisement n’est pas une question de volonté.',
        en: 'Talking to a professional, reviewing workload, restoring recovery time and seeking support are important steps. Burnout is not a matter of willpower.',
      },
    ],
    keyPoints: [
      { fr: 'L’épuisement s’installe progressivement.', en: 'Burnout develops gradually.' },
      { fr: 'Le sommeil et la concentration sont souvent touchés.', en: 'Sleep and concentration are often affected.' },
      { fr: 'Demander des relais fait partie du soin.', en: 'Seeking support is part of care.' },
    ],
  },
  {
    slug: 'sommeil-et-ruminations',
    art: 'breath',
    category: { fr: 'Prendre soin', en: 'Self-care' },
    type: { fr: 'Fiche conseil', en: 'Advice sheet' },
    readTime: 4,
    tone: 'green',
    title: {
      fr: 'Sommeil et ruminations : apaiser les nuits agitées',
      en: 'Sleep and rumination: soothing restless nights',
    },
    excerpt: {
      fr: 'Quelques habitudes simples pour réduire les pensées qui tournent au moment du coucher.',
      en: 'Simple habits to reduce thoughts that loop at bedtime.',
    },
    body: [
      {
        fr: 'Les ruminations sont ces pensées qui reviennent en boucle, souvent plus fortes le soir. Elles peuvent retarder l’endormissement et donner l’impression que le repos est impossible.',
        en: 'Rumination refers to thoughts that loop, often more intensely in the evening. They can delay sleep and make rest feel impossible.',
      },
      {
        fr: 'Il peut être utile de créer un rituel de fin de journée : noter ses préoccupations sur papier, réduire les écrans, garder des horaires réguliers et réserver un moment calme avant le coucher.',
        en: 'Creating an end-of-day ritual can help: writing concerns down, reducing screens, keeping regular hours and setting aside a calm moment before bed.',
      },
      {
        fr: 'Si les difficultés de sommeil durent plusieurs semaines ou s’accompagnent d’une souffrance importante, il est recommandé d’en parler à un professionnel de santé.',
        en: 'If sleep difficulties last several weeks or come with significant distress, it is advisable to speak to a health professional.',
      },
    ],
    keyPoints: [
      { fr: 'Écrire ses préoccupations peut aider à les déposer.', en: 'Writing concerns down can help set them aside.' },
      { fr: 'Des horaires réguliers soutiennent le sommeil.', en: 'Regular hours support sleep.' },
      { fr: 'Une insomnie persistante mérite un avis professionnel.', en: 'Persistent insomnia deserves professional advice.' },
    ],
  },
  {
    slug: 'quand-demander-de-laide',
    art: 'hope',
    category: { fr: 'S’orienter', en: 'Getting help' },
    type: { fr: 'Repères', en: 'Landmarks' },
    readTime: 3,
    tone: 'purple',
    title: {
      fr: 'Quand demander de l’aide pour sa santé mentale ?',
      en: 'When to seek help for your mental health',
    },
    excerpt: {
      fr: 'Il n’y a pas de seuil unique. Quelques repères pour savoir quand un accompagnement peut être utile.',
      en: 'There is no single threshold. Some landmarks for knowing when support may be useful.',
    },
    body: [
      {
        fr: 'Il n’est pas nécessaire d’être « au bout du rouleau » pour demander de l’aide. Une souffrance qui dure, qui s’aggrave ou qui empêche d’avancer mérite déjà d’être écoutée.',
        en: 'You do not need to be at breaking point to ask for help. Suffering that lasts, worsens or prevents you from moving forward already deserves attention.',
      },
      {
        fr: 'Certains signes peuvent alerter : troubles du sommeil ou de l’appétit, perte d’intérêt, isolement, difficultés à travailler ou à étudier, consommation de substances, pensées sombres ou suicidaires.',
        en: 'Some signs may raise concern: sleep or appetite changes, loss of interest, isolation, difficulty working or studying, substance use, dark or suicidal thoughts.',
      },
      {
        fr: 'Parler à un professionnel permet d’évaluer la situation et d’explorer les options. En cas de danger immédiat, il faut contacter les services d’urgence compétents ou une personne de confiance.',
        en: 'Speaking to a professional helps assess the situation and explore options. In case of immediate danger, contact the appropriate emergency services or someone you trust.',
      },
    ],
    keyPoints: [
      { fr: 'Pas besoin d’attendre l’urgence pour consulter.', en: 'You do not need to wait for an emergency to seek help.' },
      { fr: 'Une souffrance durable est un motif légitime.', en: 'Lasting suffering is a valid reason.' },
      { fr: 'En cas de danger, contacter les urgences.', en: 'In case of danger, contact emergency services.' },
    ],
  },
]

export const legalSections = [
  {
    id: 'status',
    title: { fr: 'Statut juridique et enregistrement', en: 'Legal status and registration' },
    body: {
      fr: 'SOS Santé Mentale et Bien-Être pour Tous (SOS SMB) est une association camerounaise à but non lucratif régie par la loi n° 90/053 du 19 décembre 1990 portant sur la liberté d’association. Elle est enregistrée sous le récépissé n° 000926/RDA/JO6/SAAJP/BAPP. L’initiative a d’abord été constituée sous l’appellation AGJEMES, enregistrée sous le n° 0139/RDA/JO6/SAAJP/BAPP.',
      en: 'SOS Mental Health and Wellbeing for All (SOS SMB) is a Cameroonian non-profit association governed by Law No. 90/053 of 19 December 1990 on freedom of association. It is registered under receipt No. 000926/RDA/JO6/SAAJP/BAPP. The initiative was first constituted under the name AGJEMES, registered under No. 0139/RDA/JO6/SAAJP/BAPP.',
    },
  },
  {
    id: 'confidentiality',
    title: { fr: 'Confidentialité et secret professionnel', en: 'Confidentiality and professional secrecy' },
    body: {
      fr: 'Les informations confiées lors des échanges sont traitées avec discrétion et dans le respect du secret professionnel applicable. Aucune information personnelle n’est partagée avec des tiers sans le consentement de la personne concernée, sauf obligation légale ou situation de danger grave et imminent nécessitant une protection.',
      en: 'Information shared during exchanges is treated discreetly and in accordance with applicable professional secrecy. No personal information is shared with third parties without the consent of the person concerned, except where required by law or in a situation of serious and imminent danger requiring protection.',
    },
  },
  {
    id: 'scope',
    title: { fr: 'Cadre d’intervention et limites', en: 'Scope of action and limits' },
    body: {
      fr: 'SOS SMB offre un espace d’écoute, d’accompagnement psychosocial et de sensibilisation. Ses services ne se substituent pas à une prise en charge médicale, psychiatrique ou d’urgence. En cas de danger immédiat, la personne doit contacter les services d’urgence compétents ou se rendre dans une structure de soins.',
      en: 'SOS SMB offers listening, psychosocial support and awareness. Its services do not replace medical, psychiatric or emergency care. In case of immediate danger, the person should contact the appropriate emergency services or go to a care facility.',
    },
  },
  {
    id: 'publisher',
    title: { fr: 'Éditeur du site', en: 'Site publisher' },
    body: {
      fr: 'Éditeur : SOS Santé Mentale et Bien-Être pour Tous (SOS SMB), Yaoundé, Cameroun. Contact : sos.smb5@gmail.com — +237 670 069 084.',
      en: 'Publisher: SOS Mental Health and Wellbeing for All (SOS SMB), Yaoundé, Cameroon. Contact: sos.smb5@gmail.com — +237 670 069 084.',
    },
  },
  {
    id: 'property',
    title: { fr: 'Propriété intellectuelle', en: 'Intellectual property' },
    body: {
      fr: 'Les textes, illustrations, marques et éléments graphiques présents sur ce site appartiennent à SOS SMB ou sont utilisés avec autorisation. Toute reproduction non autorisée est interdite. Les crédits des ressources tierces sont indiqués lorsqu’ils sont connus.',
      en: 'The texts, illustrations, trademarks and graphic elements on this site belong to SOS SMB or are used with permission. Unauthorised reproduction is prohibited. Credits for third-party resources are indicated where known.',
    },
  },
]

export const privacySections = [
  {
    id: 'controller',
    title: { fr: 'Responsable du traitement', en: 'Data controller' },
    body: {
      fr: 'Le responsable du traitement est SOS Santé Mentale et Bien-Être pour Tous (SOS SMB), Yaoundé, Cameroun. Contact : sos.smb5@gmail.com. Pour toute question relative aux données personnelles, vous pouvez contacter l’association à l’adresse sos.smb5@gmail.com.',
      en: 'The data controller is SOS Mental Health and Wellbeing for All (SOS SMB), Yaoundé, Cameroon. Contact: sos.smb5@gmail.com. For any question about personal data, you can contact the association at sos.smb5@gmail.com.',
    },
  },
  {
    id: 'data',
    title: { fr: 'Données collectées', en: 'Data collected' },
    body: {
      fr: 'Le site ne stocke pas les messages saisis dans les formulaires. Les champs remplis servent uniquement à préparer un message que vous choisissez d’envoyer via WhatsApp ou votre logiciel de messagerie. Les journaux techniques de l’hébergeur peuvent contenir des données de connexion.',
      en: 'The site does not store messages entered in forms. The fields are used only to prepare a message that you choose to send via WhatsApp or your email application. The hosting provider’s technical logs may contain connection data.',
    },
  },
  {
    id: 'purpose',
    title: { fr: 'Finalités et base légale', en: 'Purposes and legal basis' },
    body: {
      fr: 'Les informations transmises sont utilisées pour répondre à votre demande, vous orienter ou organiser un accompagnement. La base légale est votre consentement, exprimé lorsque vous envoyez volontairement le message. Vous pouvez retirer ce consentement à tout moment.',
      en: 'Information sent to us is used to answer your request, guide you or organise support. The legal basis is your consent, given when you voluntarily send the message. You may withdraw that consent at any time.',
    },
  },
  {
    id: 'retention',
    title: { fr: 'Durée de conservation', en: 'Retention period' },
    body: {
      fr: 'Les échanges reçus par WhatsApp ou par e-mail sont conservés uniquement le temps nécessaire au traitement de la demande et conformément aux obligations applicables.',
      en: 'Messages received via WhatsApp or email are kept only for as long as necessary to handle the request and in accordance with applicable obligations.',
    },
  },
  {
    id: 'rights',
    title: { fr: 'Vos droits', en: 'Your rights' },
    body: {
      fr: 'Vous pouvez demander l’accès à vos informations, leur rectification ou leur suppression, ou vous opposer à leur traitement. Pour exercer ces droits, écrivez à sos.smb5@gmail.com. Une réponse vous sera apportée dans les délais applicables.',
      en: 'You may request access to your information, its correction or deletion, or object to its processing. To exercise these rights, write to sos.smb5@gmail.com. A response will be provided within applicable timeframes.',
    },
  },
  {
    id: 'cookies',
    title: { fr: 'Cookies et stockage local', en: 'Cookies and local storage' },
    body: {
      fr: 'Ce site n’utilise pas de cookies publicitaires ni d’outil de mesure d’audience. Le navigateur conserve uniquement vos préférences de langue et de réduction des animations dans le stockage local, afin de respecter vos choix lors de votre prochaine visite.',
      en: 'This site does not use advertising cookies or audience measurement tools. Your browser only stores your language and reduced-motion preferences in local storage, so that your choices are respected on your next visit.',
    },
  },
  {
    id: 'third-parties',
    title: { fr: 'Services tiers', en: 'Third-party services' },
    body: {
      fr: 'L’envoi d’un message via WhatsApp implique l’utilisation du service WhatsApp, soumis à ses propres conditions et politique de confidentialité. Les polices de caractères sont chargées depuis Google Fonts ; ce service peut recevoir l’adresse IP de votre appareil. Une hébergement local des polices pourra être envisagé pour renforcer la confidentialité.',
      en: 'Sending a message via WhatsApp involves the WhatsApp service, subject to its own terms and privacy policy. Fonts are loaded from Google Fonts; that service may receive your device’s IP address. Local font hosting could be considered to strengthen privacy.',
    },
  },
]

export const donationOptions = [
  {
    id: 'once',
    tone: 'green',
    title: { fr: 'Don ponctuel', en: 'One-time donation' },
    text: {
      fr: 'Soutenir une action d’écoute, un atelier ou une campagne de sensibilisation selon les besoins exprimés par l’équipe.',
      en: 'Support a listening action, a workshop or an awareness campaign according to the team’s expressed needs.',
    },
  },
  {
    id: 'regular',
    tone: 'blue',
    title: { fr: 'Soutien régulier', en: 'Regular support' },
    text: {
      fr: 'Contribuer à la continuité des activités et à la planification des accompagnements dans la durée.',
      en: 'Contribute to the continuity of activities and to planning support over time.',
    },
  },
  {
    id: 'inkind',
    tone: 'purple',
    title: { fr: 'Don en nature', en: 'In-kind donation' },
    text: {
      fr: 'Mettre à disposition du matériel, un lieu, des compétences ou des services utiles aux actions de l’association.',
      en: 'Provide equipment, a venue, skills or services useful to the association’s actions.',
    },
  },
  {
    id: 'partnership',
    tone: 'green',
    title: { fr: 'Partenariat', en: 'Partnership' },
    text: {
      fr: 'Construire un partenariat institutionnel, scolaire, associatif ou entrepreneurial autour de la santé mentale.',
      en: 'Build an institutional, school, community or business partnership around mental health.',
    },
  },
]

export function formatFcfa(amount) {
  const formatted = new Intl.NumberFormat('fr-FR').format(Number(amount) || 0)
  return `${formatted} FCFA`
}

export const shopCategories = [
  { id: 'all', label: { fr: 'Tout voir', en: 'All items' } },
  { id: 'apparel', label: { fr: 'Tenues & Accessoires', en: 'Apparel & Accessories' } },
  { id: 'booklets', label: { fr: 'Collection 100% AGIR', en: '100% AGIR Booklets' } },
  { id: 'packs', label: { fr: 'Packs solidaires', en: 'Solidarity Packs' } },
]

export const shopProducts = [
  {
    id: 'polo-sos-smb',
    category: 'apparel',
    tone: 'green',
    price: 8500,
    badge: { fr: 'Tenue officielle', en: 'Official apparel' },
    title: {
      fr: 'Polo officiel SOS SMB',
      en: 'SOS SMB Official Polo',
    },
    subtitle: {
      fr: 'Vert forêt · Logo cœur & dos « Santé mentale et bien-être pour tous »',
      en: 'Forest green · Chest & back official emblem',
    },
    description: {
      fr: 'Polo en coton piqué vert forêt arborant l’emblème SOS SMB côté cœur et la devise au dos. Porter ce polo, c’est rendre la santé mentale visible et soutenir nos actions.',
      en: 'Forest-green piqué cotton polo featuring the SOS SMB emblem on the chest and back. Wearing it raises visibility for mental health while funding our fieldwork.',
    },
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      { src: '/images/shop/polo-face.webp', label: { fr: 'Face', en: 'Front' } },
      { src: '/images/shop/polo-dos.webp', label: { fr: 'Dos', en: 'Back' } },
    ],
  },
  {
    id: 'gilet-terrain-sos-smb',
    category: 'apparel',
    tone: 'blue',
    price: 12000,
    badge: { fr: 'Équipement terrain', en: 'Field gear' },
    title: {
      fr: 'Gilet de terrain SOS SMB',
      en: 'SOS SMB Field Vest',
    },
    subtitle: {
      fr: 'Kaki multipoches zippé · Logo poitrine & numéros d’écoute au dos',
      en: 'Khaki multi-pocket zip vest · Chest logo & helpline numbers on back',
    },
    description: {
      fr: 'Gilet multipoches robuste conçu pour les campagnes de sensibilisation, descentes communautaires et interventions en milieu scolaire. Affiche les lignes d’écoute officielles au dos.',
      en: 'Durable multi-pocket vest designed for awareness campaigns, community outreach and school visits. Displays the official listening lines on the back.',
    },
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      { src: '/images/shop/gilet-face.webp', label: { fr: 'Face', en: 'Front' } },
      { src: '/images/shop/gilet-dos.webp', label: { fr: 'Dos', en: 'Back' } },
    ],
  },
  {
    id: 'casquette-sos-smb',
    category: 'apparel',
    tone: 'purple',
    price: 4500,
    badge: { fr: 'Accessoire brodé', en: 'Embroidered accessory' },
    title: {
      fr: 'Casquette brodée SOS SMB',
      en: 'SOS SMB Embroidered Cap',
    },
    subtitle: {
      fr: 'Noire · Broderie SMB blanc & vert · Taille unique réglable',
      en: 'Black · White & green SMB embroidery · Adjustable one size',
    },
    description: {
      fr: 'Casquette noire résistante avec logo SMB et devise finement brodés à l’avant. Idéale pour les marches de sensibilisation, événements publics et activités quotidiennes.',
      en: 'Sturdy black cap with finely embroidered SMB logo and motto on the front. Ideal for awareness walks, public events and daily wear.',
    },
    sizes: [],
    images: [
      { src: '/images/shop/casquette.webp', label: { fr: 'Vue principale', en: 'Main view' } },
    ],
  },
  {
    id: 'pack-collection-agir',
    category: 'packs',
    tone: 'green',
    price: 6500,
    compareAtPrice: 7500,
    badge: { fr: 'Pack 3 livrets', en: '3-booklet pack' },
    title: {
      fr: 'Pack complet « Collection 100% AGIR »',
      en: 'Complete “100% AGIR Collection” Pack',
    },
    subtitle: {
      fr: 'Les 3 livrets imprimés officiels de SOS SMB réunis',
      en: 'All 3 official printed SOS SMB booklets together',
    },
    description: {
      fr: 'Réunit les trois publications de référence de l’association : Santé Mentale, Santé Mentale et Handicap, et Les Compétences Psychosociales. Idéal pour les familles, écoles et professionnels.',
      en: 'Brings together the association’s three reference publications: Mental Health, Mental Health & Disability, and Psychosocial Skills. Ideal for families, schools and practitioners.',
    },
    sizes: [],
    images: [
      { src: '/images/shop/collection-agir-pack.webp', label: { fr: 'Collection', en: 'Collection' } },
    ],
  },
  {
    id: 'livret-sante-mentale',
    category: 'booklets',
    tone: 'green',
    price: 2500,
    badge: { fr: 'Collection 100% AGIR', en: '100% AGIR Collection' },
    title: {
      fr: 'Livret — Santé Mentale',
      en: 'Booklet — Mental Health',
    },
    subtitle: {
      fr: 'La comprendre et pratiquer dans diverses situations pour son bien-être',
      en: 'Understanding and practising it across everyday situations for wellbeing',
    },
    description: {
      fr: 'Un guide clair et accessible produit par SOS SMB pour comprendre la santé mentale au quotidien, repérer les facteurs de fragilité et adopter des pratiques favorisant l’épanouissement.',
      en: 'A clear, accessible guide produced by SOS SMB to understand everyday mental health, recognise warning signs and adopt habits that support wellbeing.',
    },
    sizes: [],
    images: [
      { src: '/images/shop/livret-sante-mentale.webp', label: { fr: 'Couverture', en: 'Cover' } },
    ],
  },
  {
    id: 'livret-sante-mentale-handicap',
    category: 'booklets',
    tone: 'blue',
    price: 2500,
    badge: { fr: 'Collection 100% AGIR', en: '100% AGIR Collection' },
    title: {
      fr: 'Livret — Santé Mentale et Handicap',
      en: 'Booklet — Mental Health and Disability',
    },
    subtitle: {
      fr: 'Vivre son handicap de manière saine et épanouissante',
      en: 'Living with disability in a healthy and fulfilling way',
    },
    description: {
      fr: 'Destiné aux personnes en situation de handicap, à leurs familles et aux éducateurs : clés d’inclusion, estime de soi, accompagnement bienveillant et respect de la dignité.',
      en: 'Designed for people living with disabilities, their families and educators: keys to inclusion, self-esteem, caring support and respect for dignity.',
    },
    sizes: [],
    images: [
      { src: '/images/shop/livret-handicap.webp', label: { fr: 'Couverture', en: 'Cover' } },
    ],
  },
  {
    id: 'livret-competences-psychosociales',
    category: 'booklets',
    tone: 'purple',
    price: 2500,
    badge: { fr: 'Collection 100% AGIR', en: '100% AGIR Collection' },
    title: {
      fr: 'Livret — Les Compétences Psychosociales',
      en: 'Booklet — Psychosocial Skills',
    },
    subtitle: {
      fr: 'Les comprendre et pratiquer pour une bonne santé mentale',
      en: 'Understanding and practising them for mental health and healthy relationships',
    },
    description: {
      fr: 'Outil pratique pour développer la communication bienveillante, la gestion des émotions, l’empathie et la résolution constructive des conflits chez les jeunes comme chez les adultes.',
      en: 'A practical tool to build compassionate communication, emotional regulation, empathy and constructive conflict resolution for youth and adults alike.',
    },
    sizes: [],
    images: [
      { src: '/images/shop/livret-competences.webp', label: { fr: 'Couverture', en: 'Cover' } },
    ],
  },
]
