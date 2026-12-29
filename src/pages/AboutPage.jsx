import { Link } from 'react-router-dom'
import {
  Compass,
  HeartHandshake,
  Mail,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import MobileStepper from '../components/ui/MobileStepper'
import MobileCardPager from '../components/ui/MobileCardPager'
import { Reveal } from '../components/motion'
import { LogoMark } from '../components/art/Illustrations'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import {
  officialContext,
  officialObjectives,
  officialValues,
  organization,
  teamMembers,
  timeline,
} from '../data/siteContent'

const missionIcons = [Target, Compass, HeartHandshake, Users]

export default function AboutPage() {
  const { t, copy, localized } = useAppSettings()
  usePageMeta({ title: copy.about.meta.title, description: copy.about.meta.description, siteName: t.meta.siteName })

  const founder = teamMembers[0]

  return (
    <MobileStepper
      steps={[
        {
          id: 'histoire',
          label: localized({ fr: 'Histoire', en: 'Story' }),
          content: (
            <>
              <PageHero
        eyebrow={copy.about.hero.eyebrow}
        title={copy.about.hero.title}
        lead={copy.about.hero.lead}
        breadcrumb={t.nav.about}
        imageSrc="/images/notre-histoire.webp"
        artAlt={copy.about.hero.caption}
      >
        <div className="flex flex-wrap items-center gap-2 text-[0.68rem] font-bold text-muted">
          <span className="chip chip-forest">{organization.registration}</span>
          <span className="chip">{organization.law}</span>
        </div>
      </PageHero>

      {/* HISTOIRE */}
      <section className="section section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.about.timeline.eyebrow} title={copy.about.timeline.title} lead={copy.about.timeline.lead} />
          <div className="mt-12 border-l border-forest/20 pl-6 sm:pl-10">
            {timeline.map((item, index) => (
              <Reveal
                key={item.year}
                delay={index * 0.05}
                className="relative pb-10 pl-4 last:pb-0 sm:pl-8"
              >
                <span
                  className="absolute -left-[1.72rem] top-1.5 h-3 w-3 rounded-full border-2 border-ivory bg-forest sm:-left-[2.93rem]"
                  aria-hidden="true"
                />
                <div className="grid gap-2 sm:grid-cols-[8rem_1fr] sm:gap-8">
                  <span className="font-display text-xl font-semibold leading-tight text-forest-deep">
                    {item.year}
                  </span>
                  <div className="max-w-3xl">
                    <h3 className="headline-sans text-ink">{localized(item.title)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[0.92rem]">
                      {localized(item.text)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
            </>
          ),
        },
        {
          id: 'mission',
          label: localized({ fr: 'Mission & Objectifs', en: 'Mission & Goals' }),
          content: (
            <>
      {/* CONTEXTE & OBJECTIFS OFFICIELS */}
      <section className="section section-cream relative overflow-hidden">
        <div className="ui-container-wide relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <Reveal>
            <span className="eyebrow">{localized(officialContext.eyebrow)}</span>
            <h2 className="display-2 mt-3 text-ink">{localized(officialContext.title)}</h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              {localized(officialContext.paragraphs).map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card h-full p-6 sm:p-8">
              <span className="eyebrow">
                {localized({ fr: 'Objectifs de l’association', en: 'Association objectives' })}
              </span>
              <h3 className="display-3 mt-3 text-ink">
                {localized({
                  fr: 'Cinq objectifs pour agir durablement.',
                  en: 'Five objectives for lasting impact.',
                })}
              </h3>
              <ol className="mt-6 space-y-4">
                {officialObjectives.map((obj) => (
                  <li key={obj.num} className="flex items-start gap-3.5 border-t border-ink/8 pt-4 first:border-t-0 first:pt-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint font-display text-xs font-bold text-forest-deep">
                      {obj.num}
                    </span>
                    <p className="text-sm leading-relaxed text-muted">{localized(obj.text)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MISSION */}
      <section className="section section-forest-wash relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.about.mission.eyebrow} title={copy.about.mission.title} lead={copy.about.mission.lead} />
          <MobileCardPager
            items={copy.about.mission.items}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5"
            getKey={(item) => item.title}
            renderItem={(item, index) => {
              const Icon = missionIcons[index % missionIcons.length]
              return (
                <div className="card h-full p-6 sm:p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-forest-deep">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="display-4 mt-4 text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              )
            }}
          />
        </div>
      </section>
            </>
          ),
        },
        {
          id: 'valeurs',
          label: localized({ fr: 'Nos 10 valeurs', en: '10 Values' }),
          content: (
      /* VALEURS */
      <section className="section section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.about.values.eyebrow} title={copy.about.values.title} lead={copy.about.values.lead} />

          <MobileCardPager
            items={officialValues}
            className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
            getKey={(value) => value.id}
            renderItem={(value) => (
              <div className="h-full rounded-2xl border border-ink/8 bg-white p-5 transition-colors hover:border-forest/25">
                <div className="mb-3 flex h-32 items-center justify-center overflow-hidden rounded-2xl bg-cream p-2">
                  <img
                    src={value.image}
                    alt={localized(value.title)}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-xl object-contain"
                  />
                </div>
                <h3 className="mt-3 text-[0.9rem] font-extrabold text-ink">{localized(value.title)}</h3>
                <p className="mt-1.5 text-[0.76rem] leading-relaxed text-muted">{localized(value.text)}</p>
              </div>
            )}
          />
        </div>
      </section>
          ),
        },
        {
          id: 'equipe',
          label: localized({ fr: 'Équipe', en: 'Team' }),
          content: (
            <>
      {/* ÉQUIPE */}
      <section className="section section-serenity relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.about.team.eyebrow} title={copy.about.team.title} lead={copy.about.team.lead} />
          <MobileCardPager
            items={['founder', 'team']}
            className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
            getKey={(card) => card}
            renderItem={(card) =>
              card === 'founder' ? (
                <div className="card h-full overflow-hidden">
                  <div className="flex items-center gap-4 border-b border-ink/8 bg-white p-5 sm:p-6">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cream p-2 ring-1 ring-ink/8">
                      <LogoMark className="h-full w-auto object-contain" />
                    </span>
                    <div>
                      <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.18em] text-forest">
                        {copy.about.team.founderLabel}
                      </span>
                      <h3 className="font-display text-xl font-semibold leading-snug text-ink">{founder.name}</h3>
                      <p className="text-[0.76rem] font-semibold text-muted">{localized(founder.role)}</p>
                    </div>
                  </div>
                  <div className="bg-white p-5 sm:p-6">
                    <p className="text-sm leading-relaxed text-muted">{localized(founder.bio)}</p>
                  </div>
                </div>
              ) : (
                <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-ink/8 bg-white p-6 sm:p-8">
                  <div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lilac text-dignity">
                      <ShieldCheck size={18} aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-[0.92rem] font-semibold leading-relaxed text-ink">{copy.about.team.note}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{copy.about.team.teamNote}</p>
                  </div>
                  <Link to="/contact" className="btn btn-primary self-start">
                    <Mail size={15} aria-hidden="true" />
                    {copy.about.team.teamCta}
                  </Link>
                </div>
              )
            }
          />
        </div>
      </section>

      <CTASection
        eyebrow={copy.about.cta.eyebrow}
        title={copy.about.cta.title}
        text={copy.about.cta.text}
        primary={copy.about.cta.primary}
        primaryTo="/programmes"
        secondary={copy.about.cta.secondary}
        secondaryTo="/contact"
      />
            </>
          ),
        },
      ]}
    />
  )
}
