import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import MetricsSection from '../components/MetricsSection';
import PricingSection from '../components/PricingSection';
import CtaFinalSection from '../components/CtaFinalSection';
import Footer from '../components/Footer';

export default function LandingPage() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (pathname !== '/' || !hash) return;
    const id = hash.replace(/^#/, '');
    if (!id) return;
    const el = document.getElementById(id);
    if (!el) return;
    const t = window.setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return (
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
  );
}
