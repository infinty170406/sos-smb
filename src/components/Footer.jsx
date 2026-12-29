import { useEffect, useState } from 'react'
import { ArrowUp, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppSettings } from '../i18n'
import { contactDetails, navItems, socialLinks } from '../data/siteContent'

const exploreKeys = ['home', 'about', 'programs', 'news', 'learn']
const actionKeys = ['shop', 'contact', 'donate', 'volunteer']
const routeFallbacks = { volunteer: '/benevolat', legal: '/mentions-legales', privacy: '/confidentialite' }
const routeFor = (key) => navItems.find((entry) => entry.key === key)?.to || routeFallbacks[key] || '/'

const CURRENT_YEAR = new Date().getFullYear()
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Footer() {
  const { t, lang, setLang, localized, motionEnabled } = useAppSettings()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 768px)').matches)
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const change = () => setWide(media.matches)
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'instant' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus('error')
      return
    }
    const mailtoUrl = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
      t.footer.newsletterSubject,
    )}&body=${encodeURIComponent(`${t.footer.newsletterBody}${trimmed}`)}`
    setEmail('')
    setStatus('ready')
    window.location.href = mailtoUrl
  }

  return (
    <footer className="site-footer relative overflow-hidden">
      <div className="ui-container-wide footer-inner">
        <div className="footer-brand">
          <Link to="/" aria-label={t.header.homeAria}>SOS SMB</Link>
          <span>{localized(contactDetails.location)}</span>
        </div>
        <div className="footer-columns">
          {[[t.footer.navTitle, exploreKeys], [t.footer.actionsTitle, actionKeys]].map(([label, keys]) => (
            <details key={keys[0]} open={wide} className="footer-group">
              <summary>{label}<ChevronDown size={16} /></summary>
              <nav aria-label={label}>{keys.map(key => <Link key={key} to={routeFor(key)}>{t.nav[key]}</Link>)}</nav>
            </details>
          ))}
          <details open={wide} className="footer-group">
            <summary>{t.footer.contactTitle}<ChevronDown size={16} /></summary>
            <div>
              {contactDetails.lines.map(line => <a key={line.id} href={line.href}>{line.number}</a>)}
              <a href={contactDetails.emailHref}>{contactDetails.email}</a>
              <a href={contactDetails.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
              {socialLinks.map(social => <a key={social.id} href={social.href} target="_blank" rel="noreferrer">{social.label}</a>)}
            </div>
          </details>
          <div className="footer-news">
            <h2 className="site-footer__heading">{t.footer.newsletterTitle}</h2>
            <form onSubmit={handleSubmit} className="mt-2 max-w-md" noValidate>
              <div className="site-footer__input-row">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (status !== 'idle') setStatus('idle')
                  }}
                  placeholder={t.footer.newsletterPlaceholder}
                  aria-label={t.footer.newsletterPlaceholder}
                  className="site-footer__input"
                />
                <button
                  type="submit"
                  aria-label={t.footer.newsletterSubmit}
                  className="site-footer__submit"
                >
                  <svg width="38" height="14" viewBox="0 0 38 14" fill="none" aria-hidden="true">
                    <path
                      d="M1 7H36M30.5 1.5L36.5 7L30.5 12.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              {status === 'error' ? (
                <p className="mt-2.5 text-[0.78rem] font-medium text-[var(--color-action)]" role="alert">
                  {t.footer.newsletterError}
                </p>
              ) : null}
              {status === 'ready' ? (
                <p className="mt-2.5 text-[0.78rem] font-medium text-forest" role="status">
                  {t.footer.newsletterReady}
                </p>
              ) : null}
            </form>
          </div>
        </div>

        <div className="footer-base">
          <p className="max-w-4xl text-[0.76rem] leading-relaxed text-muted">{t.footer.crisis}</p>
          <div className="mt-5 flex flex-col gap-4 text-[0.8rem] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {CURRENT_YEAR} SOS SMB · {t.footer.rights}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {["legal", "privacy"].map(key => <Link key={key} to={routeFor(key)}>{t.nav[key]}</Link>)}
              <div
                className="flex items-center gap-1 rounded-full border border-ink/15 p-0.5"
                role="group"
                aria-label={t.header.language}
              >
                {['fr', 'en'].map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`site-footer__lang-btn ${lang === code ? 'is-active' : ''}`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={goTop}
                className="site-footer__link inline-flex items-center gap-1.5"
              >
                <ArrowUp size={13} aria-hidden="true" />
                <span>{t.common.backToTop}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

    </footer>
  )
}
