import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { TRENDING_SEARCHES } from '../../data/navigation';
import { useUI } from '../../context/UIContext';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch } = useUI();
  const [mounted, setMounted] = useState(isSearchOpen);
  const [prevOpen, setPrevOpen] = useState(isSearchOpen);

  if (isSearchOpen !== prevOpen) {
    setPrevOpen(isSearchOpen);
    if (isSearchOpen) {
      setMounted(true);
    }
  }

  useEffect(() => {
    if (isSearchOpen || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), 200);
    return () => window.clearTimeout(timer);
  }, [isSearchOpen, mounted]);

  if (!mounted) return null;

  return (
    <SearchOverlayContent
      isOpen={isSearchOpen}
      state={isSearchOpen ? 'open' : 'closing'}
      onExitComplete={() => setMounted(false)}
      closeSearch={closeSearch}
    />
  );
};

interface SearchOverlayContentProps {
  isOpen: boolean;
  state: 'open' | 'closing';
  onExitComplete: () => void;
  closeSearch: () => void;
}

const SearchOverlayContent: React.FC<SearchOverlayContentProps> = ({
  isOpen,
  state,
  onExitComplete,
  closeSearch,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeSearch]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.weaveFamily.toLowerCase().includes(q) ||
        p.occasions.some((occ) => occ.toLowerCase().includes(q)),
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  return (
    <div
      className={`fixed inset-0 z-[95] flex flex-col ${isOpen ? '' : 'pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Search Vaigai Boutique"
      aria-hidden={!isOpen || undefined}
    >
      <div
        data-state={state}
        className="vb-backdrop fixed inset-0 bg-[#250A14]/45 backdrop-blur-[2px]"
        onClick={closeSearch}
      />
      <div
        data-state={state}
        onAnimationEnd={(e) => {
          if (!isOpen && e.target === e.currentTarget) onExitComplete();
        }}
        className="vb-search-panel relative z-10 w-full max-h-[90vh] overflow-y-auto bg-[var(--bg)] border-b border-[var(--line)] shadow-xl px-4 sm:px-8 py-6 sm:py-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-[980px] mx-auto">
          <div className="flex justify-end mb-2">
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--muted)] hover:bg-[var(--tint)] hover:text-[var(--ink)] press-tactile"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-[var(--ink)]/25 pb-3">
            <Search className="w-6 h-6 text-[var(--ink)] shrink-0" strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sarees, lehengas, fabrics…"
              className="w-full bg-transparent font-serif-ed text-[24px] sm:text-[32px] text-[var(--ink)] placeholder:text-[var(--soft)] focus:outline-none"
            />
          </form>

          {/* Trending chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[13px] text-[var(--muted)] mr-1">Trending:</span>
            {TRENDING_SEARCHES.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip)}
                className="h-8 px-4 rounded-full border border-[var(--line)] bg-white text-[13px] text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)] press-tactile"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Instant Predictive Matches */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {matches.length === 0 ? (
              <p className="text-[14px] text-[var(--muted)] col-span-full py-4">
                No pieces matched “{query}”. Press Enter to browse all weaves.
              </p>
            ) : (
              matches.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={closeSearch}
                  className="flex items-center gap-3.5 p-2 rounded-[14px] hover:bg-white transition-colors group"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-14 h-[72px] rounded-[10px] object-cover object-top shrink-0 bg-[var(--cream)]"
                  />
                  <div className="min-w-0">
                    <p className="font-serif-ed text-[16px] font-medium text-[var(--ink)] leading-snug line-clamp-2 group-hover:text-[var(--brand)]">
                      {product.name}
                    </p>
                    <p className="mt-1 text-[13px] text-[var(--muted)] tabular-nums">
                      ₹{product.price.toLocaleString('en-IN')} · {product.fabric}
                    </p>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
