import React from 'react';
import { useI18nCopy } from '../context/I18nContext';

const PricingSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const p = copy.pricing;

  return (
    <section className="py-20 sm:py-32 bg-[#F9FAFB] border-b border-gray-100" id="precios">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.08em] border border-[#139ED4]/20 bg-white px-3 py-1.5 rounded-full mb-6">
            {p.tag}
          </span>
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-[#171D4C] leading-[1.2] mb-6">
            {p.h2} <em className="text-[#D90E8C] not-italic font-medium">{p.h2em}</em>
          </h2>
          <p className="text-base text-gray-500 leading-relaxed max-w-2xl mx-auto">{p.sub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6 max-w-6xl mx-auto items-center">
          {p.plans.map((plan) => {
            const isGrowth = plan.id === 'growth';
            if (isGrowth) {
              return (
                <div
                  key={plan.id}
                  className="bg-[#171D4C] border border-[#171D4C] rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/20 flex flex-col h-full relative transform md:-translate-y-4"
                >
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#D90E8C]/30 to-transparent rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#D90E8C] text-white font-medium text-xs tracking-wide py-1 px-4 rounded-full shadow-lg">
                    {p.popular}
                  </div>
                  <div className="font-mono text-[10px] text-[#88D4E4] tracking-wide mb-4">{plan.codeLabel}</div>
                  <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
                  <div className="text-3xl font-medium text-white mb-4">
                    {plan.priceLine} <span className="text-xs font-normal text-gray-400">{p.perMonth}</span>
                  </div>
                  <p className="text-sm text-gray-300 mb-8 min-h-[40px]">{plan.sub}</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-gray-200">
                        <span className="material-symbols-rounded text-[#D90E8C] text-lg">check_circle</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="font-mono text-[10px] text-gray-400 mb-6 text-center tracking-wide font-medium">
                    {p.commission} {plan.commission}
                  </div>
                  <a
                    href="#cta"
                    className="block w-full py-4 px-6 text-center rounded-xl bg-[#D90E8C] text-white border border-[#D90E8C] hover:bg-white hover:text-[#171D4C] hover:border-white font-medium transition-all mt-auto shadow-lg shadow-[#D90E8C]/30 relative z-10"
                  >
                    {plan.cta}
                  </a>
                </div>
              );
            }
            return (
              <div
                key={plan.id}
                className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 flex flex-col h-full relative"
              >
                <div className="font-mono text-[10px] text-gray-500 tracking-wide mb-4">{plan.codeLabel}</div>
                <h3 className="text-xl font-medium text-[#171D4C] mb-2">{plan.name}</h3>
                <div className="text-3xl font-medium text-[#171D4C] mb-4">
                  {plan.priceLine} <span className="text-xs font-normal text-gray-500">{p.perMonth}</span>
                </div>
                <p className="text-sm text-gray-500 mb-8 min-h-[40px]">{plan.sub}</p>
                <ul className="space-y-4 mb-8 flex-grow">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-gray-600">
                      <span className="material-symbols-rounded text-gray-400 text-lg">check</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="font-mono text-[10px] text-gray-400 mb-6 text-center tracking-wide font-medium">
                  {p.commission} {plan.commission}
                </div>
                <a
                  href="#cta"
                  className="block w-full py-4 px-6 text-center rounded-xl bg-white text-[#171D4C] border border-[#171D4C]/20 hover:border-[#171D4C] hover:bg-gray-50 font-medium transition-all mt-auto"
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
