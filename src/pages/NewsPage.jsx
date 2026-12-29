import { useMemo, useState } from 'react'
import { ArrowRight, Clock, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import MobileCardPager from '../components/ui/MobileCardPager'
import { ArticleCard } from '../components/ui/Cards'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { newsArticles } from '../data/siteContent'

export default function NewsPage() {
  const { t, copy, localized, formatDate } = useAppSettings()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')

  usePageMeta({ title: copy.news.meta.title, description: copy.news.meta.description, siteName: t.meta.siteName })

  const categories = useMemo(() => {
    const unique = new Map()
    newsArticles.forEach((article) => unique.set(localized(article.category), localized(article.category)))
    return Array.from(unique.values())
  }, [localized])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return newsArticles.filter((article) => {
      const matchesCategory = category === 'all' || localized(article.category) === category
      const haystack = `${localized(article.title)} ${localized(article.excerpt)} ${localized(article.category)}`.toLowerCase()
      return matchesCategory && (!term || haystack.includes(term))
    })
  }, [query, category, localized])

  const [featured, ...rest] = newsArticles
  const showFeatured = category === 'all' && !query.trim()
  const list = showFeatured ? rest : filtered
  const latestDate = newsArticles.reduce(
    (latest, article) => (article.date > latest ? article.date : latest),
    newsArticles[0].date,
  )

  return (
    <>
      <PageHero
        eyebrow={copy.news.hero.eyebrow}
        title={copy.news.hero.title}
        lead={copy.news.hero.lead}
        breadcrumb={t.nav.news}
        imageSrc="/images/actualites.webp"
        artAlt={copy.news.hero.title}
      />

      {showFeatured ? (
        <section className="section-sm section-ivory relative overflow-hidden">
          <div className="ui-container-wide relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">{copy.news.featuredLabel}</span>
                <h2 className="display-2 mt-3 max-w-2xl text-ink">{copy.news.listTitle}</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">{copy.news.hero.lead}</p>
            </div>

            <Reveal delay={0.08} className="mt-8">
              <ArticleCard article={featured} to={`/article/${featured.slug}`} featured />
            </Reveal>
          </div>
        </section>
      ) : null}

      <section className={`section ${showFeatured ? 'section-cream' : 'section-ivory'} relative overflow-hidden`}>
        <div className="ui-container-wide relative">
          <SectionHeading
            eyebrow={showFeatured ? copy.news.hero.eyebrow : copy.news.featuredLabel}
            title={showFeatured ? t.common.seeAllArticles : copy.news.listTitle}
          />

          <Reveal delay={0.06} className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.common.filters}>
              <button
                type="button"
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
                className={`shop-pill rounded-full border px-3 py-1.5 text-[0.7rem] font-bold transition-colors ${
                  category === 'all'
                    ? 'is-active'
                    : 'border-ink/10 bg-white text-muted hover:border-forest/30 hover:text-forest-deep'
                }`}
              >
                {copy.news.allCategories}
              </button>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                  className={`shop-pill rounded-full border px-3 py-1.5 text-[0.7rem] font-bold transition-colors ${
                    category === item
                      ? 'is-active'
                      : 'border-ink/10 bg-white text-muted hover:border-forest/30 hover:text-forest-deep'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="relative flex items-center lg:w-72">
              <Search size={15} className="pointer-events-none absolute left-3.5 text-muted" aria-hidden="true" />
              <span className="sr-only">{copy.news.searchPlaceholder}</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.news.searchPlaceholder}
                className="field field-search"
              />
            </label>
          </Reveal>

          {list.length ? (
            <MobileCardPager
              items={list}
              className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
              getKey={(article) => article.slug}
              renderItem={(article) => (
                <ArticleCard article={article} to={`/article/${article.slug}`} />
              )}
            />
          ) : (
            <p className="mt-8 rounded-2xl border border-ink/10 bg-white p-6 text-sm text-muted">
              {copy.news.empty}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-muted">
            <span>
              {list.length} {copy.news.resultLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={12} aria-hidden="true" />
              {t.common.updated} {formatDate(latestDate)}
            </span>
          </div>
        </div>
      </section>

      <section className="section-sm section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative grid gap-6 rounded-3xl border border-forest/12 bg-mint p-6 sm:p-9 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="eyebrow">{copy.news.featuredLabel}</span>
            <h2 className="display-3 mt-2 text-ink">{copy.news.cta.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{copy.news.cta.text}</p>
          </div>
          <div className="flex flex-wrap gap-2 lg:justify-end">
            <Link to="/contact" className="btn btn-primary">
              {copy.news.cta.action}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/s-informer" className="btn btn-secondary">
              {t.common.seeAllResources}
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow={copy.home.engage.eyebrow}
        title={copy.home.engage.title}
        text={copy.home.engage.lead}
        primary={copy.home.engage.volunteerCta}
        primaryTo="/benevolat"
        secondary={copy.home.engage.partnerCta}
        secondaryTo="/contact"
      />
    </>
  )
}
