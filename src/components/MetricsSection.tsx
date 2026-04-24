import React from 'react';
import { useI18nCopy } from '../context/I18nContext';

const ICONS = ['device_hub', 'sync', 'verified', 'event_available'] as const;
const TONE: { ring: string; label: string; stat: string; icon: string }[] = [
  { ring: 'border-[#171D4C]/22', label: 'text-[#171D4C]', stat: 'text-[#171D4C]', icon: 'bg-[#171D4C]/10 text-[#171D4C]' },
  { ring: 'border-[#771A53]/28', label: 'text-[#771A53]', stat: 'text-[#771A53]', icon: 'bg-[#771A53]/12 text-[#771A53]' },
  { ring: 'border-[#2a3163]/28', label: 'text-[#2a3163]', stat: 'text-[#2a3163]', icon: 'bg-[#2a3163]/10 text-[#2a3163]' },
  {
    ring: 'border-[#9d8494]/35',
    label: 'text-[#5c4a58]',
    stat: 'text-[#171D4C]',
    icon: 'bg-[#9d8494]/18 text-[#171D4C] border border-[#9d8494]/30',
  },
];

const FLOAT: string[] = [
  'top-[2%] left-0 w-[min(200px,48%)] -rotate-1',
  'top-[16%] right-0 w-[min(200px,48%)] rotate-1',
  'bottom-[18%] left-0 w-[min(200px,48%)] rotate-[0.5deg]',
  'bottom-[2%] right-0 w-[min(200px,48%)] -rotate-1',
];

type ResultCardData = { stat: string; label: string; desc: string };

function ResultCard({
  c,
  i,
  className = '',
}: {
  c: ResultCardData;
  i: number;
  className?: string;
}) {
  return (
    <div
      className={`
        rounded-2xl border-2 p-4 bg-gradient-to-br from-white/80 to-white/30 backdrop-blur-sm
        shadow-[0_10px_36px_-8px_rgba(23,29,76,0.16)]
        transition-transform duration-300 md:hover:scale-[1.02] hover:shadow-lg
        ${TONE[i].ring}
        ${className}
      `}
    >
      <div className="flex items-start gap-3 text-left">
        <div
          className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${TONE[i].icon}`}
          aria-hidden
        >
          <span className="material-symbols-rounded text-[22px]">{ICONS[i]}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p
            className={`text-2xl sm:text-[1.6rem] font-medium tracking-tight leading-none tabular-nums ${TONE[i].stat}`}
          >
            {c.stat}
          </p>
          <p className={`text-sm sm:text-base font-medium mt-1.5 ${TONE[i].label}`}>
            {c.label}
          </p>
          <p className="text-xs sm:text-sm text-gray-500 mt-1.5 leading-snug">{c.desc}</p>
        </div>
      </div>
    </div>
  );
}

const MetricsSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const m = copy.metrics;

  return (
    <section
      id="resultados"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#f4f3f8] to-[#faf9fc] border-b border-[#e4e8f0]/90 overflow-x-hidden"
    >
      <div className="container px-4 sm:px-5 mx-auto max-w-6xl">
        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10 md:gap-14 opacity-50 grayscale contrast-90 mb-14 sm:mb-20">
          {m.trust.map((name) => (
            <span
              key={name}
              className="font-mono text-[10px] sm:text-[11px] tracking-[0.2em] text-gray-500 uppercase"
            >
              {name}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 lg:items-center">
          <div className="order-1 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
            <span className="inline-block text-[10px] sm:text-xs font-mono tracking-wider text-[#2a3163] border border-[#171D4C]/15 rounded-full px-3 py-1.5 bg-white shadow-sm">
              {m.tag}
            </span>
            <h2 className="section-heading mt-5 sm:mt-6 text-[#171D4C]">
              {m.titleLead}
              <span className="text-[#771A53]">{m.titleAccent}</span>
              {m.titleSuffix ?? ''}
            </h2>
            <p className="section-lede mt-4 text-gray-600">{m.sub}</p>
          </div>

          <div className="order-2 w-full max-w-lg mx-auto lg:max-w-none">
            <div className="lg:hidden flex flex-col gap-3.5 w-full">
              {m.cards.map((c, i) => (
                <ResultCard key={c.label} c={c} i={i} />
              ))}
            </div>

            <div className="hidden lg:block relative w-full h-[min(500px,52vh)] min-h-[480px]">
              <div className="metrics-cube-3d" aria-hidden />
              {m.cards.map((c, i) => (
                <div key={c.label} className={`absolute z-20 ${FLOAT[i]}`}>
                  <ResultCard c={c} i={i} className="w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
