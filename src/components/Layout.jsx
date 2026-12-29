import { useEffect } from 'react'
import Header from './Header'
import Footer from './Footer'
import { useAppSettings } from '../i18n'

export default function Layout({ children }) {
  const { t } = useAppSettings()

  useEffect(() => {
    // Sprint 1 : câblage du mode sombre via l'attribut data-theme.
    // (Bascule UI + préférence système → Sprint 2)
    const stored = window.localStorage.getItem('sos-smb-theme')
    const theme =
      stored === 'dark' || stored === 'light'
        ? stored
        : 'light'
    document.documentElement.dataset.theme = theme
  }, [])

  return (
    <>
      <a href="#main-content" className="skip-link btn btn-primary btn-sm">
        {t.a11y.skip}
      </a>
      <Header />
      <main id="main-content" className="w-full overflow-x-clip bg-cream text-ink">
        {children}
      </main>
      <Footer />
    </>
  )
}
