import { ArrowRight, ArrowUpRight, Clock, HeartHandshake, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import CoverArt from '../art/CoverArt'
import { useAppSettings } from '../../i18n'

const toneRing = {
  green: 'bg-mint text-forest-deep',
  blue: 'bg-sky text-serenity-deep',
  purple: 'bg-lilac text-dignity',
}

export function ArticleCard({ article, to, featured = false, className = '' }) {
  const { t, localized, formatDate } = useAppSettings()
  const title = localized(article.title)
  const excerpt = localized(article.excerpt)

  if (featured) {
    return (
      <Link
        to={to}
        className={`group card card-hover grid overflow-hidden lg:grid-cols-[1.05fr_0.95fr] ${className}`}
      >
        <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:h-full">
          <CoverArt variant={article.art} alt="" className="hover-media h-full" />
          <span className="absolute left-4 top-4 chip chip-on-dark bg-forest/55">{t.nav.news}</span>
        </div>
        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-muted">
              <span className="chip chip-lilac">{localized(article.category)}</span>
              <span>{formatDate(article.date)}</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={12} aria-hidden="true" />
                {article.readTime} {t.common.minRead}
              </span>
            </div>
            <h3 className="display-3 mt-4 text-ink transition-colors group-hover:text-forest-deep">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{excerpt}</p>
          </div>
          <span className="link-arrow">
            {t.common.readArticle}
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
    )
  }

  return (
    <Link to={to} className={`group card card-hover flex h-full flex-col overflow-hidden ${className}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <CoverArt variant={article.art} alt="" className="hover-media h-full" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.12em] text-muted">
          <span className={`chip ${toneRing[article.tone] || 'chip-forest'}`}>{localized(article.category)}</span>
          <span>{formatDate(article.date)}</span>
        </div>
        <h3 className="display-4 mt-3 text-ink transition-colors group-hover:text-forest-deep">{title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{excerpt}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-muted">
            <Clock size={12} aria-hidden="true" />
            {article.readTime} {t.common.minRead}
          </span>
          <span className="link-arrow text-[0.78rem]">
            {t.common.readMore}
            <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export function ProgramCard({ program, className = '', index }) {
  const { t, copy, localized } = useAppSettings()
  return (
    <article className={`card flex h-full flex-col overflow-hidden ${className}`} id={program.id}>
      <div className="relative h-52 overflow-hidden sm:h-56">
        <CoverArt variant={program.art} alt="" className="h-full" />
        {index != null ? (
          <span className="absolute left-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 font-display text-sm font-bold text-forest-deep">
            {String(index + 1).padStart(2, '0')}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="display-4 text-ink">{localized(program.title)}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{localized(program.text)}</p>
        <dl className="mt-4 space-y-2 border-t border-ink/8 pt-4 text-[0.78rem]">
          <div className="flex gap-2">
            <dt className="flex shrink-0 items-center gap-1 font-bold text-forest-deep">
              <Users size={13} aria-hidden="true" />
              {copy.programs.audienceLabel}
            </dt>
            <dd className="text-muted">{localized(program.audience)}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="flex shrink-0 items-center gap-1 font-bold text-serenity-deep">
              <HeartHandshake size={13} aria-hidden="true" />
              {copy.programs.accessLabel}
            </dt>
            <dd className="text-muted">{localized(program.access)}</dd>
          </div>
        </dl>
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5">
            {(Array.isArray(localized(program.tags))
              ? localized(program.tags)
              : String(localized(program.tags) || '').split('|')
            ).map((tag) => (
              <span key={tag} className="chip text-[0.6rem]">
                {tag}
              </span>
            ))}
          </div>
          <Link to="/contact" className="link-arrow mt-4">
            {t.header.help}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function ResourceCard({ resource, to, className = '' }) {
  const { t, localized } = useAppSettings()
  return (
    <Link to={to} className={`group card card-hover flex h-full flex-col overflow-hidden ${className}`}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <CoverArt variant={resource.art} alt="" className="hover-media h-full" />
        <span className={`absolute left-4 top-4 chip ${toneRing[resource.tone] || 'chip-forest'}`}>
          {localized(resource.type)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="text-[0.64rem] font-bold uppercase tracking-[0.12em] text-muted">
          {localized(resource.category)} · {resource.readTime} {t.common.minRead}
        </span>
        <h3 className="display-4 mt-2 text-ink transition-colors group-hover:text-forest-deep">
          {localized(resource.title)}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{localized(resource.excerpt)}</p>
        <span className="link-arrow mt-4">
          {t.common.readGuide}
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
