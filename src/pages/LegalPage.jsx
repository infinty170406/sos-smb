import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { contactDetails, legalSections } from '../data/siteContent'

export default function LegalPage() {
  const { t, copy, localized } = useAppSettings()
  usePageMeta({ title: copy.legal.meta.title, description: copy.legal.meta.description, siteName: t.meta.siteName })

  return (
    <>
      <PageHero
        eyebrow={copy.legal.hero.eyebrow}
        title={copy.legal.hero.title}
        lead={copy.legal.hero.lead}
        note={copy.legal.hero.note}
        breadcrumb={t.nav.legal}
        imageSrc="/images/notre-histoire.webp"
        artAlt={copy.legal.hero.title}
      />

      <section className="section section-ivory relative">
        <div className="ui-container-wide relative grid gap-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
              {t.common.contents}
            </span>
            <nav className="mt-3 space-y-1.5" aria-label={t.nav.legal}>
              {legalSections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex items-baseline gap-2 text-[0.8rem] font-semibold text-muted transition-colors hover:text-forest-deep"
                >
                  <span className="text-[0.6rem] font-bold text-forest/50">{String(index + 1).padStart(2, '0')}</span>
                  {localized(section.title)}
                </a>
              ))}
            </nav>
            <div className="mt-6 rounded-2xl border border-forest/12 bg-cream/70 p-4">
              <p className="flex items-start gap-2 text-[0.72rem] leading-relaxed text-muted">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                <span>{copy.contact.channels.privacyText}</span>
              </p>
            </div>
            <Link to="/confidentialite" className="link-arrow mt-5 text-[0.78rem]">
              {copy.legal.privacyLink}
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </aside>

          <div className="space-y-8">
            {legalSections.map((section, index) => (
              <div key={section.id} id={section.id} className="scroll-mt-28">
                <Reveal>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-semibold text-forest/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="display-3 text-ink">{localized(section.title)}</h2>
                  </div>
                  <p className="prose-editorial mt-3">{localized(section.body)}</p>
                </Reveal>
              </div>
            ))}

            <Reveal className="rounded-2xl border border-ink/10 bg-white p-6">
              <h2 className="display-4 text-ink">{copy.privacy.contactTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.privacy.contactText}</p>
              <a href={contactDetails.emailHref} className="btn btn-primary btn-sm mt-4">
                {copy.privacy.contactAction}
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
