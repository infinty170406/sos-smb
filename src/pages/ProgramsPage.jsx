import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Search, Sparkles } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import Accordion from '../components/ui/Accordion'
import CTASection from '../components/ui/CTASection'
import MobileStepper from '../components/ui/MobileStepper'
import MobileCardPager from '../components/ui/MobileCardPager'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import {
  officialActions,
  officialMeans,
  officialSolutions,
  officialTargets,
  programs,
  thematicAxes,
  thematicCategories,
} from '../data/siteContent'

export default function ProgramsPage() {
  const { t, copy, localized } = useAppSettings()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  usePageMeta({ title: copy.programs.meta.title, description: copy.programs.meta.description, siteName: t.meta.siteName })

  const filteredAxes = useMemo(() => {
    const term = query.trim().toLowerCase()
    return thematicAxes.filter((axis) => {
      const matchesCategory = category === 'all' || axis.category === category
      const haystack = `${localized(axis.title)} ${localized(axis.desc)}`.toLowerCase()
      return matchesCategory && (!term || haystack.includes(term))
    })
  }, [category, query, localized])

  return (
    <MobileStepper
      steps={[
        {
          id: 'programmes',
          label: t.nav.programs,
          content: (
            <>
      <PageHero
        eyebrow={copy.programs.hero.eyebrow}
        title={copy.programs.hero.title}
        lead={copy.programs.hero.lead}
        breadcrumb={t.nav.programs}
        imageSrc="/images/programmes.webp"
        artAlt={copy.programs.hero.title}
      >
        <div className="program-jumps flex flex-wrap gap-2">
          {programs.map((program) => (
            <a key={program.id} href={`#${program.id}`} className="chip chip-forest normal-case tracking-normal">
              {localized(program.title)}
            </a>
          ))}
        </div>
      </PageHero>

      {/* PROGRAMMES DÉTAILLÉS */}
      <section className="section section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading
            eyebrow={copy.programs.pillars.eyebrow}
            title={copy.programs.pillars.title}
            lead={copy.programs.pillars.lead}
          />
          <MobileCardPager
            items={programs}
            className="mt-10 space-y-4"
            getKey={(program) => program.id}
            renderItem={(program, index) => (
              <div id={program.id} className="scroll-mt-28">
                <article className="card grid overflow-hidden lg:grid-cols-[0.85fr_1.15fr]">
                  <div className="program-card-visual relative min-h-[12rem] overflow-hidden">
                    <div className="absolute inset-0">
                      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                        <span className="program-index font-display text-4xl font-semibold">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <span className="program-badge chip">{localized(program.title)}</span>
                          <p className="program-subtitle mt-3 max-w-sm text-[0.78rem] leading-relaxed">
                            {localized(program.audience)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="display-3 text-ink">{localized(program.title)}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{localized(program.text)}</p>
                    <dl className="mt-5 grid gap-4 border-t border-ink/8 pt-5 sm:grid-cols-2">
                      <div>
                        <dt className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-forest-deep">
                          {copy.programs.pillars.audienceLabel}
                        </dt>
                        <dd className="mt-1 text-[0.82rem] leading-relaxed text-muted">{localized(program.audience)}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-serenity-deep">
                          {copy.programs.pillars.accessLabel}
                        </dt>
                        <dd className="mt-1 text-[0.82rem] leading-relaxed text-muted">{localized(program.access)}</dd>
                      </div>
                    </dl>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/8 pt-5">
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
                      <Link to="/contact" className="link-arrow">
                        {t.header.help}
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            )}
          />
        </div>
      </section>
            </>
          ),
        },
        {
          id: 'dispositif',
          label: localized({ fr: 'Actions & Moyens', en: 'Actions & Methods' }),
          content: (
      /* ACTIONS, MOYENS, CIBLES & SOLUTIONS */
      <section className="section section-forest-wash relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading
            eyebrow={localized({ fr: 'Dispositif d’intervention', en: 'Operational framework' })}
            title={localized({
              fr: 'Nos actions, moyens, cibles et solutions.',
              en: 'Our actions, methods, communities and solutions.',
            })}
            lead={localized({
              fr: 'Une boîte à outils complète pour répondre aux réalités des jeunes, des familles, des écoles et des milieux professionnels.',
              en: 'A complete toolkit addressing the realities of youth, families, schools and workplaces.',
            })}
          />
          <MobileCardPager
            items={[
              {
                key: 'actions',
                title: { fr: 'Nos actions & activités', en: 'Our actions & activities' },
                items: localized(officialActions),
                chip: 'chip-forest',
              },
              {
                key: 'means',
                title: { fr: 'Nos moyens d’action', en: 'Our methods' },
                items: localized(officialMeans),
                chip: 'chip-serenity',
              },
              {
                key: 'targets',
                title: { fr: 'Nos cibles & communautés', en: 'Communities we serve' },
                items: localized(officialTargets),
                chip: 'chip-lilac',
              },
              {
                key: 'solutions',
                title: { fr: 'Nos solutions concrètes', en: 'Our concrete solutions' },
                items: localized(officialSolutions),
                chip: 'chip-forest',
              },
            ]}
            className="mt-10 grid gap-5 md:grid-cols-2"
            getKey={(block) => block.key}
            renderItem={(block) => (
              <div className="card h-full p-6 sm:p-7">
                <span className={`chip ${block.chip}`}>{localized(block.title)}</span>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {block.items.map((item) => (
                    <li key={item} className="rounded-lg border border-ink/8 bg-cream/65 px-2.5 py-1 text-[0.76rem] font-medium text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          />
        </div>
      </section>
          ),
        },
        {
          id: 'axes',
          label: localized({ fr: '22 Axes', en: '22 Areas' }),
          content: (
      /* 22 AXES */
      <section id="axes" className="section section-cream relative scroll-mt-24 overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.programs.axes.eyebrow} title={copy.programs.axes.title} lead={copy.programs.axes.lead} />

          <Reveal delay={0.08} className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={t.common.filters}>
              {thematicCategories.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  aria-pressed={category === item.id}
                  className={`shop-pill rounded-full border px-3 py-1.5 text-[0.7rem] font-bold transition-colors ${
                    category === item.id
                      ? 'is-active'
                      : 'border-ink/10 bg-white text-muted hover:border-forest/30 hover:text-forest-deep'
                  }`}
                >
                  {localized(item.label)}
                </button>
              ))}
            </div>
            <label className="relative flex items-center lg:w-72">
              <Search size={15} className="pointer-events-none absolute left-3.5 text-muted" aria-hidden="true" />
              <span className="sr-only">{copy.programs.axes.searchPlaceholder}</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.programs.axes.searchPlaceholder}
                className="field field-search"
              />
            </label>
          </Reveal>

          <MobileCardPager
            items={filteredAxes}
            className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
            getKey={(axis) => axis.id}
            renderItem={(axis) => (
              <div className="card h-full border-l-2 border-l-forest/30 p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[0.92rem] font-extrabold leading-snug text-ink">{localized(axis.title)}</h3>
                  <span className="font-display text-sm font-semibold text-forest/35">
                    {String(axis.id).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{localized(axis.desc)}</p>
              </div>
            )}
          />

          {filteredAxes.length === 0 ? (
            <p className="mt-8 rounded-2xl border border-ink/10 bg-white p-6 text-sm text-muted">{copy.programs.axes.empty}</p>
          ) : (
            <p className="mt-4 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-muted">
              {filteredAxes.length} / {thematicAxes.length} {t.common.results}
            </p>
          )}
        </div>
      </section>
          ),
        },
        {
          id: 'faq',
          label: 'FAQ',
          content: (
            <>
      {/* FAQ */}
      <section className="section section-serenity relative overflow-hidden">
        <div className="ui-container-wide relative grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <span className="eyebrow">{copy.programs.faq.eyebrow}</span>
            <h2 className="display-2 mt-3 text-ink">{copy.programs.faq.title}</h2>
            <div className="mt-6 rounded-2xl border border-forest/12 bg-white/70 p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-forest-deep">
                <Sparkles size={16} aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm leading-relaxed text-muted">{copy.programs.faq.items[1].a}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={copy.programs.faq.items} />
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow={copy.programs.cta.eyebrow}
        title={copy.programs.cta.title}
        text={copy.programs.cta.text}
        primary={copy.programs.cta.primary}
        primaryTo="/contact"
        secondary={copy.programs.cta.secondary}
        secondaryTo="/benevolat"
      />
            </>
          ),
        },
      ]}
    />
  )
}
