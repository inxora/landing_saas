import React from 'react';
import { useI18nCopy } from '../context/I18nContext';

const CtaFinalSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const c = copy.cta;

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

        <h2 className="mt-4 sm:mt-5 font-display text-2xl sm:text-3xl md:text-[2.05rem] font-medium tracking-tight text-[#171D4C] leading-[1.15] text-balance max-w-3xl mx-auto">
          {c.h2Line1}
          <br />
          <em className="not-italic text-[#D90E8C] font-medium">{c.h2Em}</em>
        </h2>

        <p className="mt-4 text-[15px] sm:text-base text-gray-500 leading-relaxed text-balance max-w-2xl mx-auto">
          {c.p}
        </p>

        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center sm:justify-center max-w-md sm:max-w-none mx-auto">
          <a
            href={`mailto:contacto@inxora.com?subject=${c.mailtoSubjectDemo}`}
            className="btn btn-lg flow-cta flow-cta--primary justify-center shadow-lg shadow-black/8 w-full sm:w-auto sm:min-w-[200px] group"
          >
            {c.cta1}
            <span className="material-symbols-rounded text-[20px] ml-0.5 transition-transform group-hover:translate-x-0.5">
              arrow_forward
            </span>
          </a>
          <a
            href={`mailto:contacto@inxora.com?subject=${c.mailtoSubjectOnePager}`}
            className="btn btn-lg flow-cta flow-cta--secondary justify-center w-full sm:w-auto sm:min-w-[200px]"
          >
            {c.cta2}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaFinalSection;
