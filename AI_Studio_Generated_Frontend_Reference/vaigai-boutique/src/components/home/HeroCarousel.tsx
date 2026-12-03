import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  image: string;
  eyebrow: string;
  headline: string;
  highlightRibbon: string;
  subcopy: string;
  ctaLabel: string;
  ctaTo: string;
  align: 'center' | 'right';
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'winter-festive',
    image: '/images/hero-1.jpg',
    eyebrow: 'MADURAI HERITAGE EDIT',
    headline: 'FESTIVE WEAVES',
    highlightRibbon: 'Up to 30% OFF',
    subcopy: 'Handwoven Kanchipuram silks, tissue drapes & Sungudi cottons',
    ctaLabel: 'SHOP THE SALE',
    ctaTo: '/shop',
    align: 'center',
  },
  {
    id: 'bundle-celebration',
    image: '/images/hero-2.jpg',
    eyebrow: 'DRAPE MORE, CELEBRATE MORE',
    headline: 'Two sarees, a touch of grace.',
    highlightRibbon: 'Buy 2 Save 5% · Buy 3+ Save 10%',
    subcopy: 'Complimentary shipping above ₹1,499 across India',
    ctaLabel: 'EXPLORE COLLECTION',
    ctaTo: '/shop?sort=pop',
    align: 'right',
  },
];

export const HeroCarousel: React.FC = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const slide = HERO_SLIDES[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative w-full bg-[var(--cream)] overflow-hidden"
    >
      <div className="relative w-full min-h-[460px] sm:min-h-[480px] lg:aspect-[1920/820] max-h-[640px]">
        {HERO_SLIDES.map((item, idx) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.headline}
            aria-hidden={idx !== active}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-[var(--ease-out)] ${
              item.align === 'right' ? 'object-left sm:object-center' : 'object-center'
            } ${idx === active ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          />
        ))}

        {/* Editorial Backdrop Scrim for crisp contrast */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ease-[var(--ease-out)] ${
            slide.align === 'right'
              ? 'bg-gradient-to-t from-[#FAF6F1] via-[#FAF6F1]/82 to-[#FAF6F1]/25 sm:bg-gradient-to-l sm:from-[#FAF6F1]/94 sm:via-[#FAF6F1]/75 sm:to-transparent'
              : 'bg-gradient-to-t from-[#FAF6F1]/94 via-[#FAF6F1]/80 to-[#FAF6F1]/35 sm:bg-gradient-to-r sm:from-[#FAF6F1]/70 sm:via-[#FAF6F1]/82 sm:to-[#FAF6F1]/60'
          }`}
        />

        {/* Content Overlay */}
        <div className="relative z-10 container-vb h-full flex items-end sm:items-center py-12 sm:py-16">
          <div
            key={slide.id}
            className={`vb-hero-copy w-full max-w-[540px] ${
              slide.align === 'right'
                ? 'sm:ml-auto text-center sm:text-left'
                : 'mx-auto text-center'
            }`}
          >
            <p className="text-[11px] sm:text-[12px] font-semibold tracking-[0.22em] text-[var(--brand)] uppercase">
              {slide.eyebrow}
            </p>
            <h1 className="mt-2 font-serif-ed text-[42px] sm:text-[54px] lg:text-[62px] font-semibold leading-[1.02] text-[var(--wine)] tracking-tight">
              {slide.headline}
            </h1>

            <div className="mt-3 inline-block px-6 py-2 rounded-[4px] bg-gradient-to-r from-[#9A6F26] via-[#C89B3C] to-[#9A6F26] text-white font-serif-ed text-[20px] sm:text-[24px] font-semibold shadow-sm">
              {slide.highlightRibbon}
            </div>

            <p className="mt-3 font-serif-ed italic text-[18px] sm:text-[21px] text-[var(--ink)]">
              {slide.subcopy}
            </p>

            <div className="mt-6">
              <Link
                to={slide.ctaTo}
                className="inline-flex items-center gap-2.5 h-[48px] sm:h-[52px] px-7 rounded-full bg-[var(--wine)] text-[var(--on-dark)] text-[14px] font-semibold tracking-[0.06em] border border-[var(--gold)]/70 shadow-lg hover:bg-[var(--brand)] press-tactile"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Pill Pagination */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
          {HERO_SLIDES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show banner ${idx + 1} of ${HERO_SLIDES.length}`}
              aria-current={idx === active}
              className="h-6 px-0.5 flex items-center justify-center press-tactile"
            >
              <span
                className={`block h-2 rounded-full transition-[width,background-color] duration-[260ms] ease-[var(--ease-out)] ${
                  idx === active
                    ? 'w-7 bg-[var(--gold)]'
                    : 'w-2 bg-white/85 hover:bg-white'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
