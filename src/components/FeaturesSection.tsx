import React from 'react';
import { inxoraWhatsAppUrl } from '../constants/whatsapp';
import { useI18nCopy } from '../context/I18nContext';
import type { PlatformVisualCopy } from '../i18n/saasCopy';

/** Mini-visuales abstractos (referencia “screenshot” en cada tarjeta) */
function PlatformVisual({ index, visual }: { index: number; visual: PlatformVisualCopy }) {
  const v = index % 6;
  if (v === 0) {
    return (
      <div className="flex h-full min-h-0 flex-col gap-2">
        <div className="h-1.5 w-2/3 rounded bg-gray-200/80" />
        <div className="h-7 rounded-md border border-dashed border-[#171D4C]/22 bg-white flex items-center px-2 text-[8px] text-gray-400">
          {visual.rucLine}
        </div>
        <div className="flex gap-1.5">
          <div className="h-5 flex-1 rounded bg-white border border-gray-200" />
          <div className="h-5 w-8 rounded bg-[#171D4C]/18" />
        </div>
        <div className="h-1.5 w-1/2 rounded bg-gray-200/60 mt-auto" />
      </div>
    );
  }
  if (v === 1) {
    return (
      <div className="flex h-full min-h-0 flex-col justify-end">
        <p className="text-[8px] text-gray-400 font-mono mb-2">{visual.poEvents7d}</p>
        <div className="flex items-end gap-1.5 h-16">
          {[35, 55, 40, 70, 50, 85, 60].map((h, j) => (
            <div
              key={j}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#771A53]/28 to-[#771A53]/48"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex text-[7px] text-gray-500 gap-1">
          <span>{visual.erp}</span>
          <span>→</span>
          <span>{visual.inxora}</span>
        </div>
      </div>
    );
  }
  if (v === 2) {
    return (
      <div className="flex h-full min-h-0 items-center justify-center">
        <div className="relative w-full h-20">
          <div className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg bg-[#eef0f6] border border-[#171D4C]/12" />
          <div className="absolute left-10 top-1/2 -translate-y-1/2 w-2 h-0.5 bg-gray-300" />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-2xl bg-gradient-to-br from-[#771A53]/18 to-[#171D4C]/14 border border-white shadow-sm flex items-center justify-center text-[8px] font-mono text-[#171D4C]/70">
            INX
          </div>
          <div className="absolute right-8 top-1/2 -translate-y-1/2 w-2 h-0.5 bg-gray-300" />
          <div className="absolute right-1 top-1/2 -translate-y-1/2 w-7 h-6 rounded bg-[#eef0f6] border border-[#9d8494]/35" />
        </div>
      </div>
    );
  }
  if (v === 3) {
    return (
      <div className="flex h-full min-h-0 flex-col justify-between">
        <div className="flex -space-x-1 justify-center pt-0.5">
          {['S', 'T', 'C'].map((c, j) => (
            <div
              key={j}
              className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-[#e4e8f0] to-[#f4f3f8] flex items-center justify-center text-[8px] font-mono text-[#2a3163]"
            >
              {c}
            </div>
          ))}
        </div>
        <div className="mx-auto mt-1.5 h-2.5 w-0.5 shrink-0 rounded-full bg-gradient-to-b from-[#771A53]/35 to-[#171D4C]/25" />
        <div className="mt-1.5 text-center text-[7px] font-mono text-[#771A53] bg-[#771A53]/[0.07] border border-[#771A53]/15 rounded-md py-0.5 px-1.5">
          {visual.riskRules}
        </div>
      </div>
    );
  }
  if (v === 4) {
    /* aspect-square en 3 filas crecía con el ancho del card y desbordaba el h-36; caja fija centrada */
    return (
      <div className="flex h-full w-full min-h-0 min-w-0 items-center justify-center overflow-hidden">
        <div className="grid h-[4.5rem] w-[4.5rem] shrink-0 grid-cols-3 grid-rows-3 gap-1">
          {Array.from({ length: 9 }).map((_, j) => (
            <div
              key={j}
              className="min-h-0 min-w-0 rounded-sm bg-gradient-to-br from-gray-200/50 to-white border border-white/50"
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full min-h-0 flex-col justify-center">
      <div className="space-y-1.5">
        {[0, 1, 2].map((j) => (
          <div key={j} className="flex gap-2 text-[7px]">
            <div className="h-1.5 w-10 rounded bg-gray-200" />
            <div className="h-1.5 flex-1 rounded bg-gray-200/50" />
            <div className="h-1.5 w-4 rounded bg-[#9d8494]/45" />
          </div>
        ))}
        <div className="h-1 w-full rounded bg-[#171D4C]/14 mt-1" />
      </div>
    </div>
  );
}

/** Acentos en títulos de tarjetas (ciclo marca: navy, vino, esmeralda, índigo, ámbar, vino) */
const PLATFORM_CARD_TITLE_CLASS = [
  'text-[#171D4C]',
  'text-[#771A53]',
  'text-[#2a3163]',
  'text-[#5c4a58]',
  'text-[#171D4C]',
  'text-[#771A53]',
] as const;

const FeaturesSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const p = copy.platform;
  const vcopy = p.visual;
  const w = copy.whatsapp;

  return (
    <section
      id="plataforma"
      className="py-16 sm:py-24 bg-gradient-to-b from-white to-[#f6f5f9] border-b border-[#e4e8f0]"
    >
      <div className="container px-4 sm:px-5 mx-auto max-w-6xl">
        <header className="text-center max-w-2xl mx-auto">
          <span className="inline-block text-[10px] sm:text-xs font-medium text-[#171D4C] border border-[#171D4C]/15 bg-[#171D4C]/[0.04] rounded-full px-3 py-1.5 shadow-sm">
            {p.tag}
          </span>
          <h2 className="section-heading mt-4 sm:mt-5 text-gray-900">
            <span className="text-gray-900">{p.titleLead}</span>
            <span className="text-[#771A53]">{p.titleAccent}</span>
            {p.titleSuffix ? <span className="text-gray-900">{p.titleSuffix}</span> : null}
          </h2>
          <p className="section-lede mt-4 text-gray-500">
            {p.sub}
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={inxoraWhatsAppUrl(w.expert)}
              className="inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium bg-[#171D4C] text-white border border-[#171D4C] hover:bg-[#771A53] hover:border-[#771A53] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.ctaPrimary}
            </a>
          </div>
        </header>

        <ul className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 list-none p-0 m-0 items-stretch">
          {p.items.map((item, i) => (
            <li
              key={item.title}
              className="flex min-h-0 flex-col border border-gray-200/80 rounded-2xl bg-white p-5 sm:p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-gray-200 transition-shadow duration-300 h-full"
            >
              <h3
                className={`shrink-0 text-base sm:text-lg font-medium leading-snug text-left ${PLATFORM_CARD_TITLE_CLASS[i % PLATFORM_CARD_TITLE_CLASS.length]}`}
              >
                {item.title}
              </h3>
              <p className="mt-2.5 shrink-0 min-h-[4.25rem] sm:min-h-[4.75rem] text-sm text-gray-500 leading-relaxed text-left">
                {item.body}
              </p>
              <div className="mt-auto flex min-h-0 w-full flex-col pt-4">
                <div className="w-full">
                  <div className="h-36 w-full min-h-0 overflow-hidden rounded-xl border border-[#171D4C]/10 bg-gradient-to-b from-[#eef0f6]/95 to-white">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-top"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="h-full p-3">
                        <PlatformVisual index={i} visual={vcopy} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FeaturesSection;
