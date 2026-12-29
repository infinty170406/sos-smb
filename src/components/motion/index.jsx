import { Children, createContext, isValidElement, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppSettings } from '../../i18n'

const EASE_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)'

const StaggerContext = createContext({ visible: false, baseDelayMs: 0, stepMs: 0 })
const StaggerIndexContext = createContext(0)

function usePrefersReducedMotion() {
  const [prefersReduced, setPrefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (event) => setPrefersReduced(event.matches)
    onChange(media)
    media.addEventListener?.('change', onChange)
    return () => media.removeEventListener?.('change', onChange)
  }, [])

  return prefersReduced
}

export function useMotionAllowed() {
  const { motionEnabled } = useAppSettings()
  const prefersReduced = usePrefersReducedMotion()
  return motionEnabled && !prefersReduced
}

function useInView(ref, { threshold = 0, once = true } = {}) {
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const element = ref.current
    if (!element) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold, once])

  return visible
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  amount = 0.16,
  y = 26,
  duration = 0.8,
  once = true,
  as = 'div',
}) {
  const allowed = useMotionAllowed()
  const ref = useRef(null)
  const animationRef = useRef(null)
  const visible = useInView(ref, { threshold: amount, once })

  useEffect(() => {
    if (!allowed || !visible) {
      animationRef.current?.cancel()
      return
    }
    const element = ref.current
    if (!element || typeof element.animate !== 'function') return
    const animation = element.animate(
      [
        { opacity: 0, transform: `translateY(${y}px)` },
        { opacity: 1, transform: 'translateY(0px)' },
      ],
      { duration: duration * 1000, easing: EASE_OUT, fill: 'both', delay: delay * 1000 },
    )
    animationRef.current = animation
    return () => animation.cancel()
  }, [allowed, visible, y, duration, delay])

  const Tag = as
  return (
    <Tag
      ref={ref}
      className={className}
      style={undefined}
    >
      {children}
    </Tag>
  )
}

export function StaggerGroup({ children, className = '', delay = 0, stagger = 0.09, amount = 0.12, once = true }) {
  const ref = useRef(null)
  const visible = useInView(ref, { threshold: amount, once })
  const contextValue = useMemo(
    () => ({ visible, baseDelayMs: delay * 1000, stepMs: stagger * 1000 }),
    [visible, delay, stagger],
  )

  const items = Children.toArray(children).map((child, index) => (
    <StaggerIndexContext.Provider
      key={isValidElement(child) && child.key != null ? child.key : `stagger-${index}`}
      value={index}
    >
      {child}
    </StaggerIndexContext.Provider>
  ))

  return (
    <StaggerContext.Provider value={contextValue}>
      <div ref={ref} className={className}>
        {items}
      </div>
    </StaggerContext.Provider>
  )
}

export function StaggerItem({ children, className = '', y = 24, style }) {
  const allowed = useMotionAllowed()
  const { visible, baseDelayMs, stepMs } = useContext(StaggerContext)
  const index = useContext(StaggerIndexContext)
  const ref = useRef(null)

  useEffect(() => {
    if (!allowed || !visible) return undefined
    const element = ref.current
    if (!element || typeof element.animate !== 'function') return undefined
    const animation = element.animate(
      [
        { opacity: 0, transform: `translateY(${y}px)` },
        { opacity: 1, transform: 'translateY(0px)' },
      ],
      { duration: 800, easing: EASE_OUT, delay: baseDelayMs + index * stepMs, fill: 'both' },
    )
    return () => animation.cancel()
  }, [allowed, visible, baseDelayMs, stepMs, index, y])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...style,
        ...(!allowed || visible ? {} : {}),
      }}
    >
      {children}
    </div>
  )
}

export function TextReveal({
  text,
  accent,
  as = 'h1',
  className = '',
  accentClassName = 'italic text-forest',
  delay = 0,
  align = 'left',
}) {
  const allowed = useMotionAllowed()
  const Tag = as
  const words = String(text || '').split(' ')
  const wordRefs = useRef([])
  const totalWordNodes = words.length + (accent ? 1 : 0)

  useEffect(() => {
    if (!allowed) return undefined
    const animations = []
    wordRefs.current.slice(0, totalWordNodes).forEach((element, index) => {
      if (!element || typeof element.animate !== 'function') return
      const animation = element.animate(
        [
          { opacity: 0, transform: 'translateY(100%)' },
          { opacity: 1, transform: 'translateY(0%)' },
        ],
        { duration: 850, easing: EASE_OUT, delay: (delay + index * 0.032) * 1000, fill: 'both' },
      )
      animations.push(animation)
    })
    return () => animations.forEach((animation) => animation.cancel())
  }, [allowed, text, delay, accent, totalWordNodes])

  const renderWord = (word, index, keyPrefix) => (
    <span key={`${keyPrefix}-${word}-${index}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <span
        ref={(node) => {
          wordRefs.current[index] = node
        }}
        className="inline-block"
      >
        {word}
        {index < words.length - 1 ? '\u00A0' : null}
      </span>
    </span>
  )

  const content = (
    <>
      {words.map((word, index) => renderWord(word, index, `w-${index}`))}
      {accent ? (
        <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span
            className={`inline-block ${accentClassName}`}
            ref={(node) => {
              wordRefs.current[words.length] = node
            }}
          >
            {'\u00A0'}
            {accent}
          </span>
        </span>
      ) : null}
    </>
  )

  return (
    <Tag className={className} style={{ textAlign: align }}>
      {content}
    </Tag>
  )
}

export function ParallaxImage({ children, className = '', strength = 34 }) {
  const allowed = useMotionAllowed()
  const ref = useRef(null)
  const visible = useInView(ref, { threshold: 0.2, once: true })

  useEffect(() => {
    if (!allowed || !visible) return undefined
    const element = ref.current
    if (!element || typeof element.animate !== 'function') return undefined
    const animation = element.animate(
      [
        { opacity: 0, transform: `translateY(${strength}px)` },
        { opacity: 1, transform: 'translateY(0px)' },
      ],
      { duration: 800, easing: EASE_OUT, fill: 'both' },
    )
    return () => animation.cancel()
  }, [allowed, visible, strength])

  return (
    <div
      ref={ref}
      className={className}
      style={undefined}
    >
      {children}
    </div>
  )
}

export function MagneticButton({
  children,
  className = '',
  to,
  href,
  onClick,
  type,
  strength = 0.2,
  ariaLabel,
  ...props
}) {
  const allowed = useMotionAllowed()
  const ref = useRef(null)
  const animationRef = useRef(null)

  const handleMove = (event) => {
    if (!allowed || !ref.current) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const x = (event.clientX - (rect.left + rect.width / 2)) * strength
    const y = (event.clientY - (rect.top + rect.height / 2)) * strength
    animationRef.current?.cancel()
    animationRef.current = ref.current.animate(
      [
        { transform: 'translate(0px, 0px)' },
        { transform: `translate(${x}px, ${y}px)` },
      ],
      { duration: 150, easing: 'cubic-bezier(0.31, 0.94, 0.34, 1)', fill: 'forwards' },
    )
  }

  const reset = () => {
    animationRef.current?.cancel()
    animationRef.current = ref.current?.animate([{ transform: 'translate(0px, 0px)' }], { duration: 200, easing: 'cubic-bezier(0.3, 0, 0.8, 0.15)', fill: 'forwards' })
  }

  const inner = (() => {
    if (to) {
      return (
        <Link to={to} onClick={onClick} className={className} aria-label={ariaLabel} {...props}>
          {children}
        </Link>
      )
    }
    if (href) {
      const external = href.startsWith('http')
      return (
        <a
          href={href}
          onClick={onClick}
          className={className}
          aria-label={ariaLabel}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer noopener' : undefined}
          {...props}
        >
          {children}
        </a>
      )
    }
    return (
      <button type={type || 'button'} onClick={onClick} className={className} aria-label={ariaLabel} {...props}>
        {children}
      </button>
    )
  })()

  if (!allowed) return <span className="inline-flex">{inner}</span>

  return (
    <span ref={ref} className="inline-flex" onMouseMove={handleMove} onMouseLeave={reset}>
      {inner}
    </span>
  )
}

export function PageTransition({ children }) {
  const allowed = useMotionAllowed()
  const ref = useRef(null)
  const visible = useInView(ref, { threshold: 0.05, once: true })

  useEffect(() => {
    if (!allowed || !visible) return undefined
    const element = ref.current
    if (!element || typeof element.animate !== 'function') return undefined
    const animation = element.animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0px)' },
      ],
      { duration: 350, easing: 'cubic-bezier(0, 0, 0.2, 1)', fill: 'both' },
    )
    return () => animation.cancel()
  }, [allowed, visible])

  const Tag = 'div'
  return (
    <Tag ref={ref} style={{ opacity: allowed && !visible ? 0 : 1 }}>
      {children}
    </Tag>
  )
}

export function ScrollCue({ label }) {
  const allowed = useMotionAllowed()
  const ref = useRef(null)

  useEffect(() => {
    if (!allowed) return undefined
    const element = ref.current
    if (!element || typeof element.animate !== 'function') return undefined
    const animation = element.animate(
      [
        { transform: 'translateY(0px)', opacity: 1 },
        { transform: 'translateY(24px)', opacity: 0.2 },
      ],
      { duration: 2400, easing: 'ease-in-out', fill: 'forwards', iterations: Infinity },
    )
    return () => animation.cancel()
  }, [allowed])

  return (
    <div className="flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted">
      <span className="relative h-9 w-px overflow-hidden bg-ink/15" aria-hidden="true">
        <span ref={ref} className="absolute inset-x-0 top-0 h-3 bg-forest" />
      </span>
      <span>{label}</span>
    </div>
  )
}

export function HoverTilt({ children, className = '', max = 6 }) {
  const allowed = useMotionAllowed()
  const ref = useRef(null)
  const animationRef = useRef(null)

  const handleMove = (event) => {
    if (!allowed || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    animationRef.current?.cancel()
    animationRef.current = ref.current.animate(
      [
        { transform: 'perspective(700px) rotateX(0deg) rotateY(0deg)' },
        { transform: `perspective(700px) rotateX(${-py * max}deg) rotateY(${px * max}deg)` },
      ],
      { duration: 200, easing: 'cubic-bezier(0.3, 0, 0.8, 0.15)', fill: 'forwards' },
    )
  }

  const reset = () => {
    animationRef.current?.cancel()
    animationRef.current = ref.current?.animate([{ transform: 'perspective(700px) rotateX(0deg) rotateY(0deg)' }], { duration: 250, easing: 'cubic-bezier(0, 0, 0.2, 1)', fill: 'forwards' })
  }

  const Tag = 'div'
  if (!allowed) {
    return (
      <Tag ref={ref} className={className}>
        {children}
      </Tag>
    )
  }

  return (
    <Tag ref={ref} className={className} onMouseMove={handleMove} onMouseLeave={reset}>
      {children}
    </Tag>
  )
}
