import { useCallback, useEffect, useRef, useState } from 'react'
import { useMotionAllowed } from './motion'
import { useAppSettings } from '../i18n'

// Vidéo de chargement — public/images/loader-video.mp4 (1280 × 720 · 24 fps · ~4 s).
// Les textes émotionnels sont déclenchés par les scènes correspondantes :
// 1. La personne est recroquevillée : « Parfois, tout devient difficile... »
// 2. Le bénévole lui tend la main : « Mais personne ne devrait rester seul. »
// 3. La lumière s'illumine : « Vous n'êtes pas seul·e. Nous sommes là. »
// La séquence se termine sur le nom de l'association et sa devise.
const SCENE_END = {
  difficult: 1.35, // fin de la scène : la personne est recroquevillée
  alone: 2.55, // fin de la scène : le bénévole tend la main
  together: 4.03, // fin de la scène : la lumière s'illumine
}
const FINAL_HOLD_MS = 2400

function Fade({ active, allowed = true, className = '', children }) {
  const ref = useRef(null)
  const mountedRef = useRef(false)

  useEffect(() => {
    const wasMounted = mountedRef.current
    mountedRef.current = true
    if (!allowed) return undefined
    if (!wasMounted && !active) return undefined
    const element = ref.current
    if (!element || typeof element.animate !== 'function') return undefined
    const animation = element.animate(
      [
        { opacity: active ? 0 : 1, transform: active ? 'translateY(16px)' : 'translateY(0px)' },
        { opacity: active ? 1 : 0, transform: active ? 'translateY(0px)' : 'translateY(16px)' },
      ],
      { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' },
    )
    return () => animation.cancel()
  }, [allowed, active])

  return (
    <div ref={ref} className={className} style={{ opacity: active ? 1 : 0 }}>
      {children}
    </div>
  )
}

export default function SplashScreen({ enabled = true }) {
  const { t } = useAppSettings()
  const allowed = useMotionAllowed()
  const [done, setDone] = useState(!enabled)
  const [phase, setPhase] = useState('difficult')
  const videoRef = useRef(null)
  const settledRef = useRef(false)

  const enterFinal = useCallback(() => {
    settledRef.current = true
    setPhase('final')
  }, [])

  useEffect(() => {
    if (!enabled) return undefined
    settledRef.current = false
    const video = videoRef.current
    if (!video) return undefined
    let frame = 0
    const tick = () => {
      if (settledRef.current) return
      const time = video.currentTime
      if (time >= SCENE_END.together) {
        enterFinal()
        return
      }
      let next = 'together'
      if (time < SCENE_END.difficult) next = 'difficult'
      else if (time < SCENE_END.alone) next = 'alone'
      setPhase((prev) => (prev === next ? prev : next))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    const fallbackTimer = window.setTimeout(enterFinal, 5500)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(fallbackTimer)
    }
  }, [enabled, enterFinal])

  useEffect(() => {
    if (!enabled || done || phase !== 'final') return undefined
    const timer = window.setTimeout(() => setDone(true), FINAL_HOLD_MS)
    return () => window.clearTimeout(timer)
  }, [enabled, phase, done])

  if (!enabled || done) return null

  const splash = t.splash ?? {}
  const quote =
    phase === 'difficult'
      ? splash.difficult
      : phase === 'alone'
        ? splash.alone
        : phase === 'together'
          ? splash.together
          : ''

  return (
    <div
      className="fixed inset-0 z-[200] overflow-hidden bg-forest-deep"
      style={{ opacity: done ? 0 : 1, transition: 'opacity 700ms cubic-bezier(0.22, 1, 0.36, 1)' }}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/images/loader-video.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={enterFinal}
        onError={enterFinal}
      />
      {/* Voile doux : garantit la lisibilité des textes sans masquer les scènes */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest-deep/25 to-forest-deep/80" />

      {/* Textes émotionnels : une par scène, fondu discret */}
      <div className="absolute inset-0 z-10 flex items-end justify-center px-6 pb-[17vh]">
        <Fade allowed={allowed} active={phase !== 'final'} className="w-full max-w-[22rem] text-center">
          <p className="font-display italic text-[1.5rem] leading-[1.35] text-cream sm:text-[1.8rem] md:text-[2rem] text-balance">
            {quote}
          </p>
        </Fade>
      </div>

      {/* Fin : nom de l'association + devise */}
      <Fade
        allowed={allowed}
        active={phase === 'final'}
        className="absolute inset-0 z-10 flex items-center justify-center px-6"
      >
        <div className="flex w-full max-w-[44rem] flex-col items-center gap-5 text-center">
          <p className="font-display text-[1.45rem] font-bold leading-[1.18] tracking-[-0.02em] text-ivory text-balance sm:text-[2.1rem] md:text-[2.6rem]">
            {splash.name}
          </p>
          <p className="font-display italic text-[1.15rem] leading-[1.35] text-cream sm:text-[1.45rem] text-balance">
            {splash.motto}
          </p>
        </div>
      </Fade>
      <button
        type="button"
        onClick={() => {
          if (videoRef.current) videoRef.current.pause()
          setDone(true)
        }}
        className="absolute bottom-4 right-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-2xl border border-white/35 bg-cream/88 px-5 py-3 text-sm font-extrabold text-forest shadow-[0_10px_30px_-16px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ivory/95 hover:shadow-[0_14px_34px_-16px_rgba(0,0,0,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream sm:bottom-8 sm:right-8"
        aria-label={`${splash.continue || 'Continue'} →`}
      >
        <span>{splash.continue || 'Continue'}</span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  )
}
