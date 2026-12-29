import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  HeartHandshake,
  Mail,
  MessageCircle,
  ShoppingBag,
  Smartphone,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import SectionHeading from '../components/ui/SectionHeading'
import CTASection from '../components/ui/CTASection'
import MobileStepper from '../components/ui/MobileStepper'
import MobileCardPager from '../components/ui/MobileCardPager'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { contactDetails, donationOptions } from '../data/siteContent'

const toneClass = {
  green: 'bg-mint text-forest-deep',
  blue: 'bg-sky text-serenity-deep',
  purple: 'bg-lilac text-dignity',
}

export default function DonationPage() {
  const { t, copy, localized } = useAppSettings()
  usePageMeta({ title: copy.donate.meta.title, description: copy.donate.meta.description, siteName: t.meta.siteName })

  return (
    <MobileStepper
      steps={[
        {
          id: 'soutenir',
          label: localized({ fr: 'Soutenir', en: 'Support' }),
          content: (
            <>
      <PageHero
        eyebrow={copy.donate.hero.eyebrow}
        title={copy.donate.hero.title}
        lead={copy.donate.hero.lead}
        breadcrumb={t.nav.donate}
        imageSrc="/images/faire-un-don.webp"
        artAlt={copy.donate.hero.caption}
      >
        <div className="flex flex-wrap gap-2">
          <Link to="/contact" className="btn btn-primary">
            {copy.donate.cta.action}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a href={contactDetails.whatsapp} target="_blank" rel="noreferrer noopener" className="btn btn-secondary">
            <MessageCircle size={15} aria-hidden="true" />
            {copy.home.helpBand.whatsapp}
          </a>
        </div>
      </PageHero>

      {/* OPTIONS */}
      <section className="section section-ivory relative overflow-hidden">
        <div className="ui-container-wide relative">
          <SectionHeading eyebrow={copy.donate.options.eyebrow} title={copy.donate.options.title} lead={copy.donate.options.lead} />
          <MobileCardPager
            items={donationOptions}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            getKey={(option) => option.id}
            renderItem={(option) => (
              <div className="card h-full p-6">
                <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${toneClass[option.tone]}`}>
                  <HeartHandshake size={17} aria-hidden="true" />
                </span>
                <h3 className="display-4 mt-4 text-ink">{localized(option.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{localized(option.text)}</p>
              </div>
            )}
          />
        </div>
      </section>
            </>
          ),
        },
        {
          id: 'mobile-money',
          label: 'Mobile Money',
          content: (
      /* MOBILE MONEY */
      <section className="section section-forest-wash relative overflow-hidden">
        <div className="ui-container-wide relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal>
            <span className="eyebrow">{copy.donate.payment.eyebrow}</span>
            <h2 className="display-2 mt-3 text-ink">{copy.donate.payment.title}</h2>
            <p className="lead mt-4">{copy.donate.payment.lead}</p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-ink/8 px-5 py-4">
                <span className="inline-flex items-center gap-2 font-bold text-ink">
                  <Smartphone size={17} className="text-forest" aria-hidden="true" />
                  {copy.donate.payment.mtn}
                </span>
                <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-dignity">
                  {copy.donate.payment.pending}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <span className="inline-flex items-center gap-2 font-bold text-ink">
                  <Smartphone size={17} className="text-serenity-deep" aria-hidden="true" />
                  {copy.donate.payment.orange}
                </span>
                <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-dignity">
                  {copy.donate.payment.pending}
                </span>
              </div>
            </div>

            <Link to="/contact" className="btn btn-primary mt-5">
              <Mail size={15} aria-hidden="true" />
              {copy.donate.payment.contactCta}
            </Link>

            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-dignity/20 bg-lilac/50 p-4 text-[0.76rem] leading-relaxed text-dignity">
              <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{copy.donate.payment.warning}</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card p-6 sm:p-8">
              <h3 className="display-3 text-ink">{copy.donate.payment.title}</h3>
              <ol className="mt-6 space-y-5">
                {copy.donate.payment.steps.map((step, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest text-[0.72rem] font-extrabold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <span className="text-[0.6rem] font-extrabold uppercase tracking-[0.14em] text-muted">
                        {copy.donate.payment.stepLabel} {index + 1}
                      </span>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted">{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
          ),
        },
        {
          id: 'boutique',
          label: t.nav.shop,
          content: (
            <>
      {/* BOUTIQUE SOLIDAIRE */}
      <section className="section-sm section-cream relative overflow-hidden">
        <div className="ui-container-wide relative">
          <Reveal className="grid items-center gap-6 rounded-3xl border border-forest/15 bg-white p-6 sm:p-9 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="eyebrow">{localized({ fr: 'Soutenir autrement', en: 'Another way to support' })}</span>
              <h2 className="display-3 mt-2 text-ink">
                {localized({
                  fr: 'La boutique solidaire SOS SMB.',
                  en: 'The SOS SMB solidarity shop.',
                })}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {localized({
                  fr: 'Polo officiel (8 500 FCFA), gilet de terrain (12 000 FCFA), casquette brodée (4 500 FCFA) et livrets Collection 100% AGIR (dès 2 500 FCFA) : chaque commande finance directement nos actions sur le terrain.',
                  en: 'Official polo (8,500 FCFA), field vest (12,000 FCFA), embroidered cap (4,500 FCFA) and 100% AGIR booklets (from 2,500 FCFA): every order directly funds our fieldwork.',
                })}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link to="/boutique" className="btn btn-primary">
                  <ShoppingBag size={16} aria-hidden="true" />
                  {localized({ fr: 'Visiter la boutique', en: 'Visit the shop' })}
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <img
                src="/images/shop/polo-face.webp"
                alt="Polo SOS SMB"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-2xl bg-cream object-contain p-2"
              />
              <img
                src="/images/shop/gilet-face.webp"
                alt="Gilet SOS SMB"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-2xl bg-cream object-contain p-2"
              />
              <img
                src="/images/shop/casquette.webp"
                alt="Casquette SOS SMB"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-2xl bg-cream object-contain p-2"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow={copy.donate.hero.eyebrow}
        title={copy.donate.cta.title}
        text={copy.donate.cta.text}
        primary={copy.donate.cta.action}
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
