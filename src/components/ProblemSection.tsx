import React from 'react';
import { useI18nCopy } from '../context/I18nContext';

const icons = [
  { icon: 'visibility_off', color: 'rgba(217,14,140,0.1)', border: 'border-[#D90E8C]/20', i: 'text-[#D90E8C]' },
  { icon: 'receipt_long', color: 'rgba(178,107,0,0.12)', border: 'border-[#b26b00]/25', i: 'text-[#b26b00]' },
  { icon: 'sync_disabled', color: 'rgba(19,158,212,0.1)', border: 'border-[#139ED4]/25', i: 'text-[#139ED4]' },
  { icon: 'crisis_alert', color: 'rgba(119,26,83,0.1)', border: 'border-[#771A53]/25', i: 'text-[#771A53]' },
];

const tileIcon = [
  'table_chart',
  'mail',
  'picture_as_pdf',
  'sync_problem',
  'chat',
  'warning',
] as const;

const ProblemSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const pr = copy.problem;
  return (
    <section
      className="py-20 sm:py-32 border-b border-[#e4e8f0] bg-gradient-to-b from-[#f8fafc] via-white to-[#fafbfc]"
      id="producto"
    >
      <div className="container px-4 mx-auto max-w-[1200px]">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#139ED4] tracking-[0.08em] border border-[#139ED4]/20 bg-white px-3 py-1.5 rounded-full mb-6">
            {pr.tag}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-[#171D4C] leading-[1.1] mb-6">
            {pr.h2Line1}
            <br />{' '}
            <em className="text-[#D90E8C] not-italic font-medium">{pr.h2Em}</em>
          </h2>
          <p className="text-lg text-[#4b5563] leading-relaxed max-w-2xl mx-auto">{pr.p}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#D90E8C]/12 via-[#88D4E4]/25 to-[#139ED4]/10 blur-3xl rounded-full scale-90 -z-10" aria-hidden />

            <div className="relative border border-white/90 bg-white/65 backdrop-blur-xl p-6 sm:p-8 rounded-2xl shadow-[0_12px_40px_-16px_rgba(23,29,76,0.14)] ring-1 ring-[#171D4C]/[0.06] aspect-[4/3] w-full">
              <span className="absolute top-4 left-6 font-mono text-[10px] text-[#6b7290] tracking-wide">
                {pr.visualCaption}
              </span>
              <div className="absolute inset-10 sm:inset-12 mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {pr.tiles.map((tile, idx) => {
                  const tClass =
                    idx === 1
                      ? 'border border-[#D90E8C]/25 bg-[rgba(217,14,140,0.07)] text-[#771A53]'
                      : idx === 3
                        ? 'border border-[#771A53]/20 bg-[rgba(119,26,83,0.06)] text-[#771A53]'
                        : idx === 4
                          ? 'border border-[#88D4E4]/35 bg-[rgba(136,212,228,0.18)] text-[#171D4C]'
                          : idx === 5
                            ? 'border border-[#D90E8C]/25 bg-[rgba(217,14,140,0.08)] text-[#771A53]'
                            : 'border border-[#171D4C]/10 bg-[#f8fafc] text-[#2a3163]';
                  const ico = tileIcon[idx];
                  const icoC =
                    idx === 0
                      ? 'text-[#139ED4]/50'
                      : idx === 1
                        ? 'text-[#D90E8C]/70'
                        : idx === 2
                          ? 'text-[#139ED4]/45'
                          : idx === 3
                            ? 'text-[#b26b00]/80'
                            : idx === 4
                              ? 'text-[#139ED4]/55'
                              : 'text-[#D90E8C]/75';
                  const smHidden = idx === 2 || idx === 4 ? 'hidden sm:flex' : '';
                  return (
                    <div
                      key={idx}
                      className={`border rounded-xl p-3 font-mono text-[9px] sm:text-[10px] relative overflow-hidden flex flex-col justify-end shadow-sm ${tClass} ${smHidden}`.trim()}
                    >
                      <span className={`material-symbols-rounded ${icoC} absolute top-2 right-2`}>
                        {ico}
                      </span>
                      {tile.line1}
                      <br />
                      {tile.line2}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <ul className="space-y-6 sm:space-y-8">
              {pr.points.map((point, idx) => {
                const c = icons[idx]!;
                return (
                  <li key={point.title} className="flex gap-4 sm:gap-6">
                    <div
                      className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border ${c.border}`}
                      style={{ background: c.color }}
                    >
                      <span className={`material-symbols-rounded text-xl ${c.i}`}>{c.icon}</span>
                    </div>
                    <div>
                      <strong className="block text-lg font-medium text-[#171D4C] mb-1.5 tracking-tight">
                        {point.title}
                      </strong>
                      <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">{point.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
