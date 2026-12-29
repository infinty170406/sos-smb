import { MainArtwork, SecondaryIllustration } from './Illustrations'

// Couverture éditoriale réutilisable : œuvre principale fournie ou illustration SVG.
export default function CoverArt({ variant = 'hope', alt = '', className = '', eager = false }) {
  return (
    <div className={`relative isolate h-full w-full overflow-hidden bg-[#f3f2e4] ${className}`}>
      {variant === 'storm' ? (
        <MainArtwork
          alt={alt}
          eager={eager}
          className="h-full w-full object-cover object-[50%_38%]"
        />
      ) : (
        <SecondaryIllustration
          variant={variant}
          title={alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12261a]/30 via-transparent to-transparent" />
    </div>
  )
}

export function BotanicalDivider({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
      style={{ transform: flip ? 'scaleY(-1)' : undefined }}
    >
      <path
        d="M0 62C156 20 277 96 420 76c142-20 240-66 386-36 147 30 268 78 404 48 79-18 150-38 230-28v60H0Z"
        fill="currentColor"
        opacity="0.12"
      />
      <path
        d="M0 88c176-20 264 18 424 4 160-14 236-48 386-30 150 18 260 48 400 28 82-12 158-28 230-18v48H0Z"
        fill="currentColor"
        opacity="0.24"
      />
    </svg>
  )
}
