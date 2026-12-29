import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../motion'

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  actionTo,
  align = 'left',
  invert = false,
  className = '',
  level = 'h2',
}) {
  const Heading = level
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'items-start'
  return (
    <div
      className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between ${
        align === 'center' ? 'text-center' : ''
      } ${className}`}
    >
      <Reveal className={`flex max-w-3xl flex-col ${alignment}`}>
        {eyebrow ? (
          <span className={`eyebrow ${invert ? '' : align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</span>
        ) : null}
        <Heading className={`display-2 mt-3 ${invert ? 'text-white' : 'text-ink'} ${align === 'center' ? 'mx-auto' : ''}`}>
          {title}
        </Heading>
        {lead ? (
          <p className={`lead mt-4 ${invert ? 'text-cream/75' : ''} ${align === 'center' ? 'mx-auto' : ''}`}>
            {lead}
          </p>
        ) : null}
      </Reveal>
      {action && actionTo ? (
        <Reveal delay={0.1} className="shrink-0">
          <Link to={actionTo} className={`link-arrow ${invert ? 'text-mint' : ''}`}>
            {action}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>
      ) : null}
    </div>
  )
}
