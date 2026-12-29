import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import ContactForm from '../components/ui/ContactForm'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { contactDetails } from '../data/siteContent'

export default function ContactPage() {
  const { t, copy, localized } = useAppSettings()
  usePageMeta({ title: copy.contact.meta.title, description: copy.contact.meta.description, siteName: t.meta.siteName })

  const subjects = Object.values(t.contactSubjects)

  return (
    <>
      <PageHero
        eyebrow={copy.contact.hero.eyebrow}
        title={copy.contact.hero.title}
        lead={copy.contact.hero.lead}
        note={copy.contact.hero.note}
        breadcrumb={t.nav.contact}
        imageSrc="/images/accueil.webp"
        artAlt={copy.contact.hero.title}
      />

      <section className="section section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <div>
            <SectionHeading eyebrow={copy.contact.channels.eyebrow} title={copy.contact.channels.title} />

            <div className="mt-7 space-y-3">
              {contactDetails.lines.map((line) => (
                <Reveal key={line.id}>
                  <a
                    href={line.href}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition-colors hover:border-forest/30"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-forest-deep">
                        <PhoneCall size={17} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                          {copy.contact.channels.phoneLabel} · {line.label}
                        </span>
                        <span className="mt-0.5 block font-display text-lg font-semibold text-ink">{line.number}</span>
                      </span>
                    </span>
                    <ArrowUpRight size={16} className="text-forest" aria-hidden="true" />
                  </a>
                </Reveal>
              ))}

              <Reveal delay={0.05}>
                <a
                  href={contactDetails.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-serenity/20 bg-sky/40 p-4 transition-colors hover:border-serenity/40"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky text-serenity-deep">
                      <MessageCircle size={17} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                        {copy.contact.channels.whatsappLabel}
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-ink">
                        {copy.contact.channels.whatsappText}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="text-serenity-deep" aria-hidden="true" />
                </a>
              </Reveal>

              <Reveal delay={0.1}>
                <a
                  href={contactDetails.emailHref}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-4 transition-colors hover:border-serenity/30"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky text-serenity-deep">
                      <Mail size={17} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                        {copy.contact.channels.emailLabel}
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-semibold text-ink">{contactDetails.email}</span>
                    </span>
                  </span>
                  <ArrowUpRight size={16} className="shrink-0 text-serenity-deep" aria-hidden="true" />
                </a>
              </Reveal>

              <Reveal delay={0.15}>
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-4">
                  <span className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lilac text-dignity">
                      <MapPin size={17} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                        {copy.contact.channels.locationLabel}
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-ink">
                        {localized(contactDetails.location)}
                      </span>
                    </span>
                  </span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="mt-5">
              <Link to="/confidentialite" className="link-arrow text-[0.78rem]">
                {t.nav.privacy}
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ContactForm
              variant="contact"
              title={copy.contact.form.title}
              text={copy.contact.form.text}
              submitWhatsapp={copy.contact.form.submitWhatsapp}
              submitEmail={copy.contact.form.submitEmail}
              subjectOptions={subjects}
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}
