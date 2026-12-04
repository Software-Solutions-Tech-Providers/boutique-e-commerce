import React, { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { VERIFIED_REVIEWS } from '../../data/reviews';

interface ProductReviewsSectionProps {
  productName: string;
  rating: number;
  reviewCount: number;
}

const REVIEWS_PER_PAGE = 4;

export const ProductReviewsSection: React.FC<ProductReviewsSectionProps> = ({
  productName,
  rating,
  reviewCount,
}) => {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(VERIFIED_REVIEWS.length / REVIEWS_PER_PAGE));
  const start = (page - 1) * REVIEWS_PER_PAGE;
  const visibleReviews = VERIFIED_REVIEWS.slice(start, start + REVIEWS_PER_PAGE);

  return (
    <section
      aria-label={`Customer reviews for ${productName}`}
      className="mt-10 pt-8 border-t border-[var(--line)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[14px] font-semibold text-[var(--brand)] tabular-nums">
            <Star className="w-4 h-4 fill-current" />
            <span>{rating.toFixed(1)} / 5</span>
            <span className="text-[var(--muted)] font-normal">
              ({reviewCount} verified reviews)
            </span>
          </div>
          <h2 className="font-serif-ed text-[28px] sm:text-[32px] font-medium text-[var(--ink)] mt-1">
            Customer reviews
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[13px] text-[var(--muted)] tabular-nums mr-1">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            aria-label="Previous reviews page"
            className="w-9 h-9 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] disabled:opacity-40 disabled:pointer-events-none transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            aria-label="Next reviews page"
            className="w-9 h-9 rounded-full border border-[var(--line)] bg-white flex items-center justify-center text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] disabled:opacity-40 disabled:pointer-events-none transition-[transform,border-color,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.95]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="soft-card divide-y divide-[var(--soft-line)]">
        {visibleReviews.map((review) => (
          <article key={review.id} className="p-4 sm:p-5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[var(--ink)]">
                <span>{review.author}</span>
                <CheckCircle2 className="w-4 h-4 text-[var(--ok)]" />
                <span className="text-[12.5px] font-normal text-[var(--muted)]">
                  · {review.city}
                </span>
              </div>
              <div className="flex items-center gap-0.5 text-[var(--brand)]">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>

            <p className="text-[14.5px] leading-[1.6] text-[var(--ink)]">
              “{review.quote}”
            </p>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {review.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--cream)] text-[11.5px] font-medium text-[var(--muted)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
