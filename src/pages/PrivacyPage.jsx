import { Link } from 'react-router-dom'
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { contactDetails, privacySections } from '../data/siteContent'

export default function PrivacyPage() {
  const { t, copy, localized } = useAppSettings()
  usePageMeta({ title: copy.privacy.meta.title, description: copy.privacy.meta.description, siteName: t.meta.siteName })

  return (
    <>
      <PageHero
        eyebrow={copy.privacy.hero.eyebrow}
        title={copy.privacy.hero.title}
        lead={copy.privacy.hero.lead}
        note={copy.privacy.hero.note}
        breadcrumb={t.nav.privacy}
        imageSrc="/images/sinformer.webp"
        artAlt={copy.privacy.hero.title}
      />

      <section className="section section-ivory relative">
        <div className="ui-container-wide relative grid gap-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-muted">
              {t.common.contents}
            </span>
            <nav className="mt-3 space-y-1.5" aria-label={t.nav.privacy}>
              {privacySections.map((section, index) => (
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
            <div className="mt-6 rounded-2xl border border-serenity/20 bg-sky/40 p-4">
              <p className="flex items-start gap-2 text-[0.72rem] leading-relaxed text-muted">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-serenity-deep" aria-hidden="true" />
                <span>{copy.contact.channels.privacyText}</span>
              </p>
            </div>
            <Link to="/mentions-legales" className="link-arrow mt-5 text-[0.78rem]">
              <ArrowLeft size={13} aria-hidden="true" />
              {t.nav.legal}
            </Link>
          </aside>

          <div className="space-y-8">
            {privacySections.map((section, index) => (
              <Reveal key={section.id} className="scroll-mt-28">
                <div id={section.id}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-sm font-semibold text-forest/45">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="display-3 text-ink">{localized(section.title)}</h2>
                  </div>
                  <p className="prose-editorial mt-3">{localized(section.body)}</p>
                </div>
              </Reveal>
            ))}

            <Reveal className="rounded-2xl border border-forest/15 bg-mint/50 p-6">
              <h2 className="display-4 text-ink">{copy.privacy.contactTitle}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{copy.privacy.contactText}</p>
              <a href={contactDetails.emailHref} className="btn btn-primary btn-sm mt-4">
                <Mail size={14} aria-hidden="true" />
                {copy.privacy.contactAction}
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
