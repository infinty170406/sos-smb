import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Sparkles } from 'lucide-react'
import { useAppSettings } from '../i18n'
import { useMotionAllowed } from './motion'
import { MainArtwork } from './art/Illustrations'

export default function DepthFieldHero() {
  const { t, copy, localized } = useAppSettings()
  const allowed = useMotionAllowed()

  const shellRef = useRef(null)
  const stageRef = useRef(null)
  const cloudRef = useRef(null)
  const stateRef = useRef({ width: 800, height: 640, scrollImpulse: 0, raf: 0, last: 0, intro: 0, rotation: 0 })
  const visibleRef = useRef(true)
  const pausedRef = useRef(false)
  const figureRef = useRef(null)
  const animationRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    if (!allowed || paused) {
      animationRef.current?.cancel()
      return undefined
    }
    const element = figureRef.current
    if (!element || typeof element.animate !== 'function') return undefined
    const animation = element.animate(
      [
        { transform: 'translateY(0px)' },
        { transform: 'translateY(-7px)' },
        { transform: 'translateY(0px)' },
      ],
      { duration: 8000, easing: 'ease-in-out', fill: 'forwards', iterations: Infinity },
    )
    animationRef.current = animation
    return () => animation.cancel()
  }, [allowed, paused])

  useEffect(() => {
    const node = shellRef.current
    if (!node) return

    const measure = () => {
      const rect = node.getBoundingClientRect()
      stateRef.current.width = rect.width || 800
      stateRef.current.height = rect.height || 640
    }
    measure()

    const resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(node)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting
      },
      { threshold: 0.06 },
    )
    intersectionObserver.observe(node)

    const onVisibility = () => {
      visibleRef.current = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  useEffect(() => {
    if (!allowed) return
    const node = shellRef.current
    if (!node) return

    let previousScroll = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      const delta = current - previousScroll
      previousScroll = current
      stateRef.current.scrollImpulse = Math.max(-0.012, Math.min(0.02, stateRef.current.scrollImpulse + delta * 0.000025))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [allowed])

  const handleMouseMove = (event) => {
    if (!allowed || !shellRef.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = shellRef.current.getBoundingClientRect()
    const x = (event.clientX - (rect.left + rect.width / 2)) / rect.width
    const y = (event.clientY - (rect.top + rect.height / 2)) / rect.height
    setTilt({ rotateX: -y * 10, rotateY: x * 12 })
  }

  const resetMouse = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
  }

  return (
    <div
      ref={shellRef}
      className="depth-shell relative isolate flex w-full items-center justify-center select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
    >
      <div className="depth-aura" aria-hidden="true" />
      <div className="depth-orbit" aria-hidden="true">
        <svg viewBox="0 0 700 700" className="h-full w-full">
          <circle cx="350" cy="350" r="250" fill="none" stroke="var(--color-primary)" strokeOpacity="0.12" strokeDasharray="2 10" />
          <circle cx="350" cy="350" r="300" fill="none" stroke="var(--color-serenity)" strokeOpacity="0.1" strokeDasharray="1 14" />
          <circle cx="350" cy="350" r="205" fill="none" stroke="var(--color-dignity)" strokeOpacity="0.1" />
          <path
            d="M350 42c169 0 306 138 306 308S519 658 350 658 44 520 44 350 181 42 350 42Z"
            fill="none"
            stroke="var(--color-primary)" strokeOpacity="0.08"
          />
        </svg>
      </div>

      <div className="depth-stage" ref={stageRef} style={{ perspective: 1200 }}>
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={
            allowed
              ? {
                  transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 180ms ease-out',
                }
              : undefined
          }
        >
          <div ref={cloudRef} className="absolute inset-0" aria-hidden="true" style={{ transformStyle: 'preserve-3d' }} />

          <figure ref={figureRef} className="depth-focus relative z-10">
            <div className="depth-focus-blob" aria-hidden="true" />
            <div className="depth-focus-frame">
              <MainArtwork alt={copy.home.hero.artAlt} eager className="depth-artwork" />
            </div>
            <figcaption className="depth-caption">
              <span className="inline-flex items-center gap-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-forest">
                <Sparkles size={12} aria-hidden="true" />
                {copy.home.hero.artTitle}
              </span>
              <span className="mt-1 block max-w-[28ch] font-display text-[0.98rem] italic leading-snug text-ink">
                {copy.home.hero.artCaption}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="depth-side-label" aria-hidden="true">
        <span>{localized({ fr: 'Écouter', en: 'Listen' })}</span>
        <span>{localized({ fr: 'Accompagner', en: 'Support' })}</span>
        <span>{localized({ fr: 'Rétablir', en: 'Recover' })}</span>
      </div>

      <button
        type="button"
        className="depth-pause"
        onClick={() => setPaused((value) => !value)}
        aria-pressed={paused}
        aria-label={paused ? t.a11y.playDepth : t.a11y.pauseDepth}
        disabled={!allowed}
      >
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        <span>{paused ? copy.home.hero.play : copy.home.hero.pause}</span>
      </button>

      <span className="sr-only">{localized({ fr: 'Champ de profondeur décoratif', en: 'Decorative depth field' })}</span>
    </div>
  )
}
