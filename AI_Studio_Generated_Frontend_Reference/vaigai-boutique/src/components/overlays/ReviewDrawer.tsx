import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Star, X } from 'lucide-react';
import { STORE_RATING, VERIFIED_REVIEWS } from '../../data/reviews';
import { SafeImage } from '../common/SafeImage';

interface ReviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReviewDrawer: React.FC<ReviewDrawerProps> = ({ isOpen, onClose }) => {
  const [mounted, setMounted] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      return;
    }
    const timer = window.setTimeout(() => setMounted(false), 240);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-200 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Verified buyer reviews"
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <aside
        className={`relative z-10 w-full max-w-[440px] h-full bg-[var(--bg)] border-l border-[var(--soft-line)] shadow-2xl flex flex-col transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-[var(--soft-line)] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--brand)] tabular-nums">
                <Star className="w-4 h-4 fill-current" />
                {STORE_RATING.score}/5
              </span>
              <span className="text-[13px] text-[var(--muted)]">
                ({STORE_RATING.count}+ verified buyers)
              </span>
            </div>
            <h2 className="font-serif-ed text-[22px] font-medium text-[var(--ink)] mt-0.5">
              Customer stories
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reviews"
            className="w-9 h-9 rounded-full border border-[var(--soft-line)] flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {VERIFIED_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="p-4 rounded-[16px] bg-white border border-[var(--soft-line)] space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--ink)]">
                    <span>{review.author}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--ok)]" />
                    <span className="text-[12px] font-normal text-[var(--muted)]">
                      · {review.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 mt-1 text-[var(--brand)]">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                {review.photo && (
                  <SafeImage
                    src={review.photo}
                    alt={review.productName}
                    className="w-12 h-14 rounded-[10px] object-cover object-top border border-[var(--soft-line)] shrink-0"
                  />
                )}
              </div>

              <p className="text-[14px] leading-[1.55] text-[var(--ink)]">
                “{review.quote}”
              </p>

              <div className="flex flex-wrap gap-1.5">
                {review.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--cream)] text-[11.5px] font-medium text-[var(--muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-1 border-t border-[var(--soft-line)]/70 flex items-center justify-between text-[12px]">
                <Link
                  to={`/product/${review.productSlug}`}
                  onClick={onClose}
                  className="text-[var(--brand)] font-medium hover:underline truncate"
                >
                  {review.productName} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </aside>
    </div>
  );
};
