import { createRoot } from 'react-dom/client';
import { Component, lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Accueil } from './pages/accueil/Accueil';
import { EnteteSite } from './site/EnteteSite';
import { PiedSite } from './site/PiedSite';
import { DocumentSite } from './site/DocumentSite';
import './styles/apparence-site.css';
import './styles/tailwind.css';
import './styles/logo-sos.css';
import './styles/cadrage-hero.css';
import './styles/cadres-images.css';
import './styles/interactions.css';
import './styles/mouvements.css';
import './styles/palette.css';
import { activerAnimations } from './site/animations';

activerAnimations();

const InterfacesPubliques = lazy(() =>
  import('./pages/InterfacesPubliques').then((module) => ({ default: module.InterfacesPubliques })),
);

class GardeErreur extends Component<{ children: ReactNode }, { erreur: boolean }> {
  state = { erreur: false };
  static getDerivedStateFromError() {
    return { erreur: true };
  }
  render() {
    return this.state.erreur ? (
      <div role="alert" className="tw:p-6">
        Affichage impossible. <a href="/">Recharger l’accueil</a>
      </div>
    ) : (
      this.props.children
    );
  }
}
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <GardeErreur>
      <EnteteSite />
      <Suspense
        fallback={
          <main role="status" className="tw:p-6">
            Chargement…
          </main>
        }
      >
        <Routes>
          <Route
            path="/"
            element={
              <DocumentSite>
                <Accueil />
              </DocumentSite>
            }
          />
          <Route path="*" element={<InterfacesPubliques />} />
        </Routes>
      </Suspense>
      <PiedSite />
    </GardeErreur>
  </BrowserRouter>,
);
