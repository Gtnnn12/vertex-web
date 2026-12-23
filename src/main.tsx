import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { I18nProvider } from '@/i18n';
import { SeasonalProvider } from '@/components/system/SeasonalTheme';
import './styles/globals.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <MotionConfig reducedMotion="user">
          <SeasonalProvider><App /></SeasonalProvider>
        </MotionConfig>
      </I18nProvider>
    </BrowserRouter>
  </StrictMode>,
);
