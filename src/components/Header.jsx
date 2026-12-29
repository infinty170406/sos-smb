import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  Mail,
  Menu,
  MessageCircle,
  PhoneCall,
  X,
  Accessibility,
} from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAppSettings } from '../i18n'
import { contactDetails, navItems, socialLinks } from '../data/siteContent'
import { LogoMark } from './art/Illustrations'

const fullMenuSecondary = [
  { key: 'volunteer', to: '/benevolat' },
  { key: 'legal', to: '/mentions-legales' },
  { key: 'privacy', to: '/confidentialite' },
]

export default function MorphingHeader() {
  const { lang, setLang, t, motionEnabled, toggleMotion } = useAppSettings()
  const [compact, setCompact] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const headerRef = useRef(null)
  const menuOverlayRef = useRef(null)
  const menuPanelRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    const header = headerRef.current
    const measure = () => {
      document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen || !motionEnabled) return undefined
    const overlay = menuOverlayRef.current
    const panel = menuPanelRef.current
    const overlayAnimation = overlay?.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'cubic-bezier(0.3, 0, 0.8, 0.15)', fill: 'forwards' })
    const panelAnimation = panel?.animate?.([{ transform: 'translateX(100%)' }, { transform: 'translateX(0%)' }], { duration: 300, easing: 'cubic-bezier(0.05, 0.7, 0.1, 1)', fill: 'forwards' })
    return () => {
      overlayAnimation?.cancel()
      panelAnimation?.cancel()
    }
  }, [menuOpen, motionEnabled])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
      if (event.key === 'Tab' && menuPanelRef.current) {
        const focusable = menuPanelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const atPanel = document.activeElement === menuPanelRef.current
        if (event.shiftKey && (document.activeElement === first || atPanel)) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => {
      // On donne le focus au panneau lui-même pour annoncer la boîte de dialogue
      // sans faire défiler le contenu vers le premier lien.
      menuPanelRef.current?.focus({ preventScroll: true })
    }, 80)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      window.clearTimeout(timer)
    }
  }, [menuOpen])

  const visibleNav = navItems.filter(item => ['about', 'programs', 'news', 'learn', 'shop'].includes(item.key))

  const topUtilityBar = (
    <div className="site-topbar">
      <div className="site-topbar__inner">
        <div className="site-topbar__group">
          <a href={contactDetails.lines[0].href} className="site-topbar__link">
            <PhoneCall size={13} aria-hidden="true" />
            <span>{contactDetails.lines[0].number}</span>
          </a>
          <span className="site-topbar__sep" aria-hidden="true">·</span>
          <a href={contactDetails.lines[1].href} className="site-topbar__link">
            <PhoneCall size={13} aria-hidden="true" />
            <span>{contactDetails.lines[1].number}</span>
          </a>
          <span className="site-topbar__sep hidden sm:inline" aria-hidden="true">·</span>
          <a href={contactDetails.emailHref} className="site-topbar__link hidden sm:inline-flex">
            <Mail size={13} aria-hidden="true" />
            <span>{contactDetails.email}</span>
          </a>
        </div>
        <div className="site-topbar__group">
          <a
            href={contactDetails.whatsapp}
            target="_blank"
            rel="noreferrer noopener"
            className="site-topbar__link"
          >
            <MessageCircle size={13} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              className="site-topbar__link"
              title={social.handle}
            >
              <span>{social.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <>
      <header ref={headerRef} className={`site-header ${compact ? 'is-compact' : ''}`}>
        {topUtilityBar}
        <div className="site-header__rail">
          <div className="site-header__bar">
            <div className="site-header__inner">
              <Link
                to="/"
                className="header-brand" title="SOS Santé Mentale et Bien-Être pour Tous"
                aria-label={t.header.homeAria}
                onClick={() => setMenuOpen(false)}
              >
                <span className="header-brand__mark">
                  <LogoMark className="h-full w-auto object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="header-brand__name">
                    SOS SMB
                  </span>
                  <span className="header-brand__tagline">{t.header.brandTagline}</span>
                </span>
              </Link>

              {/* Navigation complète au repos, accès rapides dans la capsule */}
              <nav className="header-nav" aria-label={t.a11y.mainNav}>
                {visibleNav.map(item => (
                  <NavLink key={item.key} to={item.to} end={item.to === '/'} className={({isActive}) => 'header-nav__link' + (isActive ? ' is-active' : '')}>{t.nav[item.key]}</NavLink>
                ))}
              </nav>

              <div className="header-actions shrink-0">
                <div
                  className="hidden items-center rounded-full border border-line bg-cream/80 p-0.5 text-[0.65rem] font-extrabold sm:flex"
                  role="group"
                  aria-label={t.header.language}
                >
                  {['fr', 'en'].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={lang === code}
                      className={`rounded-full px-2 py-1 uppercase transition-colors ${
                        lang === code ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>

                <Link to="/contact" className={`btn btn-sm border border-line bg-white text-ink ${compact ? 'px-3.5' : ''}`} aria-label={t.header.help}>
                  <HeartHandshake size={15} aria-hidden="true" />
                  <span className="header-help__label">{t.header.help}</span>
                </Link>

                <button
                  ref={menuButtonRef}
                  type="button"
                  onClick={() => setMenuOpen((value) => !value)}
                  aria-expanded={menuOpen}
                  aria-controls="full-navigation"
                  aria-label={menuOpen ? t.header.close : t.header.openMenu}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-white px-3 text-ink transition-colors hover:bg-cream"
                >
                  <Menu size={17} aria-hidden="true" />
                  <span className="header-menu__label text-[0.72rem] font-extrabold uppercase tracking-[0.12em]">
                    {compact ? t.header.menu : t.header.fullMenu}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="fixed inset-0 z-[90]">
          <div
            ref={menuOverlayRef}
            className="absolute inset-0 h-full w-full cursor-default bg-canvas/45 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-label={t.header.close}
            tabIndex={-1}
          />
          <div
            ref={menuPanelRef}
            id="full-navigation"
            role="dialog"
            aria-modal="true"
            aria-label={t.header.fullMenu}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-full max-w-[62rem] flex-col overflow-y-auto bg-surface shadow-2xl"
          >
              {topUtilityBar}
              <div className="flex flex-1 flex-col lg:grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="relative flex shrink-0 flex-col justify-between overflow-hidden bg-surface p-7 text-ink sm:p-10 lg:p-12">
                  <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
                  <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="eyebrow text-ink">{t.header.fullMenu}</span>
                      <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition"
                        aria-label={t.header.close}
                      >
                        <X size={18} aria-hidden="true" />
                      </button>
                    </div>
                    <nav className="mt-8 grid gap-0.5" aria-label={t.a11y.mainNav}>
                      {navItems.map((item, index) => (
                        <NavLink
                          key={item.key}
                          to={item.to}
                          end={item.to === '/'}
                          onClick={() => setMenuOpen(false)}
                          className={({ isActive }) =>
                            `group flex items-baseline justify-between gap-4 border-b border-ink/10 py-3 transition-colors ${
                              isActive ? 'text-ink' : 'text-muted hover:text-ink'
                            }`
                          }
                        >
                          <span className="flex items-baseline gap-3">
                            <span className="w-6 shrink-0 text-[0.62rem] font-bold tracking-[0.12em] text-ink/55">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="font-display text-[1.65rem] leading-tight sm:text-[2rem]">
                              {t.nav[item.key]}
                            </span>
                          </span>
                          <ArrowUpRight
                            size={17}
                            aria-hidden="true"
                            className="shrink-0 -translate-x-1 opacity-40 transition-all group-hover:translate-x-0 group-hover:opacity-100"
                          />
                        </NavLink>
                      ))}
                    </nav>
                    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {fullMenuSecondary.map((item) => (
                        <Link
                          key={item.key}
                          to={item.to}
                          onClick={() => setMenuOpen(false)}
                          className="text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink underline decoration-ink/20 underline-offset-4 hover:text-ink/70"
                        >
                          {t.nav[item.key]}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="mt-10 hidden items-end justify-between gap-6 lg:flex">
                    <p className="max-w-[22ch] font-display text-lg italic leading-snug text-ink/85">
                      {t.footer.motto}
                    </p>
                    <ArrowRight size={28} className="text-ink/40" aria-hidden="true" />
                  </div>
                </div>

                <div className="flex shrink-0 flex-col justify-between gap-8 p-7 sm:p-10 lg:p-12">
                  <div>
                    <Link
                      to="/contact"
                      onClick={() => setMenuOpen(false)}
                      className="btn w-full border border-ink/20 bg-ink/5 text-ink"
                    >
                      <HeartHandshake size={17} aria-hidden="true" />
                      {t.header.help}
                    </Link>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-3">
                      <span className="text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-muted">
                        {t.header.language}
                      </span>
                      <div className="flex rounded-full bg-cream p-0.5">
                        {['fr', 'en'].map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => setLang(code)}
                            aria-pressed={lang === code}
                            className={`rounded-full px-3 py-1 text-[0.7rem] font-extrabold uppercase ${
                              lang === code ? 'bg-ink text-white' : 'text-muted'
                            }`}
                          >
                            {code}
                          </button>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={toggleMotion}
                      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-white p-3 text-left"
                    >
                      <span className="flex items-center gap-2 text-[0.72rem] font-bold text-ink">
                        <Accessibility size={15} className="text-ink" aria-hidden="true" />
                        {motionEnabled ? t.header.reduceMotion : t.header.enableMotion}
                      </span>
                      <span
                        className={`relative h-5 w-9 rounded-full transition-colors ${
                          motionEnabled ? 'bg-forest' : 'bg-ink/20'
                        }`}
                        aria-hidden="true"
                      >
                        <span
                          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
                            motionEnabled ? 'left-[1.1rem]' : 'left-0.5'
                          }`}
                        />
                      </span>
                    </button>
                    <p className="text-[0.68rem] leading-relaxed text-muted">{t.footer.crisis}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
    </>
  )
}
