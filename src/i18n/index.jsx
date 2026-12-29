import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { pages } from './pages'
import { ui } from './ui'

const AppSettingsContext = createContext(null)

const LANG_KEY = 'sos-smb-language'
const MOTION_KEY = 'sos-smb-reduce-motion'

function safeGet(key) {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Le stockage local peut être désactivé ; le site reste fonctionnel.
  }
}

function detectLanguage() {
  const stored = safeGet(LANG_KEY)
  if (stored === 'fr' || stored === 'en') return stored
  // Le français est la langue de référence du site public.
  // L'anglais reste accessible via le sélecteur FR / EN.
  return 'fr'
}

function detectMotionPreference() {
  const stored = safeGet(MOTION_KEY)
  if (stored === 'true') return false
  if (stored === 'false') return true
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  return true
}

export function AppSettingsProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage)
  const [motionEnabled, setMotionEnabledState] = useState(detectMotionPreference)

  useEffect(() => {
    document.documentElement.lang = lang
    const ogLocale = document.head.querySelector('meta[property="og:locale"]')
    if (ogLocale) ogLocale.setAttribute('content', lang === 'fr' ? 'fr_FR' : 'en_GB')
  }, [lang])

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(!motionEnabled)
  }, [motionEnabled])

  const setLang = useCallback((next) => {
    if (next !== 'fr' && next !== 'en') return
    safeSet(LANG_KEY, next)
    setLangState(next)
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((current) => {
      const next = current === 'fr' ? 'en' : 'fr'
      safeSet(LANG_KEY, next)
      return next
    })
  }, [])

  const setMotionEnabled = useCallback((next) => {
    safeSet(MOTION_KEY, String(!next))
    setMotionEnabledState(next)
  }, [])

  const toggleMotion = useCallback(() => {
    setMotionEnabledState((current) => {
      safeSet(MOTION_KEY, String(current))
      return !current
    })
  }, [])

  const localized = useCallback(
    (value) => {
      if (value == null) return ''
      if (typeof value === 'string') return value
      return value[lang] ?? value.fr ?? value.en ?? ''
    },
    [lang],
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: ui[lang],
      copy: pages[lang],
      otherCopy: pages[lang === 'fr' ? 'en' : 'fr'],
      motionEnabled,
      setMotionEnabled,
      toggleMotion,
      localized,
      formatDate: (iso, options) => formatDate(iso, lang, options),
    }),
    [lang, setLang, toggleLang, motionEnabled, setMotionEnabled, toggleMotion, localized],
  )

  return <AppSettingsContext.Provider value={value}>{children}</AppSettingsContext.Provider>
}

export function useAppSettings() {
  const context = useContext(AppSettingsContext)
  if (!context) {
    throw new Error('useAppSettings doit être utilisé dans AppSettingsProvider')
  }
  return context
}

export function formatDate(iso, lang = 'fr', options = { year: 'numeric', month: 'long', day: 'numeric' }) {
  try {
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', options).format(new Date(iso))
  } catch {
    return iso
  }
}

export { pages, ui }
