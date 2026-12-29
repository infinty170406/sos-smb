import { Link } from 'react-router-dom'
import { ArrowRight, HeartHandshake, Info, Megaphone, Package, PenLine, Users } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ui/ContactForm'
import Accordion from '../components/ui/Accordion'
import CTASection from '../components/ui/CTASection'
import MobileStepper from '../components/ui/MobileStepper'
import MobileCardPager from '../components/ui/MobileCardPager'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'

const roleIcons = [HeartHandshake, Megaphone, Package, PenLine]

export default function VolunteerPage() {
  const { t, copy, localized } = useAppSettings()
  usePageMeta({ title: copy.volunteer.meta.title, description: copy.volunteer.meta.description, siteName: t.meta.siteName })

  return (
    <MobileStepper
      steps={[
        {
          id: 'missions',
          label: localized({ fr: 'Missions', en: 'Roles' }),
          content: (
            <>
      <PageHero
        eyebrow={copy.volunteer.hero.eyebrow}
        title={copy.volunteer.hero.title}
        lead={copy.volunteer.hero.lead}
        note={copy.volunteer.hero.note}
        breadcrumb={t.nav.volunteer}
        imageSrc="/images/actualites.webp"
        artAlt={copy.volunteer.hero.title}
      >
        <a href="#candidature" className="btn btn-primary">
          {copy.volunteer.form.title}
          <ArrowRight size={15} aria-hidden="true" />
        </a>
      </PageHero>

      {/* MISSIONS */}
      <section className="section section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.volunteer.roles.eyebrow} title={copy.volunteer.roles.title} lead={copy.volunteer.roles.lead} />
          <MobileCardPager
            items={copy.volunteer.roles.items}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            getKey={(role) => role.title}
            renderItem={(role, index) => {
              const Icon = roleIcons[index % roleIcons.length]
              return (
                <div className="card h-full p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-forest-deep">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="display-4 mt-4 text-ink">{role.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{role.text}</p>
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
          id: 'parcours',
          label: localized({ fr: 'Parcours', en: 'Process' }),
          content: (
      /* PARCOURS + CADRE */
      <section className="section section-forest-wash relative overflow-hidden">
        <div className="ui-container-wide relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <Reveal>
              <span className="eyebrow">{copy.volunteer.process.eyebrow}</span>
              <h2 className="display-2 mt-3 text-ink">{copy.volunteer.process.title}</h2>
              <p className="lead mt-4">{copy.volunteer.process.lead}</p>
            </Reveal>
            <MobileCardPager
              items={copy.volunteer.process.steps}
              className="mt-8 space-y-4"
              getKey={(step) => step.num}
              renderItem={(step) => (
                <div className="flex gap-4 rounded-2xl border border-ink/8 bg-white/80 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-forest font-display text-sm font-bold text-white">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="headline-sans text-ink">{step.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              )}
            />
          </div>

          <Reveal delay={0.1}>
            <div className="card volunteer-framework h-full bg-forest-deep p-6 sm:p-8">
              <span className="eyebrow text-mint">{copy.volunteer.commitments.eyebrow}</span>
              <h2 className="display-3 mt-3 text-white">{copy.volunteer.commitments.title}</h2>
              <ul className="mt-5 space-y-3">
                {copy.volunteer.commitments.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-cream/78">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-start gap-2 rounded-xl border border-white/12 bg-white/5 p-3 text-[0.72rem] leading-relaxed text-cream/65">
                <Info size={14} className="mt-0.5 shrink-0 text-mint" aria-hidden="true" />
                <span>{copy.volunteer.commitments.note}</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>
          ),
        },
        {
          id: 'candidature',
          label: localized({ fr: 'Candidature', en: 'Apply' }),
          content: (
            <>
      {/* CANDIDATURE */}
      <section id="candidature" className="section section-ivory relative scroll-mt-24 overflow-hidden">
        <div className="ui-container-wide relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <Reveal>
            <span className="eyebrow">{copy.volunteer.hero.eyebrow}</span>
            <h2 className="display-2 mt-3 text-ink">{copy.volunteer.form.title}</h2>
            <p className="lead mt-4">{copy.volunteer.form.text}</p>
            <div className="mt-6 rounded-2xl border border-forest/12 bg-cream/70 p-4">
              <p className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-muted">
                <Users size={15} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                <span>{copy.volunteer.process.lead}</span>
              </p>
            </div>
            <Link to="/contact" className="link-arrow mt-5 text-[0.8rem]">
              {copy.volunteer.cta.action}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm variant="volunteer" formCopy={copy.volunteer.form} />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-sm section-serenity relative overflow-hidden">
        <div className="ui-container-narrow relative">
          <SectionHeading eyebrow={copy.volunteer.faq.eyebrow} title={copy.volunteer.faq.title} />
          <Reveal delay={0.08} className="mt-7">
            <Accordion items={copy.volunteer.faq.items} />
          </Reveal>
        </div>
      </section>

      <CTASection
        title={copy.volunteer.cta.title}
        text={copy.volunteer.cta.text}
        primary={copy.volunteer.cta.action}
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
