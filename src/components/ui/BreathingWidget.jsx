import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw, Wind } from 'lucide-react'
import { useAppSettings } from '../../i18n'
import { useMotionAllowed } from '../motion'

const PHASES = [
  { key: 'inhale', duration: 4, scale: 1 },
  { key: 'hold', duration: 2, scale: 1 },
  { key: 'exhale', duration: 6, scale: 0.62 },
]

const LABELS = {
  fr: {
    inhale: 'Inspirez',
    hold: 'Retenez',
    exhale: 'Expirez',
    title: 'Respiration guidée',
    hint: 'Suivez le cercle. Arrêtez si vous ressentez une gêne.',
    start: 'Commencer',
    pause: 'Pause',
    resume: 'Reprendre',
    reset: 'Recommencer',
    idle: 'Prêt·e ? Prenez une position confortable.',
    cycles: 'cycles terminés',
    disclaimer: 'Cet exercice de bien-être ne remplace pas un accompagnement professionnel.',
  },
  en: {
    inhale: 'Breathe in',
    hold: 'Hold',
    exhale: 'Breathe out',
    title: 'Guided breathing',
    hint: 'Follow the circle. Stop if you feel uncomfortable.',
    start: 'Start',
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Restart',
    idle: 'Ready? Find a comfortable position.',
    cycles: 'cycles completed',
    disclaimer: 'This wellbeing exercise does not replace professional support.',
  },
}

export default function BreathingWidget({ className = '' }) {
  const { lang } = useAppSettings()
  const allowed = useMotionAllowed()
  const labels = LABELS[lang]

  const [running, setRunning] = useState(false)
  const [time, setTime] = useState(0)
  const cycleDuration = PHASES.reduce((total, phase) => total + phase.duration, 0)
  const cycles = Math.floor(time / cycleDuration)
  const cycleElapsed = time % cycleDuration
  const phaseIndex = cycleElapsed < PHASES[0].duration ? 0 : cycleElapsed < PHASES[0].duration + PHASES[1].duration ? 1 : 2
  const elapsed = cycleElapsed - PHASES.slice(0, phaseIndex).reduce((total, phase) => total + phase.duration, 0)

  // Un seul état temporel, sans mise à jour imbriquée : fonctionne aussi en StrictMode.
  useEffect(() => {
    if (!running) return undefined
    let last = performance.now()
    const timer = window.setInterval(() => {
      const now = performance.now()
      const delta = (now - last) / 1000
      last = now
      setTime(value => value + delta)
    }, 100)
    return () => window.clearInterval(timer)
  }, [running])

  const phase = PHASES[phaseIndex]
  const progress = Math.min(1, elapsed / phase.duration)
  const from = PHASES[(phaseIndex + PHASES.length - 1) % PHASES.length].scale
  const scale = from + (phase.scale - from) * progress
  const remaining = Math.max(0, Math.ceil(phase.duration - elapsed))

  const reset = () => {
    setRunning(false)
    setTime(0)
  }

  return (
    <div className={`card relative overflow-hidden p-6 sm:p-8 ${className}`}>
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="relative mx-auto flex h-40 w-40 shrink-0 items-center justify-center sm:mx-0 sm:h-44 sm:w-44">
          <span className="absolute inset-0 rounded-full border border-serenity/20" aria-hidden="true" />
          <span className="absolute inset-4 rounded-full border border-forest/15" aria-hidden="true" />
          <span
            className="absolute inset-6 rounded-full bg-sky transition-transform duration-200 ease-linear"
            style={{ transform: `scale(${allowed && running ? scale : 0.82})` }}
            aria-hidden="true"
          />
          <span className="relative text-center">
            <Wind size={20} className="mx-auto text-serenity-deep" aria-hidden="true" />
            <span className="mt-1 block font-display text-2xl font-semibold text-ink">
              {running ? remaining : '4·2·6'}
            </span>
            <span className="block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted">
              {running ? labels[phase.key] : labels.title}
            </span>
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="chip chip-serenity">{labels.title}</span>
            {cycles > 0 ? (
              <span className="text-[0.66rem] font-bold text-muted">
                {cycles} {labels.cycles}
              </span>
            ) : null}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {labels.hint} {running ? labels[phase.key] : labels.idle}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => setRunning((value) => !value)}
              aria-pressed={running}
            >
              {running ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              {running ? labels.pause : time > 0 ? labels.resume : labels.start}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
              <RotateCcw size={14} aria-hidden="true" />
              {labels.reset}
            </button>
          </div>
          <p className="mt-3 text-[0.68rem] leading-relaxed text-muted">{labels.disclaimer}</p>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {running ? `${labels[phase.key]} — ${remaining}` : labels.idle}
      </p>
    </div>
  )
}
