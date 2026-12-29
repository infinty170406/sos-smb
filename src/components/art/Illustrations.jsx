import { useId } from 'react'

// Illustrations secondaires originales, dessinées en SVG dans la palette officielle.
// Elles servent de couvertures éditoriales
// et d'illustrations de sections. Aucune dépendance externe, aucun asset lourd.

function useUid(prefix) {
  return `${prefix}-${useId().replace(/:/g, '')}`
}

function Frame({ children, uid, tone = 'cream' }) {
  const backgrounds = {
    cream: '#FFFDF7',
    green: '#EEF7EA',
    blue: '#EAF7FD',
    purple: '#F7EEF9',
  }
  return (
    <>
      <rect width="400" height="500" fill={backgrounds[tone] || backgrounds.cream} />
      <ellipse cx="200" cy="250" rx="190" ry="220" fill={`url(#${uid}-wash)`} opacity="0.9" />
      <circle cx="330" cy="90" r="70" fill={`url(#${uid}-glow)`} opacity="0.55" />
      <circle cx="70" cy="420" r="95" fill={`url(#${uid}-glow2)`} opacity="0.5" />
      {children}
    </>
  )
}

function Defs({ uid, first = '#2E7D32', second = '#0288D1', third = '#7B1FA2' }) {
  return (
    <defs>
      <linearGradient id={`${uid}-wash`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F9FBE7" />
        <stop offset="55%" stopColor="#FFFDF7" />
        <stop offset="100%" stopColor="#F4F8E9" />
      </linearGradient>
      <linearGradient id={`${uid}-glow`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={first} stopOpacity="0.34" />
        <stop offset="100%" stopColor={second} stopOpacity="0.08" />
      </linearGradient>
      <linearGradient id={`${uid}-glow2`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor={third} stopOpacity="0.24" />
        <stop offset="100%" stopColor={second} stopOpacity="0.06" />
      </linearGradient>
      <linearGradient id={`${uid}-ink`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={first} />
        <stop offset="48%" stopColor={second} />
        <stop offset="100%" stopColor={third} />
      </linearGradient>
      <linearGradient id={`${uid}-soft`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0%" stopColor={first} stopOpacity="0.18" />
        <stop offset="100%" stopColor={second} stopOpacity="0.1" />
      </linearGradient>
    </defs>
  )
}

export function ListeningArt({ className = '', title }) {
  const uid = useUid('listen')
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs uid={uid} first="#0288D1" second="#2E7D32" third="#7B1FA2" />
      <Frame uid={uid} tone="blue">
        <g fill="none" strokeLinecap="round">
          <path d="M228 208c-34 8-58 38-58 74 0 40 30 70 70 74" stroke={`url(#${uid}-ink)`} strokeWidth="13" opacity="0.9" />
          <path d="M246 230c-22 9-34 28-34 52 0 22 12 38 32 46" stroke="#01579B" strokeWidth="7" opacity="0.55" />
          <path d="M206 170c47-18 94 4 108 50" stroke="#2E7D32" strokeWidth="5" opacity="0.5" />
          <path d="M190 142c66-30 140 4 160 76" stroke="#0288D1" strokeWidth="4" opacity="0.28" />
          <path d="M178 112c88-38 190 10 210 104" stroke="#7B1FA2" strokeWidth="3" opacity="0.22" />
          <path d="M284 330c-12 28-40 46-72 44" stroke="#7B1FA2" strokeWidth="8" opacity="0.42" />
        </g>
        <g opacity="0.9">
          <path d="M250 340c22-36 54-58 92-64-5 44-28 78-68 92-10 4-22 4-32 0 2-10 4-19 8-28Z" fill="#2E7D32" opacity="0.82" />
          <path d="M286 356c8-18 22-34 40-44" stroke="#F9FBE7" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          <path d="M90 392c26-30 60-44 102-40-22 36-54 56-96 56-2-6-4-11-6-16Z" fill="#0288D1" opacity="0.28" />
        </g>
        <circle cx="118" cy="220" r="26" fill="#7B1FA2" opacity="0.22" />
        <circle cx="118" cy="220" r="10" fill="#7B1FA2" opacity="0.55" />
        <path d="M74 300c22 4 38 18 46 40" stroke="#0288D1" strokeWidth="4" opacity="0.35" fill="none" strokeLinecap="round" />
        <path d="M70 324c16 2 28 12 34 28" stroke="#0288D1" strokeWidth="3" opacity="0.22" fill="none" strokeLinecap="round" />
      </Frame>
    </svg>
  )
}

export function AnxietyArt({ className = '', title }) {
  const uid = useUid('anxiety')
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs uid={uid} first="#7B1FA2" second="#0288D1" third="#2E7D32" />
      <Frame uid={uid} tone="purple">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M98 250c-8-52 34-96 84-92 34 3 48 28 74 30 30 2 44-24 70-8 26 16 18 58-8 72-28 15-52-6-76 6-26 13-20 48-46 62-30 16-74 2-82-32-4-16 0-28-16-38Z"
            stroke={`url(#${uid}-ink)`}
            strokeWidth="10"
            opacity="0.85"
          />
          <path d="M124 216c16-32 56-42 84-18 22 18 8 48-16 52-24 4-42-12-38-30 4-16 24-22 36-12" stroke="#7B1FA2" strokeWidth="5" opacity="0.45" />
          <path d="M256 128l-18 38 36 4-26 42" stroke="#2E7D32" strokeWidth="7" opacity="0.55" />
          <path d="M92 342c36-20 78-14 106 16 22 24 16 56-10 68-30 14-68-2-78-30-4-14-6-24-18-34" stroke="#0288D1" strokeWidth="6" opacity="0.3" />
          <path d="M262 340c24 6 42 24 48 48" stroke="#7B1FA2" strokeWidth="4" opacity="0.3" />
        </g>
        <circle cx="300" cy="240" r="7" fill="#01579B" opacity="0.5" />
        <circle cx="318" cy="214" r="4" fill="#7B1FA2" opacity="0.5" />
        <circle cx="278" cy="282" r="5" fill="#2E7D32" opacity="0.4" />
        <path d="M72 150c-18 20-22 48-10 72" stroke="#7B1FA2" strokeWidth="3" opacity="0.22" fill="none" strokeLinecap="round" />
      </Frame>
    </svg>
  )
}

export function SolidarityArt({ className = '', title }) {
  const uid = useUid('solidarity')
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs uid={uid} first="#2E7D32" second="#0288D1" third="#7B1FA2" />
      <Frame uid={uid} tone="green">
        <g fill="none" strokeLinecap="round">
          <path d="M142 348c-12-66 10-120 58-142 48 22 70 76 58 142" stroke="#2E7D32" strokeWidth="12" opacity="0.72" />
          <path d="M190 390c-46-30-68-82-58-138 18 26 44 44 76 50 16 4 34 4 50-2-2 36-20 72-48 92-6 4-14 6-20 2Z" fill="#0288D1" opacity="0.28" />
          <path d="M214 352c-24-28-26-64-6-96 20 32 18 68-6 96Z" fill="#2E7D32" opacity="0.64" />
          <path d="M288 244c-12-34-42-54-74-50" stroke="#7B1FA2" strokeWidth="7" opacity="0.48" />
          <path d="M112 270c10-32 34-52 62-54" stroke="#7B1FA2" strokeWidth="7" opacity="0.32" />
          <path d="M120 360c-18-12-28-32-28-54 0-8 2-16 4-24" stroke="#01579B" strokeWidth="5" opacity="0.3" />
          <path d="M282 360c18-12 28-32 28-54 0-8-2-16-4-24" stroke="#01579B" strokeWidth="5" opacity="0.3" />
        </g>
        <path d="M200 216c-8-16-30-16-36 2-6 18 20 32 36 44 16-12 42-26 36-44-6-18-28-18-36-2Z" fill="#2E7D32" opacity="0.88" />
        <circle cx="200" cy="252" r="72" fill="none" stroke="#F9FBE7" strokeWidth="2" opacity="0.7" />
        <circle cx="200" cy="252" r="96" fill="none" stroke="#F9FBE7" strokeWidth="1.5" opacity="0.45" />
        <g fill="#7B1FA2">
          <circle cx="92" cy="160" r="8" opacity="0.28" />
          <circle cx="314" cy="158" r="5" opacity="0.3" />
          <circle cx="322" cy="330" r="7" opacity="0.22" />
        </g>
      </Frame>
    </svg>
  )
}

export function RebuildingArt({ className = '', title }) {
  const uid = useUid('rebuild')
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs uid={uid} first="#0288D1" second="#2E7D32" third="#7B1FA2" />
      <Frame uid={uid} tone="cream">
        <g opacity="0.78">
          <rect x="76" y="292" width="86" height="46" rx="10" fill="#0288D1" opacity="0.18" />
          <rect x="172" y="292" width="54" height="46" rx="8" fill="#7B1FA2" opacity="0.18" />
          <rect x="236" y="292" width="88" height="46" rx="10" fill="#2E7D32" opacity="0.2" />
          <rect x="120" y="348" width="160" height="42" rx="8" fill="#01579B" opacity="0.16" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path d="M92 292v-54c0-56 48-102 108-102s108 46 108 102v54" stroke="#0288D1" strokeWidth="8" opacity="0.4" />
          <path d="M124 292v-50c0-42 34-76 76-76s76 34 76 76v50" stroke="#2E7D32" strokeWidth="6" opacity="0.5" />
          <path d="M198 392c0-42 12-76 34-100" stroke="#2E7D32" strokeWidth="9" opacity="0.82" />
          <path d="M226 310c-2-30 12-56 36-72 6 30-6 58-30 76" fill="#2E7D32" opacity="0.7" />
          <path d="M206 350c-24-8-42-28-48-52 26 0 48 14 60 36" fill="#0288D1" opacity="0.45" />
          <path d="M258 260l26-18M270 288l32-6" stroke="#7B1FA2" strokeWidth="4" opacity="0.4" />
          <path d="M104 420c46-18 88-18 128 0 22 10 46 10 68 0" stroke="#01579B" strokeWidth="4" opacity="0.3" />
        </g>
        <path d="M278 148c14 0 26 10 26 24 0 10-8 20-20 20h-8v-14" fill="none" stroke="#7B1FA2" strokeWidth="5" opacity="0.35" />
        <circle cx="286" cy="172" r="3" fill="#7B1FA2" opacity="0.6" />
      </Frame>
    </svg>
  )
}

export function HopeArt({ className = '', title }) {
  const uid = useUid('hope')
  return (
    <svg
      viewBox="0 0 400 500"
      className={className}
      role={title ? 'img' : 'presentation'}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs uid={uid} first="#2E7D32" second="#0288D1" third="#7B1FA2" />
      <Frame uid={uid} tone="cream">
        <circle cx="200" cy="188" r="76" fill={`url(#${uid}-glow)`} />
        <circle cx="200" cy="188" r="48" fill="#2E7D32" opacity="0.14" />
        <circle cx="200" cy="188" r="28" fill="#2E7D32" opacity="0.22" />
        <g stroke="#2E7D32" strokeLinecap="round" opacity="0.42">
          <path d="M200 92v-18" strokeWidth="4" />
          <path d="M200 302v18" strokeWidth="4" />
          <path d="M104 188H86" strokeWidth="4" />
          <path d="M314 188h18" strokeWidth="4" />
          <path d="M132 120l-12-12" strokeWidth="3" />
          <path d="M268 256l12 12" strokeWidth="3" />
          <path d="M268 120l12-12" strokeWidth="3" />
          <path d="M132 256l-12 12" strokeWidth="3" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path d="M198 430c0-70 4-118 12-150" stroke="#1B5E20" strokeWidth="10" opacity="0.82" />
          <path d="M210 330c-4-40 10-76 38-98 8 40-4 78-30 104" fill="#2E7D32" opacity="0.72" />
          <path d="M202 374c-30-10-52-36-58-66 32 0 58 18 70 46" fill="#0288D1" opacity="0.42" />
          <path d="M224 292c22-8 40-26 48-48-24 0-44 12-54 30" fill="#7B1FA2" opacity="0.38" />
          <path d="M118 414c48-16 96-16 144 0" stroke="#0288D1" strokeWidth="4" opacity="0.35" />
          <path d="M92 438c62-20 124-20 186 0" stroke="#0288D1" strokeWidth="3" opacity="0.2" />
        </g>
        <g fill="#7B1FA2" opacity="0.5">
          <circle cx="310" cy="110" r="4" />
          <circle cx="96" cy="318" r="5" />
          <circle cx="322" cy="330" r="3" />
        </g>
      </Frame>
    </svg>
  )
}

export const artMap = {
  listening: ListeningArt,
  anxiety: AnxietyArt,
  solidarity: SolidarityArt,
  rebuilding: RebuildingArt,
  hope: HopeArt,
}

export function SecondaryIllustration({ variant = 'hope', className = '', title }) {
  const imageByVariant = {
    listening: '/images/_ (41).jpeg',
    anxiety: '/images/_ (39).jpeg',
    solidarity: '/images/Empathy and Compassion.jpeg',
    rebuilding: '/images/Ajude-me a continuar os meus estudos e construir um futuro melhor - Fundraising Cup – Trusted fundraising for all of life moments.jpeg',
    hope: '/images/Empathy and Compassion.jpeg',
  }

  return (
    <img
      src={imageByVariant[variant] || imageByVariant.hope}
      alt={title || ''}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

// Œuvre principale : illustration de soutien fournie.
export function MainArtwork({ className = '', alt, eager = true }) {
  return (
    <img
      src="/images/_ (41).jpeg"
      alt={alt || ''}
      width="735"
      height="981"
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  )
}

// Arrière-plan de la page d'accueil : image Hero optimisée en WebP.
export function HeroBackdrop({ className = '', alt = '' }) {
  return (
    <img
      src="/images/accueil.webp"
      alt={alt}
      width="1440"
      height="810"
      loading="eager"
      fetchPriority="high"
      decoding="async"
      className={className}
    />
  )
}

export function LogoMark({ className = '', alt = '' }) {
  return (
    <picture>
      <source srcSet="/images/logo-mark.webp" type="image/webp" />
      <img
        src="/images/logo-mark.png"
        alt={alt}
        width="266"
        height="400"
        className={className}
        loading="eager"
        decoding="async"
      />
    </picture>
  )
}

export function Logo({ className = '', alt = 'SOS SMB' }) {
  return (
    <picture>
      <source srcSet="/images/logo-sos-smb.webp" type="image/webp" />
      <img
        src="/images/logo-sos-smb.png"
        alt={alt}
        width="442"
        height="208"
        className={className}
        loading="eager"
        decoding="async"
      />
    </picture>
  )
}
