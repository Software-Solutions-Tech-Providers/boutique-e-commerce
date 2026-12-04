import React, { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import type { CategorySlug, OccasionType, SortOption } from '../types/storefront';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/catalog/ProductCard';
import { FilterSidebar } from '../components/catalog/FilterSidebar';
import { MobileFilterSheet } from '../components/catalog/MobileFilterSheet';
import { WatchAndBuyStrip } from '../components/home/WatchAndBuyStrip';
import { SocialProofBar } from '../components/common/SocialProofBar';
import { JsonLdSchema } from '../components/common/JsonLdSchema';
import { ReviewDrawer } from '../components/overlays/ReviewDrawer';

const CATEGORY_TABS: { slug: CategorySlug | 'all'; label: string; to: string }[] = [
  { slug: 'all', label: 'All', to: '/shop' },
  { slug: 'sarees', label: 'Sarees', to: '/shop/sarees' },
  { slug: 'lehengas', label: 'Lehengas', to: '/shop/lehengas' },
  { slug: 'kurtis', label: 'Kurtis', to: '/shop/kurtis' },
  { slug: 'co-ords', label: 'Co-ords', to: '/shop/co-ords' },
  { slug: 'jewellery', label: 'Jewellery', to: '/shop/jewellery' },
];

const CATEGORY_META: Record<string, { title: string; subtitle: string }> = {
  all: {
    title: 'All collections',
    subtitle: 'Handwoven sarees, silks and heritage cottons chosen from master weavers across South India.',
  },
  sarees: {
    title: 'Sarees',
    subtitle: 'Kanchipuram tissue silks, Madurai Sungudi cottons and heirloom Banarasi weaves.',
  },
  lehengas: {
    title: 'Lehengas',
    subtitle: 'Bespoke bridal and festive lehengas — new season edit arriving soon.',
  },
  kurtis: {
    title: 'Kurtis and sets',
    subtitle: 'Handloom kurta sets — new season edit arriving soon.',
  },
  'co-ords': {
    title: 'Co-ords',
    subtitle: 'Crafted festive co-ord silhouettes — new season edit arriving soon.',
  },
  jewellery: {
    title: 'Jewellery',
    subtitle: 'Temple gold-finish jhumkas and antique chokers — new season edit arriving soon.',
  },
};

export const ShopPage: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = (category ?? 'all') as CategorySlug | 'all';
  const queryParam = searchParams.get('q') ?? '';
  const sortParam = (searchParams.get('sort') as SortOption | null) ?? 'pop';
  const fabricParam = searchParams.get('fabric');
  const occasionParam = searchParams.get('occasion') as OccasionType | null;
  const maxParam = searchParams.get('max');
  const pageParam = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const { minPriceCeiling, maxPriceCeiling } = useMemo(() => {
    if (PRODUCTS.length === 0) return { minPriceCeiling: 850, maxPriceCeiling: 2500 };
    const prices = PRODUCTS.map((p) => p.price);
    return {
      minPriceCeiling: Math.min(...prices),
      maxPriceCeiling: Math.max(...prices),
    };
  }, []);

  const [maxPrice, setMaxPrice] = useState<number>(maxParam ? Number(maxParam) : maxPriceCeiling);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>(
    fabricParam ? fabricParam.split(',') : [],
  );
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<OccasionType[]>(
    occasionParam ? [occasionParam] : [],
  );
  const [sort, setSort] = useState<SortOption>(sortParam);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [isReviewDrawerOpen, setIsReviewDrawerOpen] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  // Sync URL searchParams when navigating between /shop?... links
  const [prevSearchKey, setPrevSearchKey] = useState(searchParams.toString());
  const currentSearchKey = searchParams.toString();
  if (currentSearchKey !== prevSearchKey) {
    setPrevSearchKey(currentSearchKey);
    setMaxPrice(maxParam ? Number(maxParam) : maxPriceCeiling);
    setSelectedFabrics(fabricParam ? fabricParam.split(',') : []);
    setSelectedOccasions(occasionParam ? [occasionParam] : []);
    setSort(sortParam);
  }

  const toggleItem = <T,>(list: T[], val: T, setter: React.Dispatch<React.SetStateAction<T[]>>) => {
    setter(list.includes(val) ? list.filter((item) => item !== val) : [...list, val]);
  };

  const clearAll = () => {
    setMaxPrice(maxPriceCeiling);
    setSelectedFabrics([]);
    setSelectedColors([]);
    setSelectedOccasions([]);
    const next = new URLSearchParams();
    if (sort !== 'pop') next.set('sort', sort);
    setSearchParams(next);
  };

  const hasActiveFilters =
    maxPrice < maxPriceCeiling ||
    selectedFabrics.length > 0 ||
    selectedColors.length > 0 ||
    selectedOccasions.length > 0 ||
    Boolean(queryParam);

  const filteredProducts = useMemo(() => {
    const q = queryParam.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (q) {
        const hay = `${p.name} ${p.fabric} ${p.color} ${p.weaveFamily} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (p.price > maxPrice) return false;
      if (selectedFabrics.length > 0 && !selectedFabrics.includes(p.fabric)) return false;
      if (selectedColors.length > 0 && !selectedColors.includes(p.color)) return false;
      if (
        selectedOccasions.length > 0 &&
        !selectedOccasions.some((occ) => p.occasions.includes(occ))
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'new') return Number(Boolean(b.isNew)) - Number(Boolean(a.isNew));
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)) || b.reviewCount - a.reviewCount;
    });
  }, [activeCategory, queryParam, maxPrice, selectedFabrics, selectedColors, selectedOccasions, sort]);

  const meta = CATEGORY_META[activeCategory] ?? CATEGORY_META.all;

  return (
    <div className="container-vb pt-6 pb-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--muted)] flex items-center gap-2 mb-5">
        <Link to="/" className="hover:text-[var(--brand)]">
          Home
        </Link>
        <span>/</span>
        <span className="text-[var(--ink)] font-medium">
          {queryParam ? `Search: "${queryParam}"` : meta.title}
        </span>
      </nav>

      {/* Collection Banner Card */}
      <section className="relative rounded-[24px] overflow-hidden bg-[var(--cream)] border border-[var(--soft-line)] min-h-[210px] sm:min-h-[240px] flex items-end p-4 sm:p-6">
        <img
          src="/images/hero-2.jpg"
          alt={meta.title}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="relative z-10 w-full max-w-[660px] rounded-[18px] bg-white/88 backdrop-blur-md p-5 sm:p-7 border border-white/70 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-serif-ed text-[34px] sm:text-[46px] font-medium leading-[1.05] text-[var(--ink)]">
              {queryParam ? `Results for “${queryParam}”` : meta.title}
            </h1>
            <span
              role="status"
              aria-live="polite"
              className="text-[13px] font-semibold text-[var(--brand)] tabular-nums"
            >
              {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>
          <p className="mt-2 text-[14.5px] text-[var(--muted)] leading-relaxed">{meta.subtitle}</p>
          <SocialProofBar
            onOpenReviews={() => setIsReviewDrawerOpen(true)}
            className="mt-4 !justify-start"
          />
        </div>
      </section>

      {/* Compact Reels Strip */}
      <WatchAndBuyStrip compact />

      {/* Category Pill Bar */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6 border-b border-[var(--line)]">
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.slug;
          return (
            <Link
              key={tab.slug}
              to={tab.to}
              className={`h-10 px-5 rounded-full text-[14px] font-medium inline-flex items-center shrink-0 border transition-colors ${
                isActive
                  ? 'bg-[var(--brand)] text-[var(--on-dark)] border-[var(--brand)]'
                  : 'bg-white text-[var(--ink)] border-[var(--line)] hover:border-[var(--brand)]'
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Main Catalog Split: 260px Sidebar + Product Grid */}
      <div className="flex items-start gap-8">
        <FilterSidebar
          minPriceCeiling={minPriceCeiling}
          maxPriceCeiling={maxPriceCeiling}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          selectedFabrics={selectedFabrics}
          onToggleFabric={(f) => toggleItem(selectedFabrics, f, setSelectedFabrics)}
          selectedColors={selectedColors}
          onToggleColor={(c) => toggleItem(selectedColors, c, setSelectedColors)}
          selectedOccasions={selectedOccasions}
          onToggleOccasion={(o) => toggleItem(selectedOccasions, o, setSelectedOccasions)}
          onClearAll={clearAll}
          hasActiveFilters={hasActiveFilters}
        />

        <div className="flex-1 min-w-0">
          {/* Toolbar: Mobile Filters Trigger + Active Chips + Sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 h-10 px-4 rounded-full border border-[var(--line)] bg-white text-[14px] font-medium text-[var(--ink)]"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
              </button>

              {queryParam && (
                <button
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.delete('q');
                    setSearchParams(next);
                  }}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[var(--tint)] text-[var(--brand)] text-[12.5px] font-medium"
                >
                  <span>Search: {queryParam}</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <label htmlFor="catalog-sort" className="text-[13px] text-[var(--muted)] whitespace-nowrap">
                Sort
              </label>
              <div className="relative">
                <select
                  id="catalog-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="appearance-none h-10 pl-4 pr-9 rounded-full border border-[var(--line)] bg-white text-[13.5px] font-medium text-[var(--ink)] focus:outline-none focus:border-[var(--brand)] cursor-pointer transition-colors"
                >
                  <option value="pop">Featured</option>
                  <option value="new">Newest</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)]"
                  strokeWidth={1.8}
                />
              </div>
            </div>
          </div>

          {/* Grid or Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="soft-card p-10 text-center space-y-4">
              <p className="font-serif-ed text-[26px] text-[var(--ink)]">
                {hasActiveFilters
                  ? 'No pieces match these filters.'
                  : `${meta.title} — new edit arriving soon.`}
              </p>
              <p className="text-[14.5px] text-[var(--muted)] max-w-md mx-auto">
                {hasActiveFilters
                  ? 'Try removing a filter or two, or explore our curated Madurai & Kanchipuram sarees.'
                  : 'Leave your email and we will notify you the moment this small-batch edit drops.'}
              </p>
              {!hasActiveFilters && (
                notifySubmitted ? (
                  <p className="text-[14px] font-medium text-[var(--ok)]">
                    You’re on the list—we’ll notify you as soon as {meta.title.toLowerCase()} drop.
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!notifyEmail.trim()) return;
                      setNotifySubmitted(true);
                      setNotifyEmail('');
                    }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-2.5 max-w-md mx-auto pt-1"
                  >
                    <input
                      type="email"
                      required
                      value={notifyEmail}
                      onChange={(e) => setNotifyEmail(e.target.value)}
                      placeholder="Enter your email"
                      aria-label="Email for new edit notifications"
                      className="w-full sm:flex-1 h-11 px-4 rounded-full border border-[var(--line)] bg-white text-[14px] text-[var(--ink)] focus:outline-none focus:border-[var(--brand)]"
                    />
                    <button
                      type="submit"
                      className="w-full sm:w-auto h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold hover:bg-[var(--brand-hover)] transition-colors whitespace-nowrap"
                    >
                      Notify me when the new edit drops
                    </button>
                  </form>
                )
              )}
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="h-11 px-6 rounded-full border border-[var(--line)] bg-white text-[14px] font-semibold text-[var(--ink)]"
                  >
                    Clear filters
                  </button>
                )}
                <Link
                  to="/shop/sarees"
                  className="inline-flex items-center h-11 px-6 rounded-full border border-[var(--line)] bg-white text-[var(--ink)] text-[14px] font-semibold hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
                >
                  Browse Sarees
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts
                  .slice((pageParam - 1) * 24, pageParam * 24)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
              {filteredProducts.length > 24 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={pageParam <= 1}
                    onClick={() => {
                      const next = new URLSearchParams(searchParams);
                      next.set('page', String(pageParam - 1));
                      setSearchParams(next);
                    }}
                    className="h-10 px-5 rounded-full border border-[var(--line)] bg-white text-[13.5px] font-semibold disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="text-[13.5px] text-[var(--muted)] tabular-nums">
                    Page {pageParam} of {Math.ceil(filteredProducts.length / 24)}
                  </span>
                  <button
                    type="button"
                    disabled={pageParam >= Math.ceil(filteredProducts.length / 24)}
                    onClick={() => {
                      const next = new URLSearchParams(searchParams);
                      next.set('page', String(pageParam + 1));
                      setSearchParams(next);
                    }}
                    className="h-10 px-5 rounded-full border border-[var(--line)] bg-white text-[13.5px] font-semibold disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <MobileFilterSheet
        open={isMobileFiltersOpen}
        onClose={() => setIsMobileFiltersOpen(false)}
        resultCount={filteredProducts.length}
        minPriceCeiling={minPriceCeiling}
        maxPriceCeiling={maxPriceCeiling}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        selectedFabrics={selectedFabrics}
        onToggleFabric={(f) => toggleItem(selectedFabrics, f, setSelectedFabrics)}
        selectedColors={selectedColors}
        onToggleColor={(c) => toggleItem(selectedColors, c, setSelectedColors)}
        selectedOccasions={selectedOccasions}
        onToggleOccasion={(o) => toggleItem(selectedOccasions, o, setSelectedOccasions)}
        onClearAll={clearAll}
        hasActiveFilters={hasActiveFilters}
      />

      <ReviewDrawer
        isOpen={isReviewDrawerOpen}
        onClose={() => setIsReviewDrawerOpen(false)}
      />
      <JsonLdSchema products={filteredProducts} />
    </div>
  );
};
