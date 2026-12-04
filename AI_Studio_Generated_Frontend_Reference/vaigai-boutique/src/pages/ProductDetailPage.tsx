import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Banknote,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  Scissors,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { checkIndianPincode, type PincodeEstimate } from '../data/pincodes';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useUI } from '../context/UIContext';
import { ProductCard } from '../components/catalog/ProductCard';
import { ProductReviewsSection } from '../components/product/ProductReviewsSection';
import { ProductImageViewer } from '../components/product/ProductImageViewer';
import { SafeImage } from '../components/common/SafeImage';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug),
    [slug],
  );

  if (!product) {
    return (
      <div className="container-vb py-20 max-w-lg text-center">
        <div className="soft-card p-8 sm:p-10 bg-white space-y-4">
          <h1 className="font-serif-ed text-[32px] font-medium text-[var(--ink)]">
            Weave not found
          </h1>
          <p className="text-[14.5px] text-[var(--muted)]">
            This piece may have sold out or moved to a new collection.
          </p>
          <Link
            to="/shop/sarees"
            className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold"
          >
            Browse sarees
          </Link>
        </div>
      </div>
    );
  }

  return <ProductDetailContent key={product.id} product={product} />;
};

const ProductDetailContent: React.FC<{ product: (typeof PRODUCTS)[number] }> = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isSaved, toggleSave, recordView, recentlyViewedIds } = useWishlist();
  const { showToast } = useUI();

  const [qty, setQty] = useState(1);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<'details' | 'care' | 'shipping' | null>('details');
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<PincodeEstimate | { error: string } | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const mainCtaRef = useRef<HTMLDivElement>(null);
  const mobileGalleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    recordView(product.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    const el = mainCtaRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [product.id]);

  const saved = isSaved(product.id);
  const savings = Math.max(0, product.mrp - product.price);

  const similarProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) => Number(b.fabric === product.fabric) - Number(a.fabric === product.fabric))
        .slice(0, 6),
    [product.id, product.fabric],
  );

  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .filter((id) => id !== product.id)
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 4),
    [recentlyViewedIds, product.id],
  );

  const handleAddToBag = () => {
    addToCart(product, qty, true);
    showToast(`Added ${qty} × ${product.name} to bag`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, qty, false);
    navigate('/checkout');
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied to clipboard', 'success');
    } catch {
      showToast('Share link ready in address bar', 'info');
    }
  };

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPincodeResult(checkIndianPincode(pincode));
  };

  const handleMobileScroll = () => {
    const el = mobileGalleryRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveSlide(Math.min(product.images.length - 1, Math.max(0, idx)));
  };

  return (
    <div className="container-vb pt-6 pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--muted)] flex flex-wrap items-center gap-2 mb-6">
        <Link to="/" className="hover:text-[var(--brand)]">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop/sarees" className="hover:text-[var(--brand)]">
          Sarees
        </Link>
        <span>/</span>
        <span className="text-[var(--ink)] font-medium truncate">{product.name}</span>
      </nav>

      {/* Main 2-Column PDP Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Gallery: Swipe carousel on mobile, stacked portraits on desktop */}
        <div className="lg:col-span-7">
          {/* Mobile Swipe Gallery */}
          <div className="lg:hidden">
            <div
              ref={mobileGalleryRef}
              onScroll={handleMobileScroll}
              className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar rounded-[20px] bg-[var(--cream)] border border-[var(--soft-line)]"
            >
              {product.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setViewerIndex(i)}
                  aria-label={`Open ${product.name} image ${i + 1} in viewer`}
                  className="w-full shrink-0 snap-center aspect-[3/4] cursor-zoom-in"
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 flex justify-center gap-2">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`View image ${i + 1}`}
                    onClick={() =>
                      mobileGalleryRef.current?.scrollTo({
                        left: i * (mobileGalleryRef.current?.clientWidth ?? 0),
                        behavior: 'smooth',
                      })
                    }
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeSlide === i ? 'w-5 bg-[var(--brand)]' : 'bg-[var(--line)]'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Desktop Stacked Portrait Gallery */}
          <div className="hidden lg:grid gap-5">
            {product.images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setViewerIndex(i)}
                aria-label={`Open ${product.name} image ${i + 1} in viewer`}
                className="aspect-[3/4] rounded-[24px] overflow-hidden bg-[var(--cream)] border border-[var(--soft-line)] cursor-zoom-in"
              >
                <img
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Sticky Buy Box */}
        <div className="lg:col-span-5 lg:sticky lg:top-[92px] space-y-5">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.18em] text-[var(--gold)] uppercase">
              {product.fabric}
            </p>
            <h1 className="mt-1.5 font-serif-ed text-[30px] sm:text-[40px] font-medium leading-[1.12] text-[var(--ink)] [overflow-wrap:anywhere]">
              {product.name}
            </h1>
            <p className="mt-2 text-[13px] text-[var(--muted)]">SKU: {product.sku}</p>

            {product.isNew && (
              <span className="mt-3 inline-flex items-center h-[26px] px-3 rounded-full bg-[var(--tint)] border border-[var(--tint-line)] text-[var(--brand)] text-[12px] font-semibold">
                New
              </span>
            )}
          </div>

          {/* Price Cluster */}
          <div className="tabular-nums">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[28px] font-semibold text-[var(--ok)]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {savings > 0 && (
                <>
                  <span className="text-[14px] text-[var(--soft)]">
                    MRP <s>₹{product.mrp.toLocaleString('en-IN')}</s>
                  </span>
                  <span className="inline-flex items-center h-[24px] px-2 rounded-[6px] bg-[var(--ok)] text-white text-[12px] font-bold">
                    Save ₹{savings.toLocaleString('en-IN')}
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-[13px] text-[var(--muted)]">Price includes GST.</p>
          </div>

          <p className="text-[15px] leading-[1.65] text-[var(--ink)]">{product.shortDescription}</p>

          {/* Quantity Card */}
          <div className="soft-card rounded-full px-5 py-2.5 flex items-center justify-between bg-white">
            <span className="text-[14px] font-semibold text-[var(--ink)]">Quantity</span>
            <div className="inline-flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center disabled:opacity-35 hover:border-[var(--brand)]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span aria-live="polite" className="w-5 text-center text-[15px] font-medium tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full border border-[var(--line)] flex items-center justify-center hover:border-[var(--brand)]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Primary CTAs */}
          <div ref={mainCtaRef} className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 h-[52px] rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[15px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[var(--brand-hover)] transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to bag</span>
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 h-[52px] rounded-full border border-[var(--ink)]/30 bg-white text-[var(--ink)] text-[15px] font-semibold hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors"
            >
              Buy now
            </button>
            <button
              type="button"
              onClick={() => {
                const added = toggleSave(product.id);
                showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
              }}
              aria-label="Save to wishlist"
              aria-pressed={saved}
              className={`w-[52px] h-[52px] rounded-full border border-[var(--line)] bg-white flex items-center justify-center shrink-0 transition-colors ${
                saved ? 'text-[var(--brand)] border-[var(--brand)]' : 'text-[var(--ink)]'
              }`}
            >
              <Heart className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* 4 Micro Trust Pillars + Share */}
          <div className="grid grid-cols-2 gap-3 text-[13px] text-[var(--ink)] pt-2">
            <div className="flex items-center gap-2">
              <Banknote className="w-4 h-4 text-[var(--brand)] shrink-0" />
              <span>COD available</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[var(--brand)] shrink-0" />
              <span>Free shipping ₹1,499+</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-[var(--brand)] shrink-0" />
              <span>7-day size exchange</span>
            </div>
            <div className="flex items-center gap-2">
              <Scissors className="w-4 h-4 text-[var(--brand)] shrink-0" />
              <span>Blouse stitching help</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--brand)] hover:underline"
          >
            <Share2 className="w-4 h-4" />
            <span>Share this weave</span>
          </button>

          {/* Specification Card */}
          <div className="soft-card p-5 space-y-2.5 text-[14px]">
            <div className="flex justify-between gap-4">
              <span className="text-[var(--muted)]">Fabric</span>
              <span className="font-medium text-[var(--ink)] text-right">{product.fabric}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[var(--muted)]">Colour</span>
              <span className="font-medium text-[var(--ink)] text-right">{product.color}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[var(--muted)]">Suitable for</span>
              <span className="font-medium text-[var(--ink)] text-right">
                {product.occasions.join(', ')}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[var(--muted)]">Length</span>
              <span className="font-medium text-[var(--ink)] text-right">{product.lengthMeters}</span>
            </div>
          </div>

          {/* Pincode Checker */}
          <div className="soft-card p-5 space-y-3">
            <label htmlFor="pincode-input" className="block text-[14px] font-semibold text-[var(--ink)]">
              Check delivery to your pincode
            </label>
            <form onSubmit={handlePincodeSubmit} className="flex gap-2">
              <input
                id="pincode-input"
                type="text"
                maxLength={6}
                inputMode="numeric"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="e.g. 625001 or 600089"
                className="flex-1 h-11 px-4 rounded-full border border-[var(--line)] bg-white text-[14px] focus:outline-none focus:border-[var(--brand)] tabular-nums"
              />
              <button
                type="submit"
                className="h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
              >
                Check
              </button>
            </form>

            {pincodeResult && 'error' in pincodeResult && (
              <p className="text-[13px] text-[var(--danger)]">{pincodeResult.error}</p>
            )}
            {pincodeResult && 'etaText' in pincodeResult && (
              <div className="pt-2 space-y-1 text-[13px] text-[var(--ink)]">
                <p className="font-semibold text-[var(--ok)] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{pincodeResult.etaText}</span>
                </p>
                <p className="text-[var(--muted)]">{pincodeResult.codNote}</p>
                <p className="text-[var(--muted)]">{pincodeResult.exchangeNote}</p>
              </div>
            )}
          </div>

          {/* Accordions */}
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {[
              {
                id: 'details' as const,
                title: 'Product details',
                items: product.details,
              },
              {
                id: 'care' as const,
                title: 'Fabric and care',
                items: product.careInstructions,
              },
              {
                id: 'shipping' as const,
                title: 'Shipping and exchange',
                items: [
                  'Dispatched within 1–2 working days from our Madurai & Chennai studio.',
                  'Free shipping above ₹1,499; ₹79 standard shipping below threshold.',
                  '7-day size or drape exchange with complimentary reverse pickup.',
                ],
              },
            ].map((section) => {
              const isOpen = openAccordion === section.id;
              return (
                <div key={section.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenAccordion(isOpen ? null : section.id)}
                    className="w-full py-4 flex items-center justify-between text-left text-[15px] font-semibold text-[var(--ink)]"
                  >
                    <span>{section.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="pb-4 space-y-1.5 text-[14px] text-[var(--muted)] list-disc pl-5">
                      {section.items.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Similar Pieces Mini Strip */}
          <div className="pt-2">
            <h2 className="font-serif-ed text-[22px] font-medium text-[var(--ink)] mb-3">
              Similar pieces
            </h2>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {similarProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="w-[120px] shrink-0 group"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full aspect-[3/4] rounded-[12px] object-cover object-top border border-[var(--soft-line)]"
                  />
                  <p className="mt-1.5 font-serif-ed text-[13.5px] font-medium text-[var(--ink)] line-clamp-2 group-hover:text-[var(--brand)]">
                    {item.name}
                  </p>
                  <p className="text-[12.5px] font-semibold text-[var(--ok)] tabular-nums">
                    ₹{item.price.toLocaleString('en-IN')}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <ProductReviewsSection
        productName={product.name}
        rating={product.rating}
        reviewCount={product.reviewCount}
      />

      {/* Recently Viewed Grid */}
      {recentlyViewed.length > 0 && (
        <section className="mt-16 pt-10 border-t border-[var(--line)]">
          <h2 className="font-serif-ed text-[32px] font-medium text-[var(--ink)] mb-6">
            Recently viewed
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {recentlyViewed.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Quick-Add Bottom Bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-[var(--line)] px-4 py-3 shadow-lg">
          <div className="container-vb flex items-center justify-between gap-3 px-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="hidden sm:block w-11 h-12 rounded-[8px] overflow-hidden shrink-0">
                <SafeImage
                  src={product.images[0]}
                  alt=""
                  compact
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="hidden sm:block font-serif-ed text-[17px] font-medium text-[var(--ink)] truncate">
                  {product.name}
                </p>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="text-[16px] font-semibold text-[var(--ok)]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {savings > 0 && (
                    <span className="inline-flex items-center h-5 px-1.5 rounded bg-[var(--ok)] text-white text-[11px] font-bold whitespace-nowrap">
                      Save ₹{savings.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const added = toggleSave(product.id);
                  showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
                }}
                aria-label="Save to wishlist"
                className={`w-11 h-11 rounded-full border border-[var(--line)] flex items-center justify-center ${
                  saved ? 'text-[var(--brand)] border-[var(--brand)]' : 'text-[var(--ink)]'
                }`}
              >
                <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                onClick={handleAddToBag}
                className="h-11 px-6 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold hover:bg-[var(--brand-hover)] transition-colors"
              >
                Add to bag
              </button>
            </div>
          </div>
        </div>
      )}
      <ProductImageViewer
        images={product.images}
        productName={product.name}
        activeIndex={viewerIndex}
        onClose={() => setViewerIndex(null)}
        onChangeIndex={setViewerIndex}
      />
    </div>
  );
};
