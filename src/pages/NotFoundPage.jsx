import { ArrowLeft, HeartHandshake, Users, BookOpen, Compass, PhoneCall } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import { contactDetails } from '../data/siteContent'

export default function NotFoundPage() {
  const { t, copy } = useAppSettings()
  usePageMeta({ title: copy.notFound.eyebrow, description: copy.notFound.text, siteName: t.meta.siteName })

  return (
    <section className="section-forest-wash section relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="ui-container-narrow relative text-center">

          <span className="block font-display text-[clamp(5rem,18vw,11rem)] font-bold leading-none text-forest/18" aria-hidden="true">
            404
          </span>
          <span className="eyebrow mt-2 justify-center">{copy.notFound.eyebrow}</span>
          <h1 className="display-2 mt-3 text-ink">{copy.notFound.title}</h1>
          <p className="lead mx-auto mt-4 text-center">{copy.notFound.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              {copy.notFound.action}
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <HeartHandshake size={16} aria-hidden="true" />
              {t.header.help}
            </Link>
          </div>
          <nav className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm font-semibold text-forest-deep" aria-label={t.footer.navTitle}>
            <Link className="inline-flex items-center gap-1.5 hover:underline" to="/programmes"><Compass size={15} />{t.nav.programs}</Link>
            <Link className="inline-flex items-center gap-1.5 hover:underline" to="/s-informer"><BookOpen size={15} />{t.nav.learn}</Link>
            <Link className="inline-flex items-center gap-1.5 hover:underline" to="/qui-sommes-nous"><Users size={15} />{t.nav.about}</Link>
            <a className="inline-flex items-center gap-1.5 hover:underline" href={contactDetails.lines[0].href}><PhoneCall size={15} />{contactDetails.lines[0].number}</a>
          </nav>

      </div>
    </section>
  )
}
