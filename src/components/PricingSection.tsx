import React, { useCallback, useEffect, useRef, useState } from 'react';
import { inxoraWhatsAppUrl } from '../constants/whatsapp';
import type { Copy } from '../i18n/saasCopy';
import { useI18nCopy } from '../context/I18nContext';

type PricingPlan = Copy['pricing']['plans'][number];

type PricingPlanCardProps = {
  plan: PricingPlan;
  p: Copy['pricing'];
  variant: 'slider' | 'grid';
  ctaHref: string;
};

function PricingPlanCard({ plan, p, variant, ctaHref }: PricingPlanCardProps) {
  const isGrowth = plan.id === 'growth';
  const gridLift = variant === 'grid' && isGrowth ? 'md:-translate-y-4' : '';
  const slideClass = variant === 'slider' ? 'pricing-slide shrink-0 snap-center w-[min(22rem,calc(100vw-3rem))]' : '';

  if (isGrowth) {
    return (
      <div
        className={`bg-[#171D4C] border border-[#171D4C] rounded-3xl p-8 sm:p-10 shadow-2xl shadow-black/20 flex flex-col h-full relative transform ${gridLift} ${slideClass}`}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#771A53]/35 to-transparent rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#771A53] text-white font-medium text-xs tracking-wide py-1 px-4 rounded-full shadow-lg">
          {p.popular}
        </div>
        <div className="font-mono text-[10px] text-[#c9b8c4] tracking-wide mb-4">{plan.codeLabel}</div>
        <h3 className="text-xl font-medium text-white mb-2">{plan.name}</h3>
        <div className="text-3xl font-medium text-white mb-4">
          {plan.priceLine} <span className="text-xs font-normal text-gray-400">{p.perMonth}</span>
        </div>
        <p className="text-sm text-gray-300 mb-8 min-h-[40px]">{plan.sub}</p>
        <ul className="space-y-4 mb-8 flex-grow">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-gray-200">
              <span className="material-symbols-rounded text-[#c9b8c4] text-lg">check_circle</span>
              {f}
            </li>
          ))}
        </ul>
        <div className="font-mono text-[10px] text-gray-400 mb-6 text-center tracking-wide font-medium">
          {p.commission} {plan.commission}
        </div>
        <a
          href={ctaHref}
          className="block w-full py-4 px-6 text-center rounded-xl bg-[#771A53] text-white border border-[#771A53] hover:bg-white hover:text-[#171D4C] hover:border-white font-medium transition-all mt-auto shadow-lg shadow-[#771A53]/35 relative z-10"
          target="_blank"
          rel="noopener noreferrer"
        >
          {plan.cta}
        </a>
      </div>
    );
  }

  return (
    <div
      className={`bg-white border border-gray-200 rounded-3xl p-8 sm:p-10 shadow-lg shadow-black/5 flex flex-col h-full relative ${slideClass}`}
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
        href={ctaHref}
        className="block w-full py-4 px-6 text-center rounded-xl bg-white text-[#171D4C] border border-[#171D4C]/20 hover:border-[#171D4C] hover:bg-gray-50 font-medium transition-all mt-auto"
        target="_blank"
        rel="noopener noreferrer"
      >
        {plan.cta}
      </a>
    </div>
  );
}

const PRICING_AUTOPLAY_MS = 5500;

const PricingSection: React.FC = () => {
  const { copy } = useI18nCopy();
  const p = copy.pricing;
  const w = copy.whatsapp;

  const planCtaHref = (plan: PricingPlan) =>
    inxoraWhatsAppUrl(plan.id === 'enterprise' ? w.sales : w.demo);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const mobileSliderWrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const autoplayPausedRef = useRef(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const updateActive = useCallback(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const slides = root.querySelectorAll<HTMLElement>('.pricing-slide');
    if (slides.length === 0) return;
    const rootRect = root.getBoundingClientRect();
    const mid = rootRect.left + rootRect.width / 2;
    let best = 0;
    let bestDist = Infinity;
    slides.forEach((slide, i) => {
      const r = slide.getBoundingClientRect();
      const c = r.left + r.width / 2;
      const d = Math.abs(c - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive(best);
  }, []);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    updateActive();
    root.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      root.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [updateActive]);

  /** Solo mueve `scrollLeft` del carrusel — evita `scrollIntoView`, que en móvil suele desplazar también la página verticalmente. */
  const scrollTo = useCallback((i: number) => {
    const root = scrollerRef.current;
    const slides = root?.querySelectorAll<HTMLElement>('.pricing-slide');
    const slide = slides?.[i];
    if (!root || !slide) return;
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    const targetLeft = slideCenter - root.clientWidth / 2;
    const maxLeft = Math.max(0, root.scrollWidth - root.clientWidth);
    const left = Math.max(0, Math.min(maxLeft, targetLeft));
    root.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia('(max-width: 767px)');

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const tick = () => {
      if (
        document.visibilityState === 'hidden' ||
        autoplayPausedRef.current ||
        reduceMq.matches ||
        !mobileMq.matches
      ) {
        return;
      }
      const n = p.plans.length;
      if (n < 2) return;
      const next = (activeRef.current + 1) % n;
      scrollTo(next);
    };

    const syncInterval = () => {
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
      if (reduceMq.matches || !mobileMq.matches) return;
      intervalId = window.setInterval(tick, PRICING_AUTOPLAY_MS);
    };

    syncInterval();
    mobileMq.addEventListener('change', syncInterval);
    reduceMq.addEventListener('change', syncInterval);

    return () => {
      if (intervalId !== null) clearInterval(intervalId);
      mobileMq.removeEventListener('change', syncInterval);
      reduceMq.removeEventListener('change', syncInterval);
    };
  }, [p.plans.length, scrollTo]);

  const onSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollTo(Math.max(0, active - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollTo(Math.min(p.plans.length - 1, active + 1));
    }
  };

  return (
    <section
      className="py-20 sm:py-32 bg-gradient-to-b from-[#f2f1f7] to-white border-b border-[#e4e8f0]"
      id="precios"
    >
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <span className="inline-block font-mono text-[10px] sm:text-xs text-[#171D4C] tracking-[0.08em] border border-[#171D4C]/18 bg-white px-3 py-1.5 rounded-full mb-6">
            {p.tag}
          </span>
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-[#171D4C] leading-[1.2] mb-6">
            {p.h2} <em className="text-[#771A53] not-italic font-medium">{p.h2em}</em>
          </h2>
          <p className="text-base text-gray-500 leading-relaxed max-w-2xl mx-auto">{p.sub}</p>
        </div>

        <div
          ref={mobileSliderWrapRef}
          className="md:hidden"
          onMouseEnter={() => {
            autoplayPausedRef.current = true;
          }}
          onMouseLeave={() => {
            autoplayPausedRef.current = false;
          }}
          onFocusCapture={() => {
            autoplayPausedRef.current = true;
          }}
          onBlurCapture={(e) => {
            const el = mobileSliderWrapRef.current;
            const next = e.relatedTarget as Node | null;
            if (!el || !next || !el.contains(next)) autoplayPausedRef.current = false;
          }}
        >
          <div
            ref={scrollerRef}
            role="region"
            aria-roledescription={p.sliderRole}
            aria-label={p.sliderRegion}
            tabIndex={0}
            onKeyDown={onSliderKeyDown}
            className="flex gap-6 overflow-x-auto overflow-y-visible snap-x snap-mandatory scroll-smooth pt-5 pb-2 -mx-4 px-4 scroll-pl-4 scroll-pr-4 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {p.plans.map((plan) => (
              <PricingPlanCard
                key={plan.id}
                plan={plan}
                p={p}
                variant="slider"
                ctaHref={planCtaHref(plan)}
              />
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 sm:gap-4 mt-6">
            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[#171D4C] shadow-sm transition hover:border-[#171D4C]/25 hover:bg-gray-50 disabled:opacity-40 disabled:pointer-events-none"
              aria-label={p.sliderPrev}
              disabled={active <= 0}
              onClick={() => scrollTo(active - 1)}
            >
              <span className="material-symbols-rounded text-[22px] leading-none">chevron_left</span>
            </button>
            <div className="flex items-center gap-2 px-2">
              {p.plans.map((plan, i) => (
                <button
                  key={plan.id}
                  type="button"
                  className={`h-2 rounded-full transition-all duration-200 ${
                    i === active ? 'w-6 bg-[#771A53]' : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`${p.sliderDot}: ${plan.name}`}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => scrollTo(i)}
                />
              ))}
            </div>
            <button
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[#171D4C] shadow-sm transition hover:border-[#171D4C]/25 hover:bg-gray-50 disabled:opacity-40 disabled:pointer-events-none"
              aria-label={p.sliderNext}
              disabled={active >= p.plans.length - 1}
              onClick={() => scrollTo(active + 1)}
            >
              <span className="material-symbols-rounded text-[22px] leading-none">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-8 lg:gap-6 max-w-6xl mx-auto items-center">
          {p.plans.map((plan) => (
            <PricingPlanCard
              key={plan.id}
              plan={plan}
              p={p}
              variant="grid"
              ctaHref={planCtaHref(plan)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
