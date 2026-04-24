import React from 'react';
import { useI18nCopy } from '../context/I18nContext';

const HowItWorksSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const s = copy.steps;

  return (
    <section className="how-steps-section relative py-16 sm:py-24 border-b border-gray-200/60 overflow-hidden" id="como">
      <div className="how-steps-bg" aria-hidden />
      <div className="container px-4 sm:px-5 mx-auto max-w-6xl relative z-[1]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 lg:items-start">
          <div className="text-center lg:text-left max-w-lg mx-auto lg:mx-0">
            <span className="inline-block text-[10px] sm:text-xs font-medium text-[#171D4C] tracking-wide border border-[#171D4C]/15 bg-white/80 rounded-full px-3.5 py-1.5 shadow-sm">
              {s.tag}
            </span>
            <h2 className="section-heading mt-4 sm:mt-5 text-[#171D4C]">
              <span className="text-[#771A53]">{s.titleAccent}</span>
              {s.titleRest}
            </h2>
            <p className="section-lede mt-4 text-gray-600">
              {s.sub}
            </p>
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
