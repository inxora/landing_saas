import React from 'react';
import { inxoraWhatsAppUrl } from '../constants/whatsapp';
import { useI18nCopy } from '../context/I18nContext';

const CtaFinalSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const c = copy.cta;
  const w = copy.whatsapp;

  return (
    <section
      className="relative w-full overflow-hidden border-t border-[#e4e8f0] bg-white py-20 sm:py-28"
      id="cta"
    >
      <div className="cta-mesh-bg" aria-hidden />

      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-5 text-center">
        <div className="flex justify-center">
          <span className="eyebrow flow-eyebrow">
            <span className="dot" />
            {c.badge}
          </span>
        </div>

        <h2 className="section-heading mt-4 sm:mt-5 text-[#171D4C] text-balance max-w-3xl mx-auto">
          {c.h2Line1}
          <br />
          {c.h2Line2Lead}
          <span className="text-[#771A53]">{c.h2Line2Brand}</span>
          {c.h2Line2Suffix}
        </h2>

        <p className="section-lede mt-4 text-gray-500 text-balance max-w-2xl mx-auto">
          {c.p}
        </p>

        <div className="mt-7 sm:mt-8 flex justify-center">
          <a
            href={inxoraWhatsAppUrl(w.demo)}
            className="btn btn-lg flow-cta flow-cta--primary justify-center shadow-lg shadow-black/8 w-full max-w-sm sm:w-auto sm:min-w-[220px] group"
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.cta1}
            <span className="material-symbols-rounded text-[20px] ml-0.5 transition-transform group-hover:translate-x-0.5">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaFinalSection;
