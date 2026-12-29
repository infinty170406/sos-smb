import PhotoHero from '../components/ui/PhotoHero'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  MessageCircle,
  PenLine,
  PhoneCall,
  Share2,
} from 'lucide-react'
import CoverArt from '../components/art/CoverArt'
import { SecondaryIllustration } from '../components/art/Illustrations'
import { ArticleCard } from '../components/ui/Cards'
import MobileCardPager from '../components/ui/MobileCardPager'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { contactDetails, newsArticles } from '../data/siteContent'
import NotFoundPage from './NotFoundPage'

export default function ArticlePage() {
  const { slug } = useParams()
  const location = useLocation()
  const { t, copy, localized, formatDate } = useAppSettings()
  const article = newsArticles.find((item) => item.slug === slug)
  const [copied, setCopied] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
    }
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  usePageMeta({
    title: article ? localized(article.title) : copy.article.notFoundTitle,
    description: article ? localized(article.excerpt) : copy.article.notFoundText,
    siteName: t.meta.siteName,
  })

  if (!article) return <NotFoundPage />

  const title = localized(article.title)
  const shareUrl = `${title} — ${window.location.origin}${location.pathname}`
  const related = newsArticles.filter((item) => item.slug !== article.slug).slice(0, 2)
  const secondaryVariant =
    { storm: 'hope', community: 'solidarity', breath: 'listening', anxiety: 'anxiety', rebuilding: 'rebuilding' }[
      article.art
    ] || 'hope'

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <div
        ref={progressRef}
        className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-forest"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />
      <article>
        <PhotoHero src="/images/actualites.webp">
            <Link to="/actualites" className="link-arrow text-[0.78rem]">
              <ArrowLeft size={14} aria-hidden="true" />
              {copy.article.back}
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="chip chip-lilac">{localized(article.category)}</span>
              <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-muted">
                <PenLine size={12} aria-hidden="true" />
                {copy.article.byline}
              </span>
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.1em] text-muted">
                {copy.article.publishedOn} {formatDate(article.date)}
              </span>
              <span className="inline-flex items-center gap-1 text-[0.68rem] font-bold text-muted">
                <Clock size={12} aria-hidden="true" />
                {article.readTime} {t.common.minRead}
              </span>
            </div>

            <h1 className="display-1 mt-4 text-ink">{title}</h1>
            <p className="lead mt-5">{localized(article.excerpt)}</p>
        </PhotoHero>

        <div className="section-sm section-ivory">
          <div className="ui-container-narrow">
            <Reveal className="art-frame overflow-hidden">
              <div className="aspect-[16/9] w-full">
                <CoverArt variant={article.art} alt={title} eager className="h-full" />
              </div>
            </Reveal>

            <div className="prose-editorial mt-10">
              {article.body.map((paragraph, index) => (
                <p key={index}>{localized(paragraph)}</p>
              ))}

              <figure className="not-prose my-10 grid overflow-hidden rounded-2xl border border-ink/10 bg-cream sm:grid-cols-[0.8fr_1.2fr]">
                <div className="relative min-h-[13rem] overflow-hidden bg-mint">
                  <SecondaryIllustration
                    variant={secondaryVariant}
                    className="h-full w-full object-cover"
                    title=""
                  />
                </div>
                <figcaption className="flex flex-col justify-center p-6 sm:p-8">
                  <span className="eyebrow">{copy.article.summary}</span>
                  <p className="pull-quote mt-3 text-forest-deep">
                    {localized(article.excerpt)}
                  </p>
                  <span className="mt-4 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                    {copy.article.byline}
                  </span>
                </figcaption>
              </figure>
            </div>

            <div className="mt-10 rounded-2xl border border-forest/15 bg-cream/70 p-6">
              <h2 className="display-4 text-ink">{copy.article.keyPoints}</h2>
              <ul className="mt-3 space-y-2.5">
                {article.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                    <span>{localized(point)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-ink/10 py-4">
              <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-muted">
                <Share2 size={14} aria-hidden="true" />
                {copy.article.share}
              </span>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-ghost btn-sm"
              >
                <MessageCircle size={14} aria-hidden="true" />
                {copy.article.shareWhatsapp}
              </a>
              <button type="button" onClick={copyLink} className="btn btn-ghost btn-sm">
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? t.common.copied : t.common.copyLink}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? t.common.copied : ''}
              </span>
            </div>

            <div className="mt-8 rounded-2xl border border-serenity/20 bg-sky/50 p-6">
              <h2 className="display-4 text-ink">{copy.article.helpTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.article.helpText}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={contactDetails.lines[0].href} className="btn btn-primary btn-sm">
                  <PhoneCall size={14} aria-hidden="true" />
                  {contactDetails.lines[0].number}
                </a>
                <Link to="/contact" className="btn btn-secondary btn-sm">
                  {copy.article.helpContact}
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section-sm section-cream">
        <div className="ui-container-wide">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display-3 text-ink">{copy.article.related}</h2>
            <Link to="/actualites" className="link-arrow text-[0.78rem]">
              {t.common.seeAllArticles}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <MobileCardPager
            items={related}
            className="mt-6 grid gap-4 md:grid-cols-2"
            getKey={(item) => item.slug}
            renderItem={(item) => (
              <ArticleCard article={item} to={`/article/${item.slug}`} />
            )}
          />
        </div>
      </section>
    </>
  )
}
