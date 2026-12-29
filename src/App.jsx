import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import SplashScreen from './components/SplashScreen'
import { AppSettingsProvider, useAppSettings } from './i18n'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'))
const NewsPage = lazy(() => import('./pages/NewsPage'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const ResourcesPage = lazy(() => import('./pages/ResourcesPage'))
const ResourceDetailPage = lazy(() => import('./pages/ResourceDetailPage'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const DonationPage = lazy(() => import('./pages/DonationPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const VolunteerPage = lazy(() => import('./pages/VolunteerPage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

function RouteFallback() {
  const { t } = useAppSettings()
  return (
    <div className="ui-container-wide flex min-h-[50vh] items-center justify-center py-24">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-muted">{t.common.loading}</p>
    </div>
  )
}

export default function App() {
  return (
    <AppSettingsProvider>
      <BrowserRouter>
        <ScrollToTop />
        <SplashScreen enabled={false} />
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/qui-sommes-nous" element={<AboutPage />} />
              <Route path="/programmes" element={<ProgramsPage />} />
              <Route path="/actualites" element={<NewsPage />} />
              <Route path="/article/:slug" element={<ArticlePage />} />
              <Route path="/s-informer" element={<ResourcesPage />} />
              <Route path="/s-informer/:slug" element={<ResourceDetailPage />} />
              <Route path="/boutique" element={<ShopPage />} />
              <Route path="/faire-un-don" element={<DonationPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/benevolat" element={<VolunteerPage />} />
              <Route path="/mentions-legales" element={<LegalPage />} />
              <Route path="/confidentialite" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </AppSettingsProvider>
  )
}
