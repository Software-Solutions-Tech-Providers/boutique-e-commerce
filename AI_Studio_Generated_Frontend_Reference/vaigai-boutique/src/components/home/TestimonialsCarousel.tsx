import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { STORE_RATING, VERIFIED_REVIEWS } from '../../data/reviews';
import { SafeImage } from '../common/SafeImage';

export const TestimonialsCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = VERIFIED_REVIEWS.length;

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const current = VERIFIED_REVIEWS[activeIndex];

  return (
    <section
      aria-label="Customer testimonials"
      className="container-vb mt-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="soft-card p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[var(--soft-line)]">
          <div>
            <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--brand)] tabular-nums">
              <Star className="w-4 h-4 fill-current" />
              <span>{STORE_RATING.score}/5</span>
              <span className="text-[var(--muted)] font-normal">
                · Loved by {STORE_RATING.count}+ verified buyers
              </span>
            </div>
            <h2 className="font-serif-ed text-[28px] sm:text-[34px] leading-[1.2] text-[var(--ink)] mt-1">
              Worn & loved across India
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          key={current.id}
          className="mt-5 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-5 items-center transition-opacity duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-1 text-[var(--brand)]">
              {Array.from({ length: current.rating }).map((_, idx) => (
                <Star key={idx} className="w-4 h-4 fill-current" />
              ))}
            </div>

            <blockquote className="font-serif-ed text-[20px] sm:text-[24px] leading-[1.45] text-[var(--ink)]">
              “{current.quote}”
            </blockquote>

            <div className="flex flex-wrap items-center gap-2">
              {current.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--cream)] text-[12px] font-medium text-[var(--muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
              <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                <span>{current.author}</span>
                <CheckCircle2 className="w-4 h-4 text-[var(--ok)]" />
                <span className="font-normal text-[var(--muted)]">· {current.city}</span>
              </div>

              <Link
                to={`/product/${current.productSlug}`}
                className="text-[var(--brand)] font-medium hover:underline"
              >
                {current.productName} →
              </Link>
            </div>
          </div>

          {current.photo && (
            <div className="hidden md:block w-36 h-44 rounded-[16px] overflow-hidden border border-[var(--soft-line)] bg-[var(--cream)] shrink-0">
              <SafeImage
                src={current.photo}
                alt={current.productName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          {VERIFIED_REVIEWS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-200 ${
                idx === activeIndex ? 'w-6 bg-[var(--brand)]' : 'w-2 bg-[var(--line)]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
