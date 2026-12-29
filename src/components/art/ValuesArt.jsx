// ---------------------------------------------------------------------------
// Collection d'illustrations artistiques — « gestes humains » SOS SMB
//
// Style : minimaliste, dessiné à la main, émotionnel et humaniste.
// Contours épais, formes organiques, fond crème, textures douces, palette
// douce (bleu doux / vert sauge / crème / touches de violet) dans le respect
// de la charte SOS SMB (#F9FBE7, #2E7D32, #0288D1, #7B1FA2).
//
// Huit illustrations originales, une par valeur d'intervention :
//   empathy        -> main posée délicatement sur l'épaule d'une personne en difficulté
//   care           -> écoute attentive, une personne écoute une autre assise
//   solidarity    -> main tendue pour aider une autre à se relever
//   respect        -> deux personnes debout côte à côte, posture de respect mutuel
//   inclusion     -> groupe réuni dans un cercle de solidarité
//   hope           -> une personne prend soin d'une jeune pousse (résilience)
//   accompaniment -> deux personnes qui avancent ensemble, l'une soutenant l'autre
//   confidence     -> deux personnes qui se tiennent la main (soutien mutuel)
//
// Toutes les illustrations partagent la même famille : mêmes contours épais,
// mêmes proportions, même texture, même palette. Aucun texte n'est embarqué.

const CREAM = '#F9FBE7'
const CANVAS = '#FFFDF7'
const INK = '#2E7D32'
const BLUE = '#0288D1'
const VIOLET_SOFT = '#A78BC9'
const SAGE = '#9CAF88'
const SAGE_DEEP = '#6E7D57'
const LILAC = '#7B1FA2'

function Scene({ tone = 'green', children }) {
  const wash = {
    green: ['#9CAF88', '#2E7D32'],
    blue: ['#9DC3E6', '#0288D1'],
    violet: ['#C9B8E8', '#7B1FA2'],
  }[tone] || ['#9CAF88', '#2E7D32']
  const [c1, c2] = wash
  return (
    <>
      <rect width="400" height="500" fill={CANVAS} />
      <circle cx="200" cy="250" r="185" fill={c1} opacity="0.22" />
      <circle cx="200" cy="250" r="120" fill={c2} opacity="0.1" />
      {children}
    </>
  )
}

function Ground({ y = 372, opacity = 0.16 }) {
  return <path d={`M 40 ${y} H 360`} stroke={INK} strokeWidth="3" opacity={opacity} fill="none" />
}

function Shadow({ cx, cy = 330, rx = 46, ry = 9 }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={INK} opacity="0.1" />;
}

/* ------------------------------------------------------------------ */
/* 1. EMPATHIE — main posée délicatement sur l'épaule d'une personne.  */
/* ------------------------------------------------------------------ */
function EmpathyIllustration({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="green">
        <Ground />
        {/* Personne qui traverse une période difficile — assise, tête basse */}
        <Shadow cx={96} />
        <rect x="56" y="150" width="86" height="62" rx="30" fill={SAGE} opacity="0.95" />
        <circle cx="99" cy="112" r="23" fill={CREAM} stroke={INK} strokeWidth="8" />
        <path d="M 78 206 L 104 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 94 206 L 76 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        {/* Personne qui accompagne — debout, main posée sur l'épaule */}
        <Shadow cx={245} />
        <path d="M 226 182 L 218 300" stroke={SAGE_DEEP} strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M 264 182 L 268 300" stroke={SAGE_DEEP} strokeWidth="13" strokeLinecap="round" fill="none" />
        <rect x="196" y="92" width="98" height="100" rx="40" fill={VIOLET_SOFT} opacity="0.95" />
        <circle cx="245" cy="40" r="27" fill={CREAM} stroke={INK} strokeWidth="8" />
        <path d="M 284 102 C 242 112, 202 116, 152 140" stroke={VIOLET_SOFT} strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="152" cy="140" r="12" fill={CREAM} stroke={LILAC} strokeWidth="8" />
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* 2. ÉCOUTE ET BIENVEILLANCE — une personne écoute attentivement.    */
/* ------------------------------------------------------------------ */
function CareIllustration({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="blue">
        <Ground opacity={0.12} />
        {/* Personne qui parle — assise */}
        <Shadow cx={88} />
        <rect x="44" y="150" width="88" height="56" rx="26" fill={SAGE} opacity="0.95" />
        <circle cx="88" cy="110" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 68 206 L 88 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 92 206 L 70 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        {/* Personne qui écoute — assise, penchée vers l'autre */}
        <Shadow cx={224} />
        <rect x="180" y="132" width="88" height="72" rx="30" fill={VIOLET_SOFT} opacity="0.95" />
        <g transform="rotate(-16 224 92)">
          <circle cx="224" cy="92" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        </g>
        <path d="M 200 206 L 184 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 248 206 L 232 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        {/* Geste d'écoute : la main de l'auditeur vers la personne qui parle */}
        <path d="M 252 150 C 210 140, 168 118, 96 94" stroke={VIOLET_SOFT} strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="96" cy="94" r="11" fill={CREAM} stroke={LILAC} strokeWidth="7" />
        {/* Bras de repos de l'orateur */}
        <path d="M 80 150 L 94 198" stroke={SAGE} strokeWidth="10" strokeLinecap="round" fill="none" />
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* 3. SOLIDARITÉ — main tendue pour aider à se relever.               */
/* ------------------------------------------------------------------ */
function SolidarityIllustration({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="green">
        <Ground />
        {/* Personne en difficulté — assise, bras levé vers l'aide */}
        <Shadow cx={96} />
        <rect x="56" y="150" width="86" height="60" rx="28" fill={SAGE} opacity="0.95" />
        <circle cx="99" cy="112" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 96 206 L 76 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 104 206 L 124 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 104 152 C 130 140, 152 118, 170 92" stroke={SAGE} strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="170" cy="92" r="10" fill={CREAM} stroke={INK} strokeWidth="6" />
        {/* Aide — main tendue vers la main qui se lève */}
        <Shadow cx={249} />
        <path d="M 232 182 L 226 300" stroke={SAGE_DEEP} strokeWidth="13" strokeLinecap="round" fill="none" />
        <path d="M 266 182 L 270 300" stroke={SAGE_DEEP} strokeWidth="13" strokeLinecap="round" fill="none" />
        <rect x="200" y="90" width="98" height="100" rx="40" fill={VIOLET_SOFT} opacity="0.95" />
        <circle cx="249" cy="40" r="27" fill={CREAM} stroke={INK} strokeWidth="8" />
        <path d="M 288 102 C 250 112, 210 108, 170 92" stroke={VIOLET_SOFT} strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="170" cy="92" r="12" fill={CREAM} stroke={LILAC} strokeWidth="8" />
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* 4. RESPECT ET DIGNITÉ — deux personnes côte à côte, posture égale. */
/* ------------------------------------------------------------------ */
function RespectIllustration({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="violet">
        <Ground opacity={0.12} />
        {/* Personne 1 — debout, posture de dignité */}
        <Shadow cx={127} />
        <rect x="96" y="80" width="62" height="104" rx="30" fill={VIOLET_SOFT} opacity="0.95" />
        <circle cx="127" cy="42" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 112 184 L 106 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 142 184 L 148 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 124 110 L 116 176" stroke={VIOLET_SOFT} strokeWidth="9" strokeLinecap="round" fill="none" />
        {/* Personne 2 — debout, posture de dignité, côte à côte */}
        <Shadow cx={273} />
        <rect x="242" y="80" width="62" height="104" rx="30" fill={SAGE} opacity="0.95" />
        <circle cx="273" cy="42" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 258 184 L 252 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 288 184 L 294 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 266 110 L 274 176" stroke={SAGE} strokeWidth="9" strokeLinecap="round" fill="none" />
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* 5. INCLUSION — un groupe réuni dans un cercle de solidarité.        */
/* ------------------------------------------------------------------ */
function InclusionIllustration({ className = '', title }) {
  const figure = (x, y, scale = 1) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M 14 -120 L 10 0" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M 30 -120 L 34 0" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
      <rect x="-22" y="-120" width="44" height="104" rx="22" fill={VIOLET_SOFT} opacity="0.95" />
      <circle cx="22" cy="-138" r="20" fill={CREAM} stroke={INK} strokeWidth="6" />
    </g>
  )
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="green">
        <Ground />
        <ellipse cx="200" cy="250" rx="120" ry="90" fill="none" stroke={INK} strokeWidth="2" opacity="0.18" />
        <ellipse cx="200" cy="250" rx="86" ry="62" fill="none" stroke={INK} strokeWidth="1.5" opacity="0.14" />
        {figure(90, 250, 1)}
        {figure(148, 178, 0.78)}
        {figure(252, 178, 0.78)}
        {figure(312, 250, 0.86)}
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* 6. ESPOIR — une personne prend soin d'une jeune pousse.            */
/* ------------------------------------------------------------------ */
function HopeIllustration({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="green">
        <Ground />
        {/* Personne qui prend soin de la pousse */}
        <Shadow cx={110} />
        <rect x="70" y="170" width="80" height="58" rx="26" fill={SAGE} opacity="0.95" />
        <circle cx="110" cy="132" r="21" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 92 208 L 76 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 128 208 L 144 300" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M 110 168 C 140 178, 172 208, 190 234" stroke={SAGE_DEEP} strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="190" cy="234" r="11" fill={CREAM} stroke={INK} strokeWidth="6" />
        {/* La jeune pousse qu'on prend soin */}
        <rect x="150" y="234" width="90" height="36" rx="12" fill={BLUE} opacity="0.85" />
        <path d="M 195 234 C 190 204, 200 184, 195 154" stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M 195 234 C 200 214, 194 244, 206 270" stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
        <circle cx="195" cy="154" r="8" fill={INK} opacity="0.75" />
        <circle cx="206" cy="270" r="6" fill={INK} opacity="0.6" />
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* 7. ACCOMPAGNEMENT — deux personnes qui avancent ensemble.         */
/* ------------------------------------------------------------------ */
function AccompanimentIllustration({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="violet">
        <Ground opacity={0.12} />
        {/* Marche commune : lignes de mouvement */}
        <path d="M 40 300 C 60 292, 90 278, 110 268" stroke={LILAC} strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.35" />
        <path d="M 40 332 C 70 322, 95 306, 120 300" stroke={LILAC} strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.25" />
        {/* Personne qui soutient — debout */}
        <Shadow cx={160} />
        <rect x="96" y="90" width="56" height="100" rx="28" fill={VIOLET_SOFT} opacity="0.95" />
        <circle cx="124" cy="44" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 106 184 L 100 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 134 184 L 138 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* Personne accompagnée — debout */}
        <Shadow cx={268} />
        <rect x="200" y="90" width="56" height="100" rx="28" fill={SAGE} opacity="0.95" />
        <circle cx="228" cy="44" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 208 184 L 202 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 236 184 L 240 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* Le soutien : bras de l'une autour de l'autre */}
        <path d="M 168 128 C 208 138, 248 158, 272 186" stroke={VIOLET_SOFT} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 276 132 C 244 142, 212 152, 186 160" stroke={SAGE} strokeWidth="11" strokeLinecap="round" fill="none" />
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* 8. CONFIANCE — deux personnes qui se tiennent la main.             */
/* ------------------------------------------------------------------ */
function ConfidenceIllustration({ className = '', title }) {
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Scene tone="blue">
        <Ground opacity={0.12} />
        {/* Personne A */}
        <Shadow cx={112} />
        <rect x="76" y="90" width="64" height="104" rx="30" fill={VIOLET_SOFT} opacity="0.95" />
        <circle cx="108" cy="42" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 96 184 L 90 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 124 184 L 128 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 140 132 C 160 160, 180 190, 196 210" stroke={VIOLET_SOFT} strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* Personne B — se tient la main avec la personne A */}
        <Shadow cx={296} />
        <rect x="260" y="90" width="64" height="104" rx="30" fill={SAGE} opacity="0.95" />
        <circle cx="292" cy="42" r="22" fill={CREAM} stroke={INK} strokeWidth="7" />
        <path d="M 280 184 L 274 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 308 184 L 312 300" stroke={SAGE_DEEP} strokeWidth="12" strokeLinecap="round" fill="none" />
        <path d="M 260 132 C 240 160, 220 190, 196 210" stroke={SAGE} strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* Main : la main se serre */}
        <ellipse cx="196" cy="210" rx="13" ry="10" fill={CREAM} stroke={INK} strokeWidth="6" />
      </Scene>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Map des variantes                                                   */
/* ------------------------------------------------------------------ */
export const valuesArtMap = {
  empathy: EmpathyIllustration,
  care: CareIllustration,
  solidarity: SolidarityIllustration,
  respect: RespectIllustration,
  inclusion: InclusionIllustration,
  hope: HopeIllustration,
  accompaniment: AccompanimentIllustration,
  confidence: ConfidenceIllustration,
}

export function ValuesIllustration({ variant = 'empathy', className = '', title }) {
  const Art = valuesArtMap[variant] || valuesArtMap.empathy
  return <Art className={className} title={title} />;
}
