import React from 'react';
import { useI18nCopy } from '../context/I18nContext';

const HowItWorksSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const s = copy.steps;

  return (
    <section className="how-steps-section relative py-16 sm:py-24 border-b border-gray-200/60 overflow-hidden" id="como">
      <div className="how-steps-bg" aria-hidden />
      <div className="container px-4 sm:px-5 mx-auto max-w-6xl relative z-[1]">
        <div className="how-steps-card rounded-3xl bg-white shadow-[0_24px_64px_-16px_rgba(23,29,76,0.12),0_4px_16px_-6px_rgba(23,29,76,0.08)] border border-white/60 px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 lg:items-start">
            {/* Columna izquierda: intro + CTAs */}
            <div className="text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <span className="inline-block text-[10px] sm:text-xs font-medium text-[#4a1d3d] tracking-wide border border-[#f0b8d4] bg-rose-50/90 rounded-full px-3.5 py-1.5 shadow-sm">
                {s.tag}
              </span>
              <h2 className="mt-4 sm:mt-5 font-display text-2xl sm:text-3xl md:text-[1.9rem] font-medium tracking-tight text-gray-900 leading-[1.15]">
                {s.title}
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-gray-500 leading-relaxed">
                {s.sub}
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <a
                  href="#plataforma"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium bg-[#1A1A1A] text-white border border-[#1A1A1A] hover:bg-gray-800 transition-colors"
                >
                  {s.ctaPrimary}
                </a>
                <a
                  href="#plataforma"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium bg-white text-gray-800 border border-gray-200 hover:border-gray-300 transition-colors"
                >
                  {s.ctaSecondary}
                </a>
              </div>
            </div>

            {/* Columna derecha: pasos en lista vertical */}
            <div className="space-y-0 max-w-xl mx-auto lg:max-w-none lg:mx-0 w-full">
              {s.list.map((step, i) => (
                <div
                  key={step.label}
                  className={`${i > 0 ? 'mt-8 pt-8 border-t border-gray-100' : ''}`}
                >
                  <span
                    className="inline-block text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#771A53] bg-rose-100/90 border border-rose-200/80 rounded-md px-2.5 py-1"
                  >
                    {step.label}
                  </span>
                  <h3 className="mt-3 text-lg sm:text-xl font-medium text-gray-900 leading-snug text-left">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-gray-500 leading-relaxed text-left">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
