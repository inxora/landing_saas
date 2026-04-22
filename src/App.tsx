import type { MouseEvent } from 'react';
import { useI18nCopy } from './context/I18nContext';
import Nav from './components/Nav';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import FeaturesSection from './components/FeaturesSection';
import HowItWorksSection from './components/HowItWorksSection';
import MetricsSection from './components/MetricsSection';
import PricingSection from './components/PricingSection';
import CtaFinalSection from './components/CtaFinalSection';
import Footer from './components/Footer';
import TweaksPanel from './components/TweaksPanel';

function focusMainContent(e: MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const el = document.getElementById('contenido-principal');
  if (!el) return;
  el.scrollIntoView({ block: 'start' });
  el.focus({ preventScroll: true });
}

function App() {
  const { copy } = useI18nCopy();
  return (
    <>
      <a href="#contenido-principal" className="skip-link" onClick={focusMainContent}>
        {copy.app.skip}
      </a>
      <Nav />
      <main id="contenido-principal" tabIndex={-1}>
        <div className="flow-hero-surface">
          <Hero />
        </div>
        <ProblemSection />
        <FeaturesSection />
        <HowItWorksSection />
        <MetricsSection />
        <PricingSection />
        <CtaFinalSection />
        <Footer />
      </main>
      <TweaksPanel />
    </>
  );
}

export default App;
