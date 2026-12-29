import PhotoHero from '../components/ui/PhotoHero'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Mail, PhoneCall, Printer } from 'lucide-react'
import CoverArt from '../components/art/CoverArt'
import { ResourceCard } from '../components/ui/Cards'
import MobileCardPager from '../components/ui/MobileCardPager'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { contactDetails, resources } from '../data/siteContent'
import NotFoundPage from './NotFoundPage'

export default function ResourceDetailPage() {
  const { slug } = useParams()
  const { t, copy, localized } = useAppSettings()
  const resource = resources.find((item) => item.slug === slug)

  usePageMeta({
    title: resource ? localized(resource.title) : copy.resources.notFoundTitle,
    description: resource ? localized(resource.excerpt) : copy.resources.notFoundText,
    siteName: t.meta.siteName,
  })

  if (!resource) return <NotFoundPage />

  const related = resources.filter((item) => item.slug !== resource.slug).slice(0, 3)

  return (
    <>
      <article>
        <PhotoHero src="/images/sinformer.webp">
            <Link to="/s-informer" className="link-arrow text-[0.78rem]">
              <ArrowLeft size={14} aria-hidden="true" />
              {copy.resources.detail.back}
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="chip chip-serenity">{localized(resource.type)}</span>
              <span className="chip">{localized(resource.category)}</span>
              <span className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-muted">
                <Clock size={12} aria-hidden="true" />
                {resource.readTime} {t.common.minRead}
              </span>
            </div>

            <h1 className="display-1 mt-4 text-ink">{localized(resource.title)}</h1>
            <p className="lead mt-5">{localized(resource.excerpt)}</p>
        </PhotoHero>

        <div className="section-sm section-ivory">
          <div className="ui-container-narrow">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                {copy.resources.detail.readingTime} · {resource.readTime} {t.common.minRead}
              </span>
              <button type="button" onClick={() => window.print()} className="btn btn-ghost btn-sm">
                <Printer size={14} aria-hidden="true" />
                {t.common.print}
              </button>
            </div>
            <Reveal className="art-frame overflow-hidden">
              <div className="aspect-[16/9] w-full">
                <CoverArt variant={resource.art} alt={localized(resource.title)} eager className="h-full" />
              </div>
            </Reveal>

            <div className="prose-editorial mt-10">
              {resource.body.map((paragraph, index) => (
                <p key={index}>{localized(paragraph)}</p>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-serenity/18 bg-sky/40 p-6">
              <h2 className="display-4 text-ink">{copy.resources.detail.keyPoints}</h2>
              <ul className="mt-3 space-y-2.5">
                {resource.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                    <span>{localized(point)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-2xl border border-forest/15 bg-cream/70 p-6">
              <h2 className="display-4 text-ink">{copy.resources.detail.helpTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.resources.detail.helpText}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={contactDetails.lines[0].href} className="btn btn-primary btn-sm">
                  <PhoneCall size={14} aria-hidden="true" />
                  {contactDetails.lines[0].number}
                </a>
                <a href={contactDetails.emailHref} className="btn btn-secondary btn-sm">
                  <Mail size={14} aria-hidden="true" />
                  {t.header.help}
                </a>
              </div>
              <p className="mt-3 text-[0.7rem] leading-relaxed text-muted">{copy.resources.detail.printNote}</p>
            </div>
          </div>
        </div>
      </article>

      <section className="section-sm section-cream">
        <div className="ui-container-wide">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display-3 text-ink">{copy.resources.detail.related}</h2>
            <Link to="/s-informer" className="link-arrow text-[0.78rem]">
              {t.common.seeAllResources}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <MobileCardPager
            items={related}
            className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            getKey={(item) => item.slug}
            renderItem={(item) => (
              <ResourceCard resource={item} to={`/s-informer/${item.slug}`} />
            )}
          />
        </div>
      </section>
    </>
  )
}
