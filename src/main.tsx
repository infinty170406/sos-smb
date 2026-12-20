import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import '@fontsource-variable/manrope/index.css';
import '@fontsource-variable/nunito-sans/index.css';
import './styles/base.css';
import { Application } from './Application';

createRoot(document.getElementById('racine')!).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <Application />
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
