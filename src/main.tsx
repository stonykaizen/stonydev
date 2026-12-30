import type { ComponentType } from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Home from './pages/Home';
import ModulePage from './pages/ModulePage';
import NicheLanding from './pages/NicheLanding';
import NicheServicePage from './pages/NicheServicePage';
import PosadasWebPage from './pages/PosadasWebPage';
import ErrorBoundary from './components/ErrorBoundary';
import { getModule, isModuleSlug } from './modules';
import { pageName, parseNichePage } from './niches';
import { initPixel } from './lib/pixel';
import './index.css';

// Registro único del plugin para toda la app.
gsap.registerPlugin(ScrollTrigger, SplitText);

// Cada HTML (la home y una por servicio) indica su página con data-page en #root.
const rootEl = document.getElementById('root')!;
const page = rootEl.dataset.page;
const niche = isModuleSlug(page) ? null : parseNichePage(page);

// Página de web propia de cada rubro (las de redes y anuncios son comunes).
const WEB_PAGES: Record<string, ComponentType> = {
  posadas: PosadasWebPage,
};

function NicheRoute({ n }: { n: NonNullable<typeof niche> }) {
  if (n.view === 'landing') return <NicheLanding niche={n.niche} />;
  if (n.view === 'web') {
    const Web = WEB_PAGES[n.niche.slug];
    return Web ? <Web /> : <NicheLanding niche={n.niche} />;
  }
  return <NicheServicePage niche={n.niche} service={n.view} />;
}

if (isModuleSlug(page)) {
  initPixel({ name: getModule(page).name, category: 'Servicio' });
} else if (niche) {
  // Cada página del rubro se mide por separado: "Posadas", "Posadas · Web", etc.
  initPixel({ name: pageName(niche.niche, niche.view), category: 'Rubro' });
} else {
  initPixel({ name: 'Inicio' });
}

createRoot(rootEl).render(
  <StrictMode>
    <ErrorBoundary>
      {isModuleSlug(page) ? (
        <ModulePage slug={page} />
      ) : niche ? (
        <NicheRoute n={niche} />
      ) : (
        <Home />
      )}
    </ErrorBoundary>
  </StrictMode>
);
