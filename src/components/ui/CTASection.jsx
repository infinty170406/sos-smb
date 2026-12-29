import { ArrowRight, HeartHandshake, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../motion'

// Section de clôture réutilisable, ton sombre, sans promesse non vérifiée.
export default function CTASection({
  eyebrow,
  title,
  text,
  primary,
  primaryTo = '/contact',
  secondary,
  secondaryTo,
  secondaryHref,
  tone = 'forest',
}) {
  const dark = tone === 'forest'
  return (
    <section className={`${dark ? 'section-deep' : 'section-forest-wash'} section relative overflow-hidden`}>
      <div
        className={`pointer-events-none absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full border ${
          dark ? 'border-white/10' : 'border-forest/15'
        }`}
        aria-hidden="true"
      />
      <div
        className={`pointer-events-none absolute -bottom-40 left-[12%] h-[30rem] w-[30rem] rounded-full border ${
          dark ? 'border-white/8' : 'border-serenity/12'
        }`}
        aria-hidden="true"
      />
      <div className="ui-container-wide relative">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            <h2 className={`display-2 mt-3 ${dark ? 'text-white' : 'text-ink'}`}>{title}</h2>
            {text ? (
              <p className={`lead mt-4 ${dark ? 'text-cream/78' : ''}`}>{text}</p>
            ) : null}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link to={primaryTo} className={`btn ${dark ? 'btn-on-dark' : 'btn-primary'} btn-lg`}>
              <HeartHandshake size={18} aria-hidden="true" />
              {primary}
            </Link>
            {secondary && secondaryTo ? (
              <Link to={secondaryTo} className={`btn ${dark ? 'btn-outline-light' : 'btn-secondary'} btn-lg`}>
                {secondary}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : null}
            {secondary && secondaryHref ? (
              <a
                href={secondaryHref}
                className={`btn ${dark ? 'btn-outline-light' : 'btn-secondary'} btn-lg`}
                target={secondaryHref.startsWith('http') ? '_blank' : undefined}
                rel={secondaryHref.startsWith('http') ? 'noreferrer noopener' : undefined}
              >
                <Mail size={16} aria-hidden="true" />
                {secondary}
              </a>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
