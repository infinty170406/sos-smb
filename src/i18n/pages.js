// Contenus éditoriaux des pages publiques — FR / EN
// Centralisés ici afin que la bascule de langue couvre l'intégralité de l'interface.

export const pages = {
  fr: {
    home: {
      meta: {
        title: 'Accueil',
        description:
          'SOS SMB — Un espace d’écoute, de soutien et d’accompagnement pour votre santé mentale et votre bien-être à Yaoundé et au Cameroun.',
      },
      hero: {
        eyebrow: 'Yaoundé, Cameroun · Depuis mai 2020',
        titleLead: 'Vous n’avez pas à tout porter',
        titleAccent: 'seul·e.',
        lead: 'Un espace d’écoute, de soutien et d’accompagnement pour votre santé mentale et votre bien-être.',
        primary: 'Besoin d’aide ?',
        secondary: 'Découvrir l’association',
        trust: ['Écoute sans jugement', 'Lignes de contact directes', 'Orientation vers les bons relais'],
        artAlt:
          'Illustration d’une jeune femme entourée de pensées tourbillonnantes qui se transforment en feuillage et en espoir.',
        scroll: 'Faire défiler pour découvrir',
      },
      helpBand: {
        eyebrow: 'Écoute & contact',
        title: 'Une voix de l’autre côté du fil.',
        text: 'Deux lignes téléphoniques et WhatsApp pour joindre l’association, poser une question ou demander une orientation.',
        note: 'Les disponibilités de l’équipe peuvent varier. En cas de danger immédiat, contactez les services d’urgence compétents.',
        whatsapp: 'Écrire sur WhatsApp',
        email: 'Écrire un e-mail',
      },
      intro: {
        eyebrow: 'Qui sommes-nous',
        title: 'S.O.S Santé Mentale et Bien-Être pour Tous (SOS SMB).',
        lead: 'Née en mai 2020 lors d’un éco-jogging d’élèves et d’étudiants au Mont Eloumden (Yaoundé), à l’initiative de Freddy Kloran Sardou UKPONG, l’association est régie par la loi n° 90/053 du 19 décembre 1990.',
        p1: 'Notre mission : offrir aux personnes et aux communautés en situation normale, de crise ou de souffrance, des services de soutien psychologique et émotionnel, d’éducation et de formation, afin de promouvoir leur santé mentale et leur bien-être.',
        p2: 'Nous développons une action holistique qui place l’approche psychologique au cœur de toutes les questions de développement — santé, éducation, formation, inclusion, médias, environnement et climat — pour un futur durable.',
        cta: 'Lire notre histoire complète',
        quote: 'Parce que la Santé est d’Abord Mentale.',
        quoteBy: 'SOS Santé Mentale et Bien-Être pour Tous',
        factsLabel: 'Repères',
      },
      paths: {
        eyebrow: 'Trois chemins',
        title: 'Trouver une écoute, comprendre, agir.',
        lead: 'Selon ce que vous traversez, l’association peut vous orienter vers un espace d’écoute, une ressource ou une manière de vous engager.',
        items: [
          {
            num: '01',
            title: 'Trouver une écoute',
            text: 'Parler à quelqu’un, déposer ce qui pèse et être orienté·e vers le relais adapté.',
            cta: 'Nous contacter',
            to: '/contact',
          },
          {
            num: '02',
            title: 'Comprendre sa santé',
            text: 'Accéder à des repères clairs sur l’anxiété, le stress, l’épuisement et les premiers gestes de soutien.',
            cta: 'Explorer les ressources',
            to: '/s-informer',
          },
          {
            num: '03',
            title: 'Agir ensemble',
            text: 'Rejoindre une action, proposer un partenariat ou soutenir les activités de l’association.',
            cta: 'Découvrir nos actions',
            to: '/programmes',
          },
        ],
      },
      domains: {
        eyebrow: 'Nos champs d’action',
        title: 'La santé mentale dans toutes les dimensions de la vie.',
        lead: 'De la clinique à la communauté, en passant par l’école, le travail et les politiques publiques : 22 axes structurent notre réflexion et nos actions.',
        searchPlaceholder: 'Rechercher un thème, un public, une situation…',
        empty: 'Aucun axe ne correspond à cette recherche.',
        cta: 'Voir les 22 axes en détail',
        count: 'axes affichés',
      },
      programs: {
        eyebrow: 'Programmes',
        title: 'Des espaces concrets pour écouter, prévenir et reconstruire.',
        lead: 'Chaque programme est pensé comme une porte d’entrée : un appel, un atelier, une rencontre ou une orientation.',
        cta: 'Tous nos programmes',
        audienceLabel: 'Pour qui',
        accessLabel: 'Comment y accéder',
      },
      listening: {
        eyebrow: 'Écoute & accompagnement',
        title: 'Un espace pour déposer ce qui pèse.',
        lead: 'L’écoute n’est pas un conseil rapide. C’est un temps pour accueillir votre parole, comprendre votre situation et construire le prochain pas.',
        quote: '« Parler, c’est déjà commencer à mettre des mots sur ce qui nous traverse. »',
        quoteBy: 'Principe d’accompagnement SOS SMB',
        steps: [
          {
            num: '1',
            title: 'Prendre contact',
            text: 'Un appel, un message WhatsApp ou un e-mail. Vous choisissez le canal qui vous met le plus à l’aise.',
          },
          {
            num: '2',
            title: 'Écouter et comprendre',
            text: 'Un temps d’échange confidentiel pour clarifier votre besoin et identifier les ressources utiles.',
          },
          {
            num: '3',
            title: 'Orienter',
            text: 'Vers un accompagnement interne, un atelier, un professionnel ou une structure adaptée lorsque cela est nécessaire.',
          },
        ],
        breathingTitle: 'Une minute pour respirer',
        breathingText: 'Un exercice guidé de cohérence cardiaque, à faire à votre rythme. Il ne remplace pas un soin.',
      },
      news: {
        eyebrow: 'Actualités & récits',
        title: 'Des mots pour comprendre, des actions pour avancer.',
        lead: 'Guides, regards sur le terrain et repères pratiques pour prendre soin de sa santé mentale.',
        cta: 'Toutes les actualités',
        featured: 'À la une',
      },
      resources: {
        eyebrow: 'S’informer',
        title: 'Des ressources claires, accessibles, sans jargon.',
        lead: 'Comprendre l’anxiété, soutenir un proche, traverser une crise : des repères pour vous et votre entourage.',
        cta: 'Toutes les ressources',
      },
      engage: {
        eyebrow: 'S’engager',
        title: 'Il y a plusieurs façons de faire partie du mouvement.',
        lead: 'Donner du temps, partager une compétence, ouvrir un lieu, construire un partenariat : chaque contribution compte.',
        volunteerTitle: 'Devenir bénévole',
        volunteerText: 'Rejoindre une équipe, être formé·e à l’écoute et participer aux actions de proximité.',
        volunteerCta: 'Découvrir le bénévolat',
        partnerTitle: 'Devenir partenaire',
        partnerText: 'Écoles, entreprises, associations, institutions : construisons ensemble des actions utiles.',
        partnerCta: 'Proposer un partenariat',
      },
      donate: {
        eyebrow: 'Faire un don ?',
        title: 'Votre soutien rend nos actions possibles.',
        lead: 'Nous souhaitons apporter une contribution essentielle dans la société à travers nos actions, mais nous sommes limités par les ressources matérielles et financières. Votre donation est d’une importance capitale, particulièrement pour la production des ressources de sensibilisation, d’éducation, de formation et d’information (livrets, guides, formation, accompagnement).',
        primary: 'Faire un don',
        secondary: 'Nous contacter',
        note: 'Les modalités de don sont présentées de manière transparente. Aucun paiement en ligne n’est traité directement par ce site.',
      },
    },

    about: {
      meta: {
        title: 'Qui sommes-nous',
        description:
          'L’histoire, la mission, les valeurs et l’équipe de SOS Santé Mentale et Bien-Être pour Tous, association camerounaise née à Yaoundé en mai 2020.',
      },
      hero: {
        eyebrow: 'Qui sommes-nous',
        title: 'Une alliance humaine née sur les hauteurs de Yaoundé.',
        lead: 'SOS SMB est une association camerounaise d’écoute, de soutien psychosocial et de sensibilisation en santé mentale. Elle est née d’une rencontre, d’une marche et d’une conviction : personne ne devrait porter seul·e ce qui l’habite.',
        quote: '« Écouter — Accompagner — Rétablir »',
        quoteBy: 'Devise de l’association',
        caption: 'Une initiative ancrée à Yaoundé, ouverte aux communautés du Cameroun.',
      },
      timeline: {
        eyebrow: 'Notre histoire',
        title: 'Du sommet du Mont Eloumden au cœur des quartiers.',
        lead: 'Quelques étapes qui racontent la construction de l’association.',
      },
      mission: {
        eyebrow: 'Mission & vision',
        title: 'Ce qui nous met en mouvement.',
        lead: 'Placer la santé mentale et l’approche psychologique au cœur de toutes les questions de développement pour améliorer durablement la qualité de vie.',
        items: [
          {
            title: 'Notre mission',
            text: 'Offrir aux personnes et aux communautés en situation normale, de crise ou de souffrance, des services de soutien psychologique et émotionnel, ainsi que d’éducation et de formation, afin de promouvoir leur santé mentale et leur bien-être, tout en favorisant l’implication de l’approche psychologique au cœur de toutes les questions de développement.',
          },
          {
            title: 'Notre vision',
            text: 'Bâtir une société inclusive et solidaire dans laquelle la santé mentale est un droit pour tous, valorisée et intégrée dans toutes les politiques de développement, et où chaque personne, sans stigmatisation et quelle que soit sa situation, a accès aux services de santé mentale, d’éducation, de formation et d’accompagnement pour vivre pleinement et dignement.',
          },
          {
            title: 'Notre approche holistique',
            text: 'Relier la santé mentale à la santé globale, l’éducation, la formation professionnelle, l’insertion socio-économique, la famille, la culture, les médias, l’environnement et le climat afin d’apporter des solutions durables.',
          },
          {
            title: 'Notre ancrage communautaire',
            text: 'Mobiliser les jeunes, les écoles, les universités, les familles, les milieux professionnels et les acteurs locaux au Cameroun à travers des descentes de terrain, des ateliers et des outils pratiques.',
          },
        ],
      },
      values: {
        eyebrow: 'Nos valeurs',
        title: 'Dix repères pour guider nos gestes.',
        lead: 'Ces valeurs structurent la posture de l’association, de l’accueil à l’orientation.',
      },
      team: {
        eyebrow: 'L’équipe',
        title: 'Des visages, une exigence commune.',
        lead: 'L’association s’appuie sur son fondateur, des professionnels, des pairs aidants et des bénévoles engagés.',
        note: 'Les portraits et qualifications des autres membres de l’équipe seront publiés après validation par l’association. Aucune identité n’est présentée sans accord.',
        founderLabel: 'Fondateur',
        teamNote: 'Vous souhaitez rejoindre l’équipe ou proposer vos compétences ?',
        teamCta: 'Nous écrire',
      },
      activities: {
        eyebrow: 'Nos activités',
        title: 'Une présence qui prend plusieurs formes.',
        lead: 'Selon les besoins et les disponibilités, l’association développe des actions complémentaires.',
        items: [
          {
            title: 'Écoute individuelle',
            text: 'Temps d’échange et d’orientation par téléphone, WhatsApp ou en présentiel.',
          },
          {
            title: 'Ateliers collectifs',
            text: 'Groupes de parole et ateliers autour du stress, des émotions, du deuil et de la résilience.',
          },
          {
            title: 'Sensibilisation',
            text: 'Interventions en milieu scolaire, universitaire, communautaire et professionnel.',
          },
          {
            title: 'Plaidoyer',
            text: 'Participation aux réflexions sur les droits et les politiques de santé mentale au Cameroun.',
          },
        ],
      },
      cta: {
        eyebrow: 'Aller plus loin',
        title: 'Découvrir nos programmes ou nous écrire.',
        text: 'Vous cherchez un accompagnement, une intervention ou un partenariat ? L’équipe vous répond selon ses disponibilités.',
        primary: 'Voir les programmes',
        secondary: 'Nous contacter',
      },
    },

    programs: {
      meta: {
        title: 'Programmes',
        description:
          'Écoute, groupes de parole, sensibilisation scolaire, intervention de crise et plaidoyer : les programmes de SOS SMB au Cameroun.',
      },
      hero: {
        eyebrow: 'Programmes & actions',
        title: 'Des réponses humaines, concrètes et reliées entre elles.',
        lead: 'Aucune porte d’entrée ne ressemble à une autre. Nous proposons plusieurs formats pour rejoindre les personnes là où elles se trouvent.',
      },
      pillars: {
        eyebrow: 'Nos programmes',
        title: 'Cinq portes d’entrée.',
        lead: 'Chaque programme précise son public et ses modalités d’accès. Les disponibilités sont confirmées par l’équipe au moment du contact.',
        audienceLabel: 'Public',
        accessLabel: 'Accès',
      },
      axes: {
        eyebrow: 'Champs d’action',
        title: 'Les 22 axes thématiques de SOS SMB.',
        lead: 'Un cadre de réflexion et d’action qui couvre les différentes étapes de la vie et les contextes de vulnérabilité.',
        searchPlaceholder: 'Rechercher un axe, un mot-clé…',
        empty: 'Aucun axe ne correspond à votre recherche.',
      },
      process: {
        eyebrow: 'Comment nous joindre',
        title: 'Un premier pas, puis un chemin.',
        lead: 'Le processus est simple et respectueux de votre rythme.',
        steps: [
          {
            num: '1',
            title: 'Prendre contact',
            text: 'Appelez une ligne, écrivez sur WhatsApp ou envoyez un e-mail. Dites-nous simplement ce qui vous amène.',
          },
          {
            num: '2',
            title: 'Clarifier le besoin',
            text: 'Un échange permet de comprendre votre situation, vos attentes et les ressources disponibles.',
          },
          {
            num: '3',
            title: 'Être orienté·e',
            text: 'Selon la demande, une écoute, un atelier, un accompagnement ou une orientation vers un professionnel est proposé.',
          },
        ],
      },
      faq: {
        eyebrow: 'Questions fréquentes',
        title: 'Ce qu’il est utile de savoir avant de nous contacter.',
        items: [
          {
            q: 'SOS SMB est-il un service d’urgence ?',
            a: 'Non. SOS SMB propose une écoute et un accompagnement psychosocial. En cas de danger immédiat, contactez les services d’urgence compétents ou rendez-vous dans une structure de soins.',
          },
          {
            q: 'Les échanges sont-ils confidentiels ?',
            a: 'Les échanges sont traités avec discrétion et dans le respect du secret professionnel applicable. Aucune information n’est partagée avec des tiers sans consentement, sauf obligation légale ou danger grave et imminent.',
          },
          {
            q: 'Les services sont-ils gratuits ?',
            a: 'Les modalités et les éventuels coûts sont à confirmer directement avec l’équipe. Le site ne présente pas de tarif non validé.',
          },
          {
            q: 'Comment proposer une intervention dans une école ou une entreprise ?',
            a: 'Écrivez-nous via la page Contact en précisant le contexte, le public et vos attentes. L’équipe étudiera la demande.',
          },
          {
            q: 'Puis-je venir sans parler ?',
            a: 'Oui. Vous pouvez prendre le temps qu’il vous faut. L’écoute commence par respecter votre rythme et votre silence.',
          },
        ],
      },
      cta: {
        eyebrow: 'Un besoin particulier ?',
        title: 'Construisons une réponse adaptée.',
        text: 'Pour une demande personnelle, une intervention ou un partenariat, écrivez-nous.',
        primary: 'Nous contacter',
        secondary: 'Découvrir le bénévolat',
      },
    },

    news: {
      meta: {
        title: 'Actualités',
        description:
          'Articles, guides et regards de SOS SMB sur la santé mentale, l’écoute et l’accompagnement des communautés au Cameroun.',
      },
      hero: {
        eyebrow: 'Actualités & récits',
        title: 'Les mots du terrain et les chemins du rétablissement.',
        lead: 'Des contenus éditoriaux pour comprendre, s’outiller et suivre les actions de l’association.',
      },
      featuredLabel: 'À la une',
      searchPlaceholder: 'Rechercher un article…',
      allCategories: 'Tous les sujets',
      empty: 'Aucun article ne correspond à votre recherche.',
      resultLabel: 'article(s)',
      listTitle: 'Tous les articles',
      readTime: 'min de lecture',
      by: 'Par',
      cta: {
        title: 'Recevoir les prochaines publications ?',
        text: 'Aucune infolettre automatisée n’est encore en place. Écrivez-nous pour être informé·e des prochaines ressources.',
        action: 'Nous écrire',
      },
    },

    article: {
      back: 'Retour aux actualités',
      summary: 'L’essentiel',
      keyPoints: 'À retenir',
      share: 'Partager',
      shareWhatsapp: 'Partager sur WhatsApp',
      related: 'Poursuivre la lecture',
      helpTitle: 'Ce sujet fait écho à ce que vous traversez ?',
      helpText: 'Vous pouvez nous appeler ou nous écrire. Si vous êtes en danger immédiat, contactez les services d’urgence compétents.',
      helpCall: 'Appeler une ligne',
      helpContact: 'Nous écrire',
      notFoundTitle: 'Article introuvable',
      notFoundText: 'Cet article n’existe pas ou a été déplacé.',
      readingComfort: 'Lecture confortable',
      publishedOn: 'Publié le',
      byline: 'La rédaction SOS SMB',
    },

    resources: {
      meta: {
        title: 'S’informer',
        description:
          'Guides et ressources de SOS SMB pour comprendre l’anxiété, le stress, l’épuisement et mieux soutenir un proche.',
      },
      hero: {
        eyebrow: 'Centre de ressources',
        title: 'Comprendre pour s’apaiser, s’informer pour agir.',
        lead: 'Des repères accessibles pour vous, vos proches et les personnes que vous accompagnez. Ces contenus ne remplacent pas un avis professionnel.',
        searchPlaceholder: 'Rechercher un thème, une situation, un mot-clé…',
        all: 'Toutes les ressources',
      },
      featured: 'Ressource à découvrir',
      filterLabel: 'Catégories',
      typeLabel: 'Types de ressources',
      empty: 'Aucune ressource ne correspond à votre recherche.',
      allTitle: 'Toutes les ressources',
      readLabel: 'Lire la ressource',
      breathing: {
        eyebrow: 'Pause guidée',
        title: 'Un instant pour respirer.',
        text: 'Un exercice de cohérence cardiaque simple, à faire à votre rythme. Arrêtez si vous ressentez une gêne.',
      },
      detail: {
        back: 'Retour aux ressources',
        keyPoints: 'Points clés',
        readingTime: 'Temps de lecture',
        updated: 'Mise à jour',
        helpTitle: 'Besoin d’en parler ?',
        helpText: 'Une ressource ne remplace pas un échange humain. Vous pouvez nous contacter ou appeler une ligne.',
        related: 'Ressources associées',
        printNote: 'Vous préférez une version imprimée ? Écrivez-nous pour demander un format adapté.',
      },
      notFoundTitle: 'Ressource introuvable',
      notFoundText: 'Cette ressource n’existe pas ou a été déplacée.',
      cta: {
        title: 'Une question qui reste sans réponse ?',
        text: 'L’équipe peut vous orienter vers la ressource ou le professionnel adapté.',
        action: 'Nous contacter',
      },
    },

    donate: {
      meta: {
        title: 'Faire un don',
        description:
          'Soutenir les actions d’écoute, de sensibilisation et d’accompagnement de SOS SMB au Cameroun. Modalités transparentes, sans paiement en ligne sur ce site.',
      },
      hero: {
        eyebrow: 'Faire un don ?',
        title: 'Donner les moyens d’agir.',
        lead: 'Votre don finance les livrets, les formations et l’accompagnement des personnes qui nous sollicitent au Cameroun.',
        quote: '« Parce que la Santé est d’Abord Mentale. »',
        quoteBy: 'S.O.S Santé Mentale et Bien-Être pour Tous',
        caption: 'Un soutien concret pour produire nos livrets, guides, formations et accompagnements.',
      },
      options: {
        eyebrow: 'Façons de contribuer',
        title: 'Choisissez la forme de soutien qui vous ressemble.',
        lead: 'Un don ponctuel, un soutien régulier, un apport en nature ou un partenariat : chaque voie est utile.',
      },
      payment: {
        eyebrow: 'Moyens de paiement',
        title: 'Mobile Money : les étapes.',
        lead: 'Les numéros de collecte dédiés aux dons ne sont pas publiés tant qu’ils n’ont pas été confirmés par l’association. Contactez-nous pour obtenir les informations officielles.',
        pending: 'Coordonnées communiquées sur demande',
        stepLabel: 'Étape',
        steps: [
          'Contactez l’association par téléphone, WhatsApp ou e-mail pour obtenir le numéro de collecte officiel.',
          'Depuis votre téléphone, choisissez l’option « Transfert d’argent » de votre opérateur (MTN ou Orange).',
          'Saisissez le numéro communiqué par l’équipe, le montant et validez l’opération.',
          'Conservez le reçu et transmettez-le à l’association pour permettre le suivi de votre don.',
        ],
        mtn: 'MTN Mobile Money',
        orange: 'Orange Money',
        contactCta: 'Demander le numéro officiel',
        warning:
          'Ne transférez jamais d’argent à un numéro qui ne vous a pas été confirmé directement par SOS SMB. En cas de doute, appelez l’une des lignes officielles.',
      },
      transparency: {
        eyebrow: 'Transparence',
        title: 'Ce à quoi nous nous engageons.',
        items: [
          'Indiquer clairement l’usage prévu des contributions lorsque cela est possible.',
          'Communiquer les numéros et canaux officiels uniquement après validation.',
          'Remettre un reçu lorsque les modalités le permettent.',
          'Publier progressivement les informations de suivi et les rapports disponibles.',
        ],
        note: 'Les montants, rapports annuels et indicateurs d’impact ne sont pas publiés sur ce site tant qu’ils n’ont pas été validés par l’association.',
      },
      corporate: {
        eyebrow: 'Entreprises & institutions',
        title: 'Construire un partenariat durable.',
        text: 'Vous êtes une entreprise, une fondation, une école ou une institution ? Parlons d’un partenariat, d’un mécénat ou d’une action de sensibilisation.',
        action: 'Proposer un partenariat',
      },
      cta: {
        title: 'Une question sur les dons ?',
        text: 'L’équipe vous répond et vous transmet les informations officielles.',
        action: 'Nous contacter',
      },
    },

    contact: {
      meta: {
        title: 'Contact',
        description:
          'Contacter SOS SMB à Yaoundé : lignes téléphoniques, WhatsApp, e-mail et formulaire de contact respectueux de la confidentialité.',
      },
      hero: {
        eyebrow: 'Contact & écoute',
        title: 'Parlez-nous. Nous vous lisons avec attention.',
        lead: 'Une question, un besoin d’orientation, une proposition de partenariat : vous pouvez nous joindre par téléphone, WhatsApp ou e-mail. Les messages ne sont pas stockés par ce site.',
        note: 'Ce site ne remplace pas un service d’urgence.',
      },
      form: {
        title: 'Préparer un message',
        text: 'Remplissez les champs ci-dessous. Votre message sera préparé dans WhatsApp ou votre messagerie : vous choisissez de l’envoyer.',
        namePlaceholder: 'Votre nom ou un pseudonyme',
        phonePlaceholder: '+237 …',
        emailPlaceholder: 'vous@exemple.com',
        messagePlaceholder: 'Ce que vous souhaitez partager, avec vos mots…',
        submitWhatsapp: 'Préparer sur WhatsApp',
        submitEmail: 'Préparer par e-mail',
      },
      channels: {
        eyebrow: 'Nous joindre',
        title: 'Les canaux directs.',
        phoneLabel: 'Téléphone',
        whatsappLabel: 'WhatsApp',
        whatsappText: 'Écrire un message ou une note vocale',
        emailLabel: 'E-mail',
        locationLabel: 'Localisation',
        availability:
          'Les disponibilités de l’équipe peuvent varier. Si vous ne joignez personne, laissez un message ou écrivez sur WhatsApp.',
        privacyLabel: 'Confidentialité',
        privacyText:
          'Les informations transmises servent uniquement à répondre à votre demande. Évitez de partager des détails sensibles si vous n’êtes pas à l’aise.',
      },
      emergency: {
        title: 'En situation d’urgence',
        text: 'Si vous ou une autre personne êtes en danger immédiat, contactez les services d’urgence compétents ou rendez-vous dans une structure de soins. SOS SMB n’est pas un service d’urgence médicale.',
      },
    },

    volunteer: {
      meta: {
        title: 'Bénévolat',
        description:
          'Rejoindre l’équipe de bénévoles de SOS SMB : écoute, sensibilisation, logistique, communication et accompagnement des actions.',
      },
      hero: {
        eyebrow: 'Bénévolat & engagement',
        title: 'Prêter son oreille, c’est déjà agir.',
        lead: 'L’association grandit grâce à des personnes qui donnent du temps, une compétence ou une présence. Il y a plusieurs façons de contribuer.',
        note: 'Les missions et disponibilités sont précisées avec l’équipe lors d’un premier échange.',
      },
      roles: {
        eyebrow: 'Missions',
        title: 'Quelques façons de contribuer.',
        lead: 'Ces familles de missions sont indicatives. Les besoins réels sont confirmés avec l’équipe.',
        items: [
          {
            title: 'Écoute & pair-aidance',
            text: 'Participer à des temps d’écoute, après échange et orientation avec l’équipe.',
          },
          {
            title: 'Sensibilisation & terrain',
            text: 'Aider à organiser et animer des rencontres dans les écoles, universités et communautés.',
          },
          {
            title: 'Logistique & événements',
            text: 'Soutenir l’organisation matérielle des ateliers et des actions de proximité.',
          },
          {
            title: 'Communication & numérique',
            text: 'Contribuer à la création de contenus, à la documentation et à la présence en ligne.',
          },
        ],
      },
      process: {
        eyebrow: 'Le parcours',
        title: 'Un engagement accompagné.',
        lead: 'Nous prenons le temps de comprendre votre motivation et de clarifier les attentes réciproques.',
        steps: [
          { num: '1', title: 'Prendre contact', text: 'Écrivez-nous en précisant le type de mission qui vous intéresse.' },
          { num: '2', title: 'Échanger', text: 'Un premier échange permet de vérifier les besoins, vos disponibilités et vos compétences.' },
          { num: '3', title: 'Être orienté·e', text: 'Selon les besoins de l’association, une mission et un accompagnement sont proposés.' },
        ],
      },
      commitments: {
        eyebrow: 'Notre cadre',
        title: 'Ce que nous souhaitons construire ensemble.',
        items: [
          'Une écoute respectueuse, sans jugement et attentive aux limites de chacun.',
          'Le respect de la confidentialité des personnes accompagnées.',
          'Une clarification des rôles et des attentes avant toute mission.',
          'Un droit de retrait et la possibilité de dire non sans justification.',
          'Une orientation vers un professionnel lorsque la situation le nécessite.',
        ],
        note: 'Aucune formation, certification ou gratification n’est promise sur ce site sans confirmation préalable de l’association.',
      },
      form: {
        title: 'Proposer votre candidature',
        text: 'Le formulaire prépare un message. Vous choisissez ensuite de l’envoyer par WhatsApp ou par e-mail.',
        motivation: 'Votre motivation',
        motivationPlaceholder: 'Pourquoi souhaitez-vous vous engager ? Avec vos mots.',
        availability: 'Disponibilités',
        availabilityPlaceholder: 'Ex. : week-ends, quelques heures par mois…',
        experience: 'Expériences ou compétences utiles',
        experiencePlaceholder: 'Facultatif : compétences, expériences, langues…',
      },
      faq: {
        eyebrow: 'Questions fréquentes',
        title: 'Avant de candidater.',
        items: [
          {
            q: 'Faut-il être psychologue pour devenir bénévole ?',
            a: 'Non. Les missions sont variées. Les rôles d’écoute sont encadrés et attribués après échange avec l’équipe.',
          },
          {
            q: 'Y a-t-il une formation prévue ?',
            a: 'Les modalités de formation sont précisées par l’équipe selon les missions. Aucune formation n’est promise automatiquement.',
          },
          {
            q: 'Puis-je proposer une mission ponctuelle ?',
            a: 'Oui, selon les besoins. Indiquez vos disponibilités et le type de contribution que vous proposez.',
          },
        ],
      },
      cta: {
        title: 'Une question avant de vous lancer ?',
        text: 'Écrivez-nous : nous vous répondrons selon les disponibilités de l’équipe.',
        action: 'Nous contacter',
      },
    },

    legal: {
      meta: {
        title: 'Mentions légales',
        description: 'Informations légales, statut associatif et cadre déontologique de SOS SMB.',
      },
      hero: {
        eyebrow: 'Informations légales',
        title: 'Transparence, secret et protection des personnes.',
        lead: 'Cette page rassemble les informations disponibles sur le statut de l’association et le cadre de ses interventions.',
      },
      privacyLink: 'Lire la politique de confidentialité',
    },

    privacy: {
      meta: {
        title: 'Confidentialité',
        description:
          'Politique de confidentialité de SOS SMB : données traitées, formulaires, stockage local et droits des personnes.',
      },
      hero: {
        eyebrow: 'Protection des données',
        title: 'Votre parole, vos informations, vos droits.',
        lead: 'Cette politique explique simplement quelles informations sont utilisées lorsque vous naviguez sur ce site ou nous contactez.',
        note: 'Les éléments entre crochets doivent être complétés avec l’association et son hébergeur avant la mise en production.',
      },
      contactTitle: 'Une question sur vos données ?',
      contactText: 'Écrivez à sos.smb5@gmail.com en précisant l’objet de votre demande.',
      contactAction: 'Écrire un e-mail',
    },

    notFound: {
      eyebrow: 'Page introuvable',
      title: 'Cette page n’existe pas ou a été déplacée.',
      text: 'Revenez à l’accueil ou utilisez la navigation pour retrouver votre chemin.',
      action: 'Retour à l’accueil',
    },
  },

  en: {
    home: {
      meta: {
        title: 'Home',
        description:
          'SOS SMB — A space for listening, support and guidance for your mental health and wellbeing in Yaoundé and across Cameroon.',
      },
      hero: {
        eyebrow: 'Yaoundé, Cameroon · Since May 2020',
        titleLead: 'You do not have to carry everything',
        titleAccent: 'alone.',
        lead: 'A space for listening, support and guidance for your mental health and wellbeing.',
        primary: 'Need help?',
        secondary: 'Discover the association',
        trust: ['Listening without judgement', 'Direct contact lines', 'Referral to the right support'],
        artAlt:
          'Illustration of a young woman surrounded by swirling thoughts that turn into foliage and hope.',
        scroll: 'Scroll to discover',
      },
      helpBand: {
        eyebrow: 'Listening & contact',
        title: 'A voice on the other end of the line.',
        text: 'Two phone lines and WhatsApp to reach the association, ask a question or request guidance.',
        note: 'The team’s availability may vary. In case of immediate danger, contact the appropriate emergency services.',
        whatsapp: 'Write on WhatsApp',
        email: 'Send an email',
      },
      intro: {
        eyebrow: 'Who we are',
        title: 'An association born from a walk, carried by a conviction.',
        lead: 'In May 2020, a hike on Mount Eloumden opened a space for young people facing stress and loneliness to speak. SOS SMB grew from that encounter.',
        p1: 'Since then, the association has worked to make mental health more visible, accessible and dignified in Cameroon. It offers listening, workshops, awareness and referral to appropriate resources.',
        p2: 'Our approach connects the person, their community and professionals. It recognises the complexity of every story and the legitimacy of every form of suffering.',
        cta: 'Read our story',
        quote: 'Mental health is not a luxury. It is an essential dimension of health.',
        quoteBy: 'SOS SMB',
        factsLabel: 'Landmarks',
      },
      paths: {
        eyebrow: 'Three paths',
        title: 'Find a listening ear, understand, act.',
        lead: 'Depending on what you are going through, the association can guide you towards a listening space, a resource or a way to get involved.',
        items: [
          {
            num: '01',
            title: 'Find someone to listen',
            text: 'Talk to someone, set down what feels heavy and be guided towards the right support.',
            cta: 'Contact us',
            to: '/contact',
          },
          {
            num: '02',
            title: 'Understand your health',
            text: 'Access clear guidance on anxiety, stress, burnout and first steps to support someone.',
            cta: 'Explore resources',
            to: '/s-informer',
          },
          {
            num: '03',
            title: 'Act together',
            text: 'Join an action, propose a partnership or support the association’s work.',
            cta: 'Discover our actions',
            to: '/programmes',
          },
        ],
      },
      domains: {
        eyebrow: 'Our areas of action',
        title: 'Mental health in every dimension of life.',
        lead: 'From clinical care to community life, school, work and public policy: 22 areas shape our thinking and our actions.',
        searchPlaceholder: 'Search a theme, an audience, a situation…',
        empty: 'No area matches this search.',
        cta: 'See all 22 areas',
        count: 'areas shown',
      },
      programs: {
        eyebrow: 'Programs',
        title: 'Concrete spaces to listen, prevent and rebuild.',
        lead: 'Each programme is designed as a doorway: a call, a workshop, a meeting or a referral.',
        cta: 'All our programmes',
        audienceLabel: 'For whom',
        accessLabel: 'How to access',
      },
      listening: {
        eyebrow: 'Listening & support',
        title: 'A space to set down what feels heavy.',
        lead: 'Listening is not quick advice. It is time to welcome your words, understand your situation and build the next step.',
        quote: '“Speaking is already beginning to put words to what moves within us.”',
        quoteBy: 'SOS SMB support principle',
        steps: [
          {
            num: '1',
            title: 'Get in touch',
            text: 'A call, a WhatsApp message or an email. You choose the channel that feels most comfortable.',
          },
          {
            num: '2',
            title: 'Listen and understand',
            text: 'A confidential conversation to clarify your need and identify useful resources.',
          },
          {
            num: '3',
            title: 'Refer',
            text: 'To internal support, a workshop, a professional or an appropriate structure when needed.',
          },
        ],
        breathingTitle: 'One minute to breathe',
        breathingText: 'A guided cardiac coherence exercise, at your own pace. It does not replace care.',
      },
      news: {
        eyebrow: 'News & stories',
        title: 'Words to understand, actions to move forward.',
        lead: 'Guides, field perspectives and practical landmarks for caring for your mental health.',
        cta: 'All news',
        featured: 'Featured',
      },
      resources: {
        eyebrow: 'Learn',
        title: 'Clear, accessible resources, without jargon.',
        lead: 'Understanding anxiety, supporting someone, getting through a crisis: guidance for you and those around you.',
        cta: 'All resources',
      },
      engage: {
        eyebrow: 'Get involved',
        title: 'There are many ways to be part of the movement.',
        lead: 'Give time, share a skill, open a space, build a partnership: every contribution counts.',
        volunteerTitle: 'Become a volunteer',
        volunteerText: 'Join a team, receive listening guidance and take part in community actions.',
        volunteerCta: 'Discover volunteering',
        partnerTitle: 'Become a partner',
        partnerText: 'Schools, businesses, associations, institutions: let us build useful actions together.',
        partnerCta: 'Propose a partnership',
      },
      donate: {
        eyebrow: 'Support SOS SMB',
        title: 'Your support gives listening more time.',
        lead: 'Donations contribute to the association’s work: welcoming people, workshops, awareness, referral and resource development.',
        primary: 'Donate',
        secondary: 'Contact us',
        note: 'Donation arrangements are presented transparently. No online payment is processed directly by this site.',
      },
    },

    about: {
      meta: {
        title: 'Who we are',
        description:
          'The history, mission, values and team of SOS Mental Health and Wellbeing for All, a Cameroonian association born in Yaoundé in May 2020.',
      },
      hero: {
        eyebrow: 'Who we are',
        title: 'A human alliance born on the heights of Yaoundé.',
        lead: 'SOS SMB is a Cameroonian association for listening, psychosocial support and mental health awareness. It was born from an encounter, a walk and a conviction: no one should carry alone what lives within them.',
        quote: '“Listen — Support — Restore”',
        quoteBy: 'The association’s motto',
        caption: 'An initiative rooted in Yaoundé, open to communities across Cameroon.',
      },
      timeline: {
        eyebrow: 'Our story',
        title: 'From the summit of Mount Eloumden to the heart of neighbourhoods.',
        lead: 'A few milestones that tell the story of the association.',
      },
      mission: {
        eyebrow: 'Mission & vision',
        title: 'What moves us.',
        lead: 'One requirement runs through our actions: making mental health more visible, more accessible and more respectful of everyone’s dignity.',
        items: [
          {
            title: 'Our mission',
            text: 'Offer spaces for listening, psychosocial support and education to restore the psychological balance of individuals and communities.',
          },
          {
            title: 'Our vision',
            text: 'An inclusive and supportive society where mental health is recognised as an essential dimension of health and public policy.',
          },
          {
            title: 'Our approach',
            text: 'Connect the individual, their community and professionals, adapting each response to the context and the person’s pace.',
          },
          {
            title: 'Our roots',
            text: 'Train local relays and work with schools, families and local actors to create a lasting network.',
          },
        ],
      },
      values: {
        eyebrow: 'Our values',
        title: 'Ten landmarks to guide our actions.',
        lead: 'These values shape the association’s stance, from welcome to referral.',
      },
      team: {
        eyebrow: 'The team',
        title: 'Faces, a shared requirement.',
        lead: 'The association relies on its founder, professionals, peer supporters and committed volunteers.',
        note: 'Portraits and qualifications of other team members will be published after validation by the association. No identity is presented without consent.',
        founderLabel: 'Founder',
        teamNote: 'Would you like to join the team or offer your skills?',
        teamCta: 'Write to us',
      },
      activities: {
        eyebrow: 'Our activities',
        title: 'A presence that takes many forms.',
        lead: 'Depending on needs and availability, the association develops complementary actions.',
        items: [
          {
            title: 'Individual listening',
            text: 'Conversations and guidance by phone, WhatsApp or in person.',
          },
          {
            title: 'Collective workshops',
            text: 'Peer groups and workshops on stress, emotions, grief and resilience.',
          },
          {
            title: 'Awareness',
            text: 'Sessions in schools, universities, communities and workplaces.',
          },
          {
            title: 'Advocacy',
            text: 'Contributing to reflection on mental health rights and policy in Cameroon.',
          },
        ],
      },
      cta: {
        eyebrow: 'Go further',
        title: 'Discover our programmes or write to us.',
        text: 'Looking for support, a session or a partnership? The team will reply according to its availability.',
        primary: 'See programmes',
        secondary: 'Contact us',
      },
    },

    programs: {
      meta: {
        title: 'Programs',
        description:
          'Listening, peer groups, school awareness, crisis response and advocacy: SOS SMB’s programmes in Cameroon.',
      },
      hero: {
        eyebrow: 'Programs & actions',
        title: 'Human, concrete and connected responses.',
        lead: 'No doorway looks the same. We offer several formats to reach people where they are.',
      },
      pillars: {
        eyebrow: 'Our programmes',
        title: 'Five doorways.',
        lead: 'Each programme sets out its audience and access arrangements. Availability is confirmed by the team at the time of contact.',
        audienceLabel: 'Audience',
        accessLabel: 'Access',
      },
      axes: {
        eyebrow: 'Areas of action',
        title: 'SOS SMB’s 22 thematic areas.',
        lead: 'A framework for reflection and action covering different stages of life and contexts of vulnerability.',
        searchPlaceholder: 'Search an area, a keyword…',
        empty: 'No area matches your search.',
      },
      process: {
        eyebrow: 'How to reach us',
        title: 'A first step, then a path.',
        lead: 'The process is simple and respects your pace.',
        steps: [
          {
            num: '1',
            title: 'Get in touch',
            text: 'Call a line, write on WhatsApp or send an email. Simply tell us what brings you here.',
          },
          {
            num: '2',
            title: 'Clarify the need',
            text: 'A conversation helps understand your situation, expectations and the available resources.',
          },
          {
            num: '3',
            title: 'Be guided',
            text: 'Depending on the request, listening, a workshop, support or a referral to a professional is offered.',
          },
        ],
      },
      faq: {
        eyebrow: 'Frequently asked questions',
        title: 'What is useful to know before contacting us.',
        items: [
          {
            q: 'Is SOS SMB an emergency service?',
            a: 'No. SOS SMB offers listening and psychosocial support. In case of immediate danger, contact the appropriate emergency services or go to a care facility.',
          },
          {
            q: 'Are conversations confidential?',
            a: 'Conversations are treated discreetly and in accordance with applicable professional secrecy. No information is shared with third parties without consent, except where required by law or in cases of serious and imminent danger.',
          },
          {
            q: 'Are services free?',
            a: 'Arrangements and any costs should be confirmed directly with the team. The website does not display unvalidated pricing.',
          },
          {
            q: 'How can I propose a session in a school or company?',
            a: 'Write to us through the Contact page, specifying the context, audience and your expectations. The team will review the request.',
          },
          {
            q: 'Can I come without speaking?',
            a: 'Yes. You can take the time you need. Listening begins by respecting your pace and your silence.',
          },
        ],
      },
      cta: {
        eyebrow: 'A specific need?',
        title: 'Let us build an adapted response.',
        text: 'For a personal request, a session or a partnership, write to us.',
        primary: 'Contact us',
        secondary: 'Discover volunteering',
      },
    },

    news: {
      meta: {
        title: 'News',
        description:
          'Articles, guides and perspectives from SOS SMB on mental health, listening and community support in Cameroon.',
      },
      hero: {
        eyebrow: 'News & stories',
        title: 'Words from the field and paths to recovery.',
        lead: 'Editorial content to understand, equip yourself and follow the association’s actions.',
      },
      featuredLabel: 'Featured',
      searchPlaceholder: 'Search an article…',
      allCategories: 'All topics',
      empty: 'No article matches your search.',
      resultLabel: 'article(s)',
      listTitle: 'All articles',
      readTime: 'min read',
      by: 'By',
      cta: {
        title: 'Receive the next publications?',
        text: 'No automated newsletter is in place yet. Write to us to be informed about upcoming resources.',
        action: 'Write to us',
      },
    },

    article: {
      back: 'Back to news',
      summary: 'Key points',
      keyPoints: 'Remember',
      share: 'Share',
      shareWhatsapp: 'Share on WhatsApp',
      related: 'Continue reading',
      helpTitle: 'Does this topic resonate with what you are going through?',
      helpText: 'You can call us or write to us. If you are in immediate danger, contact the appropriate emergency services.',
      helpCall: 'Call a line',
      helpContact: 'Write to us',
      notFoundTitle: 'Article not found',
      notFoundText: 'This article does not exist or has been moved.',
      readingComfort: 'Comfortable reading',
      publishedOn: 'Published on',
      byline: 'The SOS SMB editorial team',
    },

    resources: {
      meta: {
        title: 'Learn',
        description:
          'SOS SMB guides and resources to understand anxiety, stress, burnout and better support someone close to you.',
      },
      hero: {
        eyebrow: 'Resource centre',
        title: 'Understand to soothe, learn to act.',
        lead: 'Accessible guidance for you, your loved ones and the people you support. These contents do not replace professional advice.',
        searchPlaceholder: 'Search a theme, a situation, a keyword…',
        all: 'All resources',
      },
      featured: 'Resource to discover',
      filterLabel: 'Categories',
      typeLabel: 'Resource types',
      empty: 'No resource matches your search.',
      allTitle: 'All resources',
      readLabel: 'Read the resource',
      breathing: {
        eyebrow: 'Guided pause',
        title: 'A moment to breathe.',
        text: 'A simple cardiac coherence exercise, at your own pace. Stop if you feel uncomfortable.',
      },
      detail: {
        back: 'Back to resources',
        keyPoints: 'Key points',
        readingTime: 'Reading time',
        updated: 'Updated',
        helpTitle: 'Need to talk?',
        helpText: 'A resource does not replace a human conversation. You can contact us or call a line.',
        related: 'Related resources',
        printNote: 'Would you prefer a printed version? Write to us to request an adapted format.',
      },
      notFoundTitle: 'Resource not found',
      notFoundText: 'This resource does not exist or has been moved.',
      cta: {
        title: 'A question still unanswered?',
        text: 'The team can guide you towards the right resource or professional.',
        action: 'Contact us',
      },
    },

    donate: {
      meta: {
        title: 'Donate',
        description:
          'Support SOS SMB’s listening, awareness and support actions in Cameroon. Transparent arrangements, with no online payment on this site.',
      },
      hero: {
        eyebrow: 'Support the association',
        title: 'Your support gives listening more time.',
        lead: 'Every contribution helps the association maintain its listening spaces, organise workshops and reach communities.',
        quote: '“Break the silence, soothe the storm.”',
        quoteBy: 'SOS SMB',
        caption: 'Concrete support, focused on people and communities.',
      },
      options: {
        eyebrow: 'Ways to contribute',
        title: 'Choose the form of support that suits you.',
        lead: 'A one-time donation, regular support, an in-kind contribution or a partnership: every path is useful.',
      },
      payment: {
        eyebrow: 'Payment methods',
        title: 'Mobile Money: the steps.',
        lead: 'Dedicated donation numbers are not published until they have been confirmed by the association. Contact us for official information.',
        pending: 'Details available on request',
        stepLabel: 'Step',
        steps: [
          'Contact the association by phone, WhatsApp or email to obtain the official collection number.',
          'From your phone, choose the “Money transfer” option of your operator (MTN or Orange).',
          'Enter the number provided by the team, the amount, and confirm the transaction.',
          'Keep the receipt and send it to the association so your donation can be tracked.',
        ],
        mtn: 'MTN Mobile Money',
        orange: 'Orange Money',
        contactCta: 'Request the official number',
        warning:
          'Never transfer money to a number that has not been confirmed directly by SOS SMB. If in doubt, call one of the official lines.',
      },
      transparency: {
        eyebrow: 'Transparency',
        title: 'What we commit to.',
        items: [
          'Clearly indicate the intended use of contributions where possible.',
          'Communicate official numbers and channels only after validation.',
          'Provide a receipt where arrangements allow.',
          'Progressively publish available monitoring information and reports.',
        ],
        note: 'Amounts, annual reports and impact indicators are not published on this site until they have been validated by the association.',
      },
      corporate: {
        eyebrow: 'Businesses & institutions',
        title: 'Build a lasting partnership.',
        text: 'Are you a business, foundation, school or institution? Let us discuss a partnership, sponsorship or awareness initiative.',
        action: 'Propose a partnership',
      },
      cta: {
        title: 'A question about donations?',
        text: 'The team will reply and provide official information.',
        action: 'Contact us',
      },
    },

    contact: {
      meta: {
        title: 'Contact',
        description:
          'Contact SOS SMB in Yaoundé: phone lines, WhatsApp, email and a contact form that respects confidentiality.',
      },
      hero: {
        eyebrow: 'Contact & listening',
        title: 'Talk to us. We read with attention.',
        lead: 'A question, a need for guidance or a partnership proposal: you can reach us by phone, WhatsApp or email. Messages are not stored by this site.',
        note: 'This site does not replace an emergency service.',
      },
      form: {
        title: 'Prepare a message',
        text: 'Fill in the fields below. Your message will be prepared in WhatsApp or your email app: you choose to send it.',
        namePlaceholder: 'Your name or a pseudonym',
        phonePlaceholder: '+237 …',
        emailPlaceholder: 'you@example.com',
        messagePlaceholder: 'What you would like to share, in your own words…',
        submitWhatsapp: 'Prepare on WhatsApp',
        submitEmail: 'Prepare by email',
      },
      channels: {
        eyebrow: 'Reach us',
        title: 'Direct channels.',
        phoneLabel: 'Phone',
        whatsappLabel: 'WhatsApp',
        whatsappText: 'Send a message or a voice note',
        emailLabel: 'Email',
        locationLabel: 'Location',
        availability:
          'The team’s availability may vary. If you cannot reach anyone, leave a message or write on WhatsApp.',
        privacyLabel: 'Confidentiality',
        privacyText:
          'Information sent is used only to respond to your request. Avoid sharing sensitive details if you are not comfortable.',
      },
      emergency: {
        title: 'In an emergency',
        text: 'If you or someone else is in immediate danger, contact the appropriate emergency services or go to a care facility. SOS SMB is not an emergency medical service.',
      },
    },

    volunteer: {
      meta: {
        title: 'Volunteer',
        description:
          'Join SOS SMB’s volunteer team: listening, awareness, logistics, communication and support for actions.',
      },
      hero: {
        eyebrow: 'Volunteering & commitment',
        title: 'Lending an ear is already taking action.',
        lead: 'The association grows thanks to people who give time, a skill or their presence. There are many ways to contribute.',
        note: 'Missions and availability are clarified with the team during an initial conversation.',
      },
      roles: {
        eyebrow: 'Missions',
        title: 'A few ways to contribute.',
        lead: 'These mission families are indicative. Actual needs are confirmed with the team.',
        items: [
          {
            title: 'Listening & peer support',
            text: 'Take part in listening sessions, after discussion and guidance from the team.',
          },
          {
            title: 'Awareness & field work',
            text: 'Help organise and facilitate meetings in schools, universities and communities.',
          },
          {
            title: 'Logistics & events',
            text: 'Support the practical organisation of workshops and community actions.',
          },
          {
            title: 'Communication & digital',
            text: 'Contribute to content creation, documentation and online presence.',
          },
        ],
      },
      process: {
        eyebrow: 'The journey',
        title: 'Supported commitment.',
        lead: 'We take time to understand your motivation and clarify mutual expectations.',
        steps: [
          { num: '1', title: 'Get in touch', text: 'Write to us specifying the type of mission that interests you.' },
          { num: '2', title: 'Talk', text: 'An initial conversation helps check needs, your availability and your skills.' },
          { num: '3', title: 'Be guided', text: 'Depending on the association’s needs, a mission and support are proposed.' },
        ],
      },
      commitments: {
        eyebrow: 'Our framework',
        title: 'What we want to build together.',
        items: [
          'Respectful listening, without judgement and attentive to everyone’s limits.',
          'Respect for the confidentiality of the people we support.',
          'Clarification of roles and expectations before any mission.',
          'The right to step back and to say no without justification.',
          'Referral to a professional when the situation requires it.',
        ],
        note: 'No training, certification or payment is promised on this site without prior confirmation from the association.',
      },
      form: {
        title: 'Submit your application',
        text: 'The form prepares a message. You then choose to send it via WhatsApp or email.',
        motivation: 'Your motivation',
        motivationPlaceholder: 'Why would you like to get involved? In your own words.',
        availability: 'Availability',
        availabilityPlaceholder: 'E.g. weekends, a few hours per month…',
        experience: 'Relevant experience or skills',
        experiencePlaceholder: 'Optional: skills, experience, languages…',
      },
      faq: {
        eyebrow: 'Frequently asked questions',
        title: 'Before applying.',
        items: [
          {
            q: 'Do I need to be a psychologist to volunteer?',
            a: 'No. Missions are varied. Listening roles are supervised and assigned after discussion with the team.',
          },
          {
            q: 'Is training provided?',
            a: 'Training arrangements are specified by the team depending on the mission. No training is automatically promised.',
          },
          {
            q: 'Can I propose a one-off mission?',
            a: 'Yes, depending on needs. Tell us your availability and the type of contribution you are offering.',
          },
        ],
      },
      cta: {
        title: 'A question before getting started?',
        text: 'Write to us: we will reply according to the team’s availability.',
        action: 'Contact us',
      },
    },

    legal: {
      meta: {
        title: 'Legal notice',
        description: 'Legal information, association status and ethical framework of SOS SMB.',
      },
      hero: {
        eyebrow: 'Legal information',
        title: 'Transparency, secrecy and protection of people.',
        lead: 'This page brings together available information on the association’s status and the framework of its work.',
      },
      privacyLink: 'Read the privacy policy',
    },

    privacy: {
      meta: {
        title: 'Privacy',
        description:
          'SOS SMB privacy policy: data processed, forms, local storage and people’s rights.',
      },
      hero: {
        eyebrow: 'Data protection',
        title: 'Your words, your information, your rights.',
        lead: 'This policy simply explains what information is used when you browse this site or contact us.',
        note: 'Items in brackets must be completed with the association and its hosting provider before production.',
      },
      contactTitle: 'A question about your data?',
      contactText: 'Write to sos.smb5@gmail.com specifying the purpose of your request.',
      contactAction: 'Send an email',
    },

    notFound: {
      eyebrow: 'Page not found',
      title: 'This page does not exist or has been moved.',
      text: 'Return to the homepage or use the navigation to find your way.',
      action: 'Back to home',
    },
  },
}
