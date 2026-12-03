import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ShoppingBag, X } from 'lucide-react';
import { REELS } from '../../data/reels';
import { PRODUCTS } from '../../data/products';
import { useUI } from '../../context/UIContext';

export const ReelPlayerModal: React.FC = () => {
  const { activeReelIndex, closeReel, setActiveReelIndex } = useUI();
  const isOpen = activeReelIndex !== null;
  const [mounted, setMounted] = useState(isOpen);
  const [prevOpen, setPrevOpen] = useState(isOpen);
  const [lastIndex, setLastIndex] = useState(activeReelIndex ?? 0);

  if (activeReelIndex !== null && activeReelIndex !== lastIndex) {
    setLastIndex(activeReelIndex);
  }
  if (isOpen !== prevOpen) {
    setPrevOpen(isOpen);
    if (isOpen) {
      setMounted(true);
    }
  }

  useEffect(() => {
    if (isOpen || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), 200);
    return () => window.clearTimeout(timer);
  }, [isOpen, mounted]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReel();
      if (e.key === 'ArrowRight') {
        setActiveReelIndex((idx) => (idx === null ? null : (idx + 1) % REELS.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveReelIndex((idx) =>
          idx === null ? null : (idx - 1 + REELS.length) % REELS.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closeReel, setActiveReelIndex]);

  if (!mounted) return null;

  const displayIndex = activeReelIndex ?? lastIndex;
  const reel = REELS[displayIndex] ?? REELS[0];
  const linkedProduct = reel ? PRODUCTS.find((p) => p.slug === reel.productSlug) : undefined;
  if (!reel) return null;

  const state = isOpen ? 'open' : 'closing';

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 ${isOpen ? '' : 'pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Reel: ${reel.title}`}
      aria-hidden={!isOpen || undefined}
      onClick={closeReel}
    >
      <div
        data-state={state}
        className="vb-backdrop fixed inset-0 bg-[#14050B]/88 backdrop-blur-sm"
      />
      <div
        data-state={state}
        onAnimationEnd={(e) => {
          if (!isOpen && e.target === e.currentTarget) setMounted(false);
        }}
        className="vb-modal-panel relative z-10 flex items-center gap-4 max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() =>
            setActiveReelIndex((displayIndex - 1 + REELS.length) % REELS.length)
          }
          aria-label="Previous reel"
          className="hidden sm:flex w-11 h-11 rounded-full bg-white/15 text-white items-center justify-center hover:bg-white/25 press-tactile"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative w-[330px] sm:w-[360px] aspect-[9/16] rounded-[24px] overflow-hidden bg-[#250A14] shadow-2xl border border-white/15">
          <div key={reel.id} className="vb-fade-swap w-full h-full">
            <img
              src={reel.thumbnail}
              alt={reel.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#14050B]/95 via-transparent to-[#14050B]/55 pointer-events-none" />

          {/* Top Bar */}
          <div className="absolute top-3.5 inset-x-4 flex items-center justify-between text-white">
            <span className="text-[12px] font-semibold bg-black/35 px-2.5 py-1 rounded-full tabular-nums">
              {displayIndex + 1} / {REELS.length}
            </span>
            <div className="flex items-center gap-2">
              <a
                href={reel.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open on Instagram"
                className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/65 press-tactile"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <button
                type="button"
                onClick={closeReel}
                aria-label="Close reel"
                className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/65 press-tactile"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Center Watch CTA */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <a
              href={reel.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[var(--gold)] text-[#250A14] text-[14px] font-semibold shadow-lg hover:bg-[var(--gold-bright)] press-tactile"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>Watch on Instagram</span>
            </a>
          </div>

          {/* Bottom Caption + Linked Saree */}
          <div className="absolute bottom-4 inset-x-4 space-y-3 text-white">
            <p className="text-[13px] leading-snug line-clamp-3">{reel.caption}</p>
            {linkedProduct && (
              <Link
                to={`/product/${linkedProduct.slug}`}
                onClick={closeReel}
                className="flex items-center justify-between gap-3 p-2.5 rounded-[14px] bg-white/95 text-[var(--ink)] hover:bg-white press-tactile"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={linkedProduct.images[0]}
                    alt={linkedProduct.name}
                    className="w-10 h-12 rounded-[8px] object-cover object-top shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-serif-ed text-[14px] font-medium truncate">
                      {linkedProduct.name}
                    </p>
                    <p className="text-[12px] font-semibold text-[var(--ok)] tabular-nums">
                      ₹{linkedProduct.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 w-8 h-8 rounded-full bg-[var(--brand)] text-[var(--on-dark)] flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </span>
              </Link>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setActiveReelIndex((displayIndex + 1) % REELS.length)}
          aria-label="Next reel"
          className="hidden sm:flex w-11 h-11 rounded-full bg-white text-[var(--ink)] items-center justify-center hover:bg-[var(--cream)] press-tactile shadow-lg"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
