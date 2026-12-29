import { Mail, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppSettings } from '../../i18n'
import { contactDetails } from '../../data/siteContent'
import { Reveal } from '../motion'

// Bandeau d'aide présent sur les pages publiques : deux lignes réelles,
// WhatsApp, e-mail et rappel du cadre (pas un service d'urgence).
export default function HelpBanner({ compact = false }) {
  const { t, copy, localized } = useAppSettings()

  return (
    <section className={`${compact ? 'section-sm' : 'section'} section-ivory relative overflow-hidden`}>
      <div className="ui-container-wide relative">
        <Reveal className="overflow-hidden rounded-3xl border border-forest/12 bg-mint">
          <div className="grid gap-0 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-6 sm:p-9 lg:p-10">
              <span className="eyebrow">{copy.home.helpBand.eyebrow}</span>
              <h2 className="display-3 mt-3 text-ink">{copy.home.helpBand.title}</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                {copy.home.helpBand.text}
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link to="/contact" className="btn btn-primary">
                  <PhoneCall size={16} aria-hidden="true" />
                  {t.header.help}
                </Link>
                <a
                  href={contactDetails.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn btn-secondary"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  {copy.home.helpBand.whatsapp}
                </a>
                <a href={contactDetails.emailHref} className="btn btn-ghost">
                  <Mail size={16} aria-hidden="true" />
                  {copy.home.helpBand.email}
                </a>
              </div>
              <p className="mt-5 flex items-start gap-2 text-[0.72rem] leading-relaxed text-muted">
                <ShieldCheck size={14} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                <span>{copy.home.helpBand.note}</span>
              </p>
            </div>

            <div className="border-t border-forest/12 bg-forest-deep p-6 text-cream sm:p-9 lg:border-l lg:border-t-0 lg:p-10">
              <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-mint/80">
                {t.header.banner}
              </span>
              <ul className="mt-4 space-y-3">
                {contactDetails.lines.map((line) => (
                  <li key={line.id}>
                    <a
                      href={line.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-white/12 px-4 py-3 transition-colors hover:bg-white/8"
                    >
                      <span>
                        <span className="block text-[0.62rem] font-bold uppercase tracking-[0.14em] text-mint/70">
                          {line.label}
                        </span>
                        <span className="mt-0.5 block font-display text-lg font-semibold">{line.number}</span>
                      </span>
                      <PhoneCall size={16} className="shrink-0 text-mint" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.7rem] leading-relaxed text-cream/60">
                {localized(contactDetails.location)} · {t.header.brandTagline}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
