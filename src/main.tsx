import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Home from './pages/Home';
import ModulePage from './pages/ModulePage';
import ErrorBoundary from './components/ErrorBoundary';
import { getModule, isModuleSlug } from './modules';
import { initPixel } from './lib/pixel';
import './index.css';

// Registro único del plugin para toda la app.
gsap.registerPlugin(ScrollTrigger, SplitText);

// Cada HTML (la home y una por servicio) indica su página con data-page en #root.
const rootEl = document.getElementById('root')!;
const page = rootEl.dataset.page;

if (isModuleSlug(page)) {
  initPixel({ name: getModule(page).name, category: 'Servicio' });
} else {
  initPixel({ name: 'Inicio' });
}

createRoot(rootEl).render(
  <StrictMode>
    <ErrorBoundary>{isModuleSlug(page) ? <ModulePage slug={page} /> : <Home />}</ErrorBoundary>
  </StrictMode>
);
