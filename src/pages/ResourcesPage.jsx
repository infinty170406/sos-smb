import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Search, ShoppingBag } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import MobileStepper from '../components/ui/MobileStepper'
import MobileCardPager from '../components/ui/MobileCardPager'
import { ResourceCard } from '../components/ui/Cards'
import CoverArt from '../components/art/CoverArt'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { formatFcfa, resources, shopProducts } from '../data/siteContent'

export default function ResourcesPage() {
  const { t, copy, localized } = useAppSettings()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [type, setType] = useState('all')

  usePageMeta({
    title: copy.resources.meta.title,
    description: copy.resources.meta.description,
    siteName: t.meta.siteName,
  })

  const categories = useMemo(() => {
    const unique = new Map()
    resources.forEach((resource) => unique.set(localized(resource.category), localized(resource.category)))
    return Array.from(unique.values())
  }, [localized])

  const types = useMemo(() => {
    const unique = new Map()
    resources.forEach((resource) => unique.set(localized(resource.type), localized(resource.type)))
    return Array.from(unique.values())
  }, [localized])

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    return resources.filter((resource) => {
      const matchesCategory = category === 'all' || localized(resource.category) === category
      const matchesType = type === 'all' || localized(resource.type) === type
      const haystack = `${localized(resource.title)} ${localized(resource.excerpt)} ${localized(resource.category)} ${localized(resource.type)}`.toLowerCase()
      return matchesCategory && matchesType && (!term || haystack.includes(term))
    })
  }, [query, category, type, localized])

  const featured = resources[0]

  return (
    <MobileStepper
      steps={[
        {
          id: 'decouvrir',
          label: localized({ fr: 'À la une', en: 'Featured' }),
          content: (
            <>
      <PageHero
        eyebrow={copy.resources.hero.eyebrow}
        title={copy.resources.hero.title}
        lead={copy.resources.hero.lead}
        breadcrumb={t.nav.learn}
        imageSrc="/images/sinformer.webp"
        artAlt={copy.resources.hero.title}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex flex-1 items-center sm:max-w-sm">
            <Search size={16} className="pointer-events-none absolute left-3.5 text-muted" aria-hidden="true" />
            <span className="sr-only">{copy.resources.hero.searchPlaceholder}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.resources.hero.searchPlaceholder}
              className="field field-search"
            />
          </label>
          <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-muted">
            {resources.length} {t.common.results}
          </span>
        </div>
      </PageHero>

      <section className="section-sm section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <Reveal className="h-full">
            <Link
              to={`/s-informer/${featured.slug}`}
              className="group card card-hover grid h-full overflow-hidden sm:grid-cols-2"
            >
              <div className="relative aspect-[16/11] overflow-hidden sm:aspect-auto">
                <CoverArt variant={featured.art} alt="" className="h-full" />
                <span className="absolute left-4 top-4 chip chip-serenity">{copy.resources.featured}</span>
              </div>
              <div className="flex flex-col justify-between gap-5 p-6">
                <div>
                  <span className="text-[0.64rem] font-bold uppercase tracking-[0.12em] text-muted">
                    {localized(featured.type)} · {localized(featured.category)}
                  </span>
                  <h2 className="display-3 mt-2 text-ink transition-colors group-hover:text-forest-deep">
                    {localized(featured.title)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{localized(featured.excerpt)}</p>
                </div>
                <span className="link-arrow">
                  {copy.resources.readLabel}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <div className="card flex h-full flex-col justify-between gap-5 bg-forest-deep p-6 text-cream">
              <div>
                <span className="eyebrow text-mint">{copy.resources.breathing.eyebrow}</span>
                <h2 className="display-3 mt-3 text-white">{copy.resources.breathing.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-cream/72">{copy.resources.breathing.text}</p>
              </div>
              <div className="rounded-2xl bg-white/8 p-4">
                <p className="font-display text-lg italic leading-snug text-mint">
                  {copy.home.listening.quote}
                </p>
              </div>
              <Link to="/contact" className="btn btn-on-dark btn-sm self-start">
                {t.header.help}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
            </>
          ),
        },
        {
          id: 'guides',
          label: localized({ fr: 'Guides', en: 'Guides' }),
          content: (
      <section className="section section-cream relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.resources.filterLabel} title={copy.resources.allTitle} />

          <Reveal delay={0.06} className="mt-6 grid gap-4 rounded-2xl border border-ink/8 bg-white/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                {copy.resources.filterLabel}
              </span>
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
                {copy.resources.hero.all}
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

            <div className="flex flex-wrap items-center gap-2 border-t border-ink/8 pt-4">
              <span className="mr-1 text-[0.62rem] font-extrabold uppercase tracking-[0.16em] text-muted">
                {copy.resources.typeLabel}
              </span>
              <button
                type="button"
                onClick={() => setType('all')}
                aria-pressed={type === 'all'}
                className={`shop-pill rounded-full border px-3 py-1.5 text-[0.7rem] font-bold transition-colors ${
                  type === 'all'
                    ? 'is-active'
                    : 'border-ink/10 bg-white text-muted hover:border-serenity/40 hover:text-serenity-deep'
                }`}
              >
                {t.common.all}
              </button>
              {types.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setType(item)}
                  aria-pressed={type === item}
                  className={`shop-pill rounded-full border px-3 py-1.5 text-[0.7rem] font-bold transition-colors ${
                    type === item
                      ? 'is-active'
                      : 'border-ink/10 bg-white text-muted hover:border-serenity/40 hover:text-serenity-deep'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>

          <MobileCardPager
            items={filtered}
            className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
            getKey={(resource) => resource.slug}
            renderItem={(resource) => (
              <ResourceCard resource={resource} to={`/s-informer/${resource.slug}`} />
            )}
          />

          {filtered.length === 0 ? (
            <p className="mt-8 rounded-2xl border border-ink/10 bg-white p-6 text-sm text-muted">
              {copy.resources.empty}
            </p>
          ) : null}
        </div>
      </section>
          ),
        },
        {
          id: 'livrets',
          label: 'Collection 100% AGIR',
          content: (
            <>
      {/* COLLECTION 100% AGIR — LIVRETS IMPRIMÉS */}
      <section className="section section-cream relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading
            eyebrow={localized({ fr: 'Publications officielles', en: 'Official publications' })}
            title={localized({
              fr: 'Collection 100% AGIR : nos livrets imprimés.',
              en: '100% AGIR Collection: our printed booklets.',
            })}
            lead={localized({
              fr: 'Conçus par SOS SMB pour les familles, les écoles, les jeunes et les structures d’accompagnement. Disponibles à l’unité (2 500 FCFA) ou en pack solidaire (6 500 FCFA).',
              en: 'Produced by SOS SMB for families, schools, youth and support organisations. Available individually (2,500 FCFA) or as a solidarity pack (6,500 FCFA).',
            })}
            action={localized({ fr: 'Ouvrir la boutique', en: 'Open the shop' })}
            actionTo="/boutique"
          />

          <MobileCardPager
            items={shopProducts.filter((item) => item.category === 'booklets')}
            className="mt-9 grid gap-5 md:grid-cols-3"
            getKey={(booklet) => booklet.id}
            renderItem={(booklet) => (
              <article className="card flex h-full flex-col overflow-hidden">
                <div className="relative flex h-64 items-center justify-center bg-cream p-4">
                  <img
                    src={booklet.images[0].src}
                    alt={localized(booklet.title)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-xl object-contain"
                  />
                  <span className="absolute left-4 top-4 chip chip-forest">
                    {formatFcfa(booklet.price)}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="display-4 text-ink">{localized(booklet.title)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {localized(booklet.description)}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                    <Link to="/boutique" className="link-arrow">
                      <ShoppingBag size={14} aria-hidden="true" />
                      {localized({ fr: 'Commander', en: 'Order' })}
                    </Link>
                    <Link
                      to="/contact"
                      className="text-[0.74rem] font-bold text-muted underline underline-offset-4 hover:text-ink"
                    >
                      {localized({ fr: 'Pour une école', en: 'For a school' })}
                    </Link>
                  </div>
                </div>
              </article>
            )}
          />

          <Reveal className="mt-6 grid items-center gap-6 rounded-3xl border border-forest/15 bg-white p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="overflow-hidden rounded-2xl bg-cream p-2">
              <img
                src="/images/shop/collection-agir-pack.webp"
                alt={localized({ fr: 'Pack complet Collection 100% AGIR', en: 'Complete 100% AGIR Collection pack' })}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>
            <div>
              <span className="chip chip-serenity">
                <BookOpen size={12} aria-hidden="true" />
                {localized({ fr: 'Pack 3 livrets · 6 500 FCFA', en: '3-booklet pack · 6,500 FCFA' })}
              </span>
              <h3 className="display-3 mt-3 text-ink">
                {localized({
                  fr: 'Commandez le coffret complet des 3 livrets.',
                  en: 'Order the complete set of all 3 booklets.',
                })}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {localized({
                  fr: 'Chaque commande finance l’impression de nouveaux exemplaires distribués lors des sensibilisations scolaires et communautaires.',
                  en: 'Every order funds printing new copies distributed during school and community awareness sessions.',
                })}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link to="/boutique" className="btn btn-primary btn-sm">
                  <ShoppingBag size={15} aria-hidden="true" />
                  {localized({ fr: 'Commander sur la boutique', en: 'Order in the shop' })}
                </Link>
                <Link to="/contact" className="btn btn-secondary btn-sm">
                  {localized({ fr: 'Demander un lot établissement', en: 'Request school batch' })}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow={copy.resources.hero.eyebrow}
        title={copy.resources.cta.title}
        text={copy.resources.cta.text}
        primary={copy.resources.cta.action}
        primaryTo="/contact"
        secondary={t.nav.programs}
        secondaryTo="/programmes"
      />
            </>
          ),
        },
      ]}
    />
  )
}
