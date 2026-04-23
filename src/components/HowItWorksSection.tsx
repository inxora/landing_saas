import React from 'react';
import { inxoraWhatsAppUrl } from '../constants/whatsapp';
import { useI18nCopy } from '../context/I18nContext';

const HowItWorksSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const s = copy.steps;
  const w = copy.whatsapp;

  return (
    <section className="how-steps-section relative py-16 sm:py-24 border-b border-gray-200/60 overflow-hidden" id="como">
      <div className="how-steps-bg" aria-hidden />
      <div className="container px-4 sm:px-5 mx-auto max-w-6xl relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 lg:items-start">
          <div className="text-center lg:text-left max-w-lg mx-auto lg:mx-0">
            <span className="inline-block text-[10px] sm:text-xs font-medium text-[#171D4C] tracking-wide border border-[#171D4C]/15 bg-white/80 rounded-full px-3.5 py-1.5 shadow-sm">
              {s.tag}
            </span>
            <h2 className="mt-4 sm:mt-5 font-display text-2xl sm:text-3xl md:text-[1.9rem] font-medium tracking-tight text-[#171D4C] leading-[1.15]">
              {s.title}
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-gray-600 leading-relaxed">
              {s.sub}
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <a
                href={inxoraWhatsAppUrl(w.modules)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium bg-[#171D4C] text-white border border-[#171D4C] hover:bg-[#771A53] hover:border-[#771A53] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.ctaPrimary}
              </a>
              <a
                href={inxoraWhatsAppUrl(w.platformDetail)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-medium bg-white/90 text-[#171D4C] border border-[#171D4C]/18 hover:border-[#171D4C]/30 transition-colors shadow-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="space-y-0 max-w-xl mx-auto lg:max-w-none lg:mx-0 w-full">
            {s.list.map((step, i) => (
              <div key={step.label} className={i > 0 ? 'mt-8 pt-8 border-t border-[#171D4C]/10' : ''}>
                <span className="inline-block text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#771A53] bg-[#771A53]/[0.08] border border-[#771A53]/18 rounded-md px-2.5 py-1">
                  {step.label}
                </span>
                <h3 className="mt-3 text-lg sm:text-xl font-medium text-[#171D4C] leading-snug text-left">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-gray-600 leading-relaxed text-left">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
