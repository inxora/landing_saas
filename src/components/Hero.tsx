import React from 'react';
import { inxoraWhatsAppUrl } from '../constants/whatsapp';
import { useI18nCopy } from '../context/I18nContext';
import DashboardMockup from './DashboardMockup';

const Hero: React.FC = () => {
  const { copy } = useI18nCopy();

  return (
    <section className="hero flow-hero">
      <div className="flow-hero-glow" aria-hidden />
      <div className="container hero-center px-4 sm:px-5 relative z-[1]">
        <span className="eyebrow flow-eyebrow">
          <span className="dot" />
          {copy.hero.eyebrow}
        </span>
        <h1 className="flow-h1">
          {copy.hero.h1Line1}
          <br />
          <em>{copy.hero.h1Em}</em>
        </h1>
        <p className="hero-sub flow-sub max-w-2xl">{copy.hero.sub}</p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center mt-8 sm:mt-10 w-full max-w-md mx-auto sm:max-w-none sm:w-auto">
          <a
            href="#como"
            className="btn btn-lg flow-cta flow-cta--primary justify-center shadow-lg shadow-black/8"
          >
            {copy.hero.ctaHow}
            <span className="material-symbols-rounded text-[20px] ml-1">arrow_forward</span>
          </a>
          <a
            href={inxoraWhatsAppUrl(copy.whatsapp.demo)}
            className="btn btn-lg flow-cta flow-cta--secondary justify-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.hero.ctaDemo}
          </a>
        </div>
      </div>

      <div className="hero-mockup-block relative z-[1] mt-10 sm:mt-12 md:mt-16">
        <div className="hero-mockup-wrap">
          <DashboardMockup />
          <a
            href="#como"
            className="hero-play"
            aria-label={copy.hero.play}
            title={copy.hero.play}
          >
            <span className="hero-play-ring" aria-hidden />
            <span className="material-symbols-rounded hero-play-icon" aria-hidden>
              play_arrow
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
