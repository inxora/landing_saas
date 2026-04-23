import React, { useState } from 'react';
import { useI18nCopy } from '../context/I18nContext';

const FaqSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const f = copy.faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="py-20 sm:py-32 bg-gradient-to-b from-white via-[#faf9fc] to-[#f4f3f8] border-b border-[#e4e8f0]"
      id="faq"
    >
      <div className="container px-4 mx-auto max-w-4xl">
        <div className="text-center mb-16 sm:mb-20">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#171D4C] tracking-[0.08em] border border-[#171D4C]/18 bg-white px-3 py-1.5 rounded-full mb-6">
            {f.tag}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#171D4C] leading-[1.1]">
            {f.h2} <em className="text-gray-400 font-medium not-italic">{f.h2em}</em>
          </h2>
        </div>

        <div className="space-y-4">
          {f.items.map((faq, index) => (
            <div
              key={index}
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                openIndex === index
                  ? 'border-[#171D4C] bg-white shadow-lg shadow-[#171D4C]/8'
                  : 'border-[#171D4C]/12 bg-[#f4f3f8] hover:border-[#171D4C]/22 hover:bg-white'
              }`}
            >
              <button
                type="button"
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                onClick={() => toggleFaq(index)}
              >
                <span
                  className={`font-medium text-lg transition-colors duration-300 ${
                    openIndex === index ? 'text-[#171D4C]' : 'text-gray-700'
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`material-symbols-rounded transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180 text-[#771A53]' : 'text-gray-400'
                  }`}
                >
                  keyboard_arrow_down
                </span>
              </button>

              <div
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 py-0 opacity-0'
                }`}
              >
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-gray-500 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
