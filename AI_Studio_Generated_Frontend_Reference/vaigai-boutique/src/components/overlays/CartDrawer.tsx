import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShieldCheck, Tag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';
import { PRODUCTS } from '../../data/products';
import { SafeImage } from '../common/SafeImage';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    totalCount,
    subtotal,
    activeDiscount,
    activeDiscountLabel,
    shippingFee,
    freeShippingThreshold,
    amountToFreeShipping,
    total,
    couponCode,
    addToCart,
    updateQty,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const { showToast } = useUI();
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState('');
  const [mounted, setMounted] = useState(isDrawerOpen);
  const [prevOpen, setPrevOpen] = useState(isDrawerOpen);

  if (isDrawerOpen !== prevOpen) {
    setPrevOpen(isDrawerOpen);
    if (isDrawerOpen) {
      setMounted(true);
    }
  }

  useEffect(() => {
    if (isDrawerOpen || !mounted) return;
    const timer = window.setTimeout(() => setMounted(false), 240);
    return () => window.clearTimeout(timer);
  }, [isDrawerOpen, mounted]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDrawerOpen, closeDrawer]);

  const crossSells = useMemo(() => {
    const inBag = new Set(items.map((entry) => entry.product.id));
    return PRODUCTS.filter((p) => !inBag.has(p.id)).slice(0, 6);
  }, [items]);

  if (!mounted) return null;

  const state = isDrawerOpen ? 'open' : 'closing';
  const shippingPct = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const multiBuyNext =
    totalCount === 0
      ? 'Buy 2, save 5% · Buy 3+, save 10%'
      : totalCount === 1
        ? 'Add 1 more saree to unlock 5% multi-buy savings'
        : totalCount === 2
          ? '5% multi-buy unlocked · Add 1 more for 10% off'
          : '10% multi-buy savings unlocked!';

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(promoInput);
    showToast(res.message, res.ok ? 'success' : 'error');
    if (res.ok) setPromoInput('');
  };

  return (
    <div
      className={`fixed inset-0 z-[95] flex justify-end ${isDrawerOpen ? '' : 'pointer-events-none'}`}
      role="dialog"
      aria-modal="true"
      aria-label="Your bag"
      aria-hidden={!isDrawerOpen || undefined}
    >
      <div
        data-state={state}
        className="vb-backdrop fixed inset-0 bg-[#250A14]/45 backdrop-blur-[2px]"
        onClick={closeDrawer}
      />

      <aside
        data-state={state}
        onAnimationEnd={(e) => {
          if (!isDrawerOpen && e.target === e.currentTarget) setMounted(false);
        }}
        className="vb-drawer-right relative z-10 w-full max-w-[440px] h-full bg-white shadow-2xl flex flex-col"
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[var(--line)] flex items-center justify-between">
          <h2 className="font-serif-ed text-[24px] font-medium text-[var(--ink)]">
            Your bag <span className="text-[15px] font-sans-ui text-[var(--muted)]">({totalCount} {totalCount === 1 ? 'item' : 'items'})</span>
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--muted)] hover:bg-[var(--tint)] hover:text-[var(--ink)] press-tactile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping & Multi-buy Bars */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-[var(--bg)] border-b border-[var(--line)] space-y-2.5">
            <div>
              <div className="flex items-center justify-between text-[13px] mb-1.5">
                <span className="font-medium text-[var(--ink)]">
                  {amountToFreeShipping > 0
                    ? `Add ₹${amountToFreeShipping.toLocaleString('en-IN')} more for free shipping`
                    : "You've unlocked free shipping"}
                </span>
                <span className="text-[12px] font-semibold text-[var(--ok)] tabular-nums">
                  {shippingPct}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[var(--line)] overflow-hidden">
                <div
                  className="h-full w-full origin-left bg-[var(--ok)] transition-transform duration-[280ms] ease-[var(--ease-out)]"
                  style={{ transform: `scaleX(${shippingPct / 100})` }}
                />
              </div>
            </div>
            <p className="text-[12px] text-[var(--brand)] font-medium">{multiBuyNext}</p>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-14 space-y-4">
              <p className="font-serif-ed text-[24px] text-[var(--ink)]">Your bag is waiting.</p>
              <p className="text-[14px] text-[var(--muted)] max-w-xs mx-auto">
                Explore handwoven Kanchipuram silks, Madurai Sungudi cottons, and bridal keepsakes.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center h-11 px-7 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[14px] font-semibold hover:bg-[var(--brand-hover)] press-tactile"
              >
                Explore the collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--line)]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={closeDrawer}
                    className="w-20 h-[104px] rounded-[12px] overflow-hidden bg-[var(--cream)] shrink-0"
                  >
                    <SafeImage
                      src={product.images[0]}
                      alt={product.name}
                      compact
                      className="w-full h-full object-cover object-top"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeDrawer}
                          className="font-serif-ed text-[17px] font-medium text-[var(--ink)] leading-snug line-clamp-2 [overflow-wrap:anywhere] hover:text-[var(--brand)]"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[var(--soft)] hover:text-[var(--danger)] p-1 shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-[12px] text-[var(--muted)] mt-0.5 truncate">{product.fabric}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[var(--line)] rounded-full h-8 px-1.5">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-6 h-6 flex items-center justify-center text-[var(--ink)] hover:text-[var(--brand)]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="min-w-[28px] px-1 text-center text-[13px] font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="w-6 h-6 flex items-center justify-center text-[var(--ink)] hover:text-[var(--brand)]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="text-[15px] font-semibold text-[var(--ok)]">
                          ₹{(product.price * quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {/* Cross-sell Carousel */}
          {crossSells.length > 0 && (
            <div className="pt-2 border-t border-[var(--line)]">
              <p className="text-[13px] font-semibold text-[var(--ink)] mb-3">You may also love</p>
              <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {crossSells.map((prod) => (
                  <div
                    key={prod.id}
                    className="w-[126px] shrink-0 rounded-[14px] border border-[var(--line)] bg-[var(--bg)] p-2 flex flex-col justify-between"
                  >
                    <Link
                      to={`/product/${prod.slug}`}
                      onClick={closeDrawer}
                      className="block"
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-[128px] object-cover object-top rounded-[10px]"
                      />
                      <p className="mt-2 font-serif-ed text-[13px] font-medium text-[var(--ink)] line-clamp-2 leading-tight">
                        {prod.name}
                      </p>
                      <p className="mt-1 text-[12px] font-semibold text-[var(--ok)] tabular-nums">
                        ₹{prod.price.toLocaleString('en-IN')}{' '}
                        <s className="text-[var(--soft)] font-normal">
                          ₹{prod.mrp.toLocaleString('en-IN')}
                        </s>
                      </p>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(prod, 1, false);
                        showToast(`Added ${prod.name} to bag`, 'success');
                      }}
                      className="mt-2 h-8 w-full rounded-full border border-[var(--line)] bg-white text-[12px] font-semibold text-[var(--ink)] hover:bg-[var(--brand)] hover:text-[var(--on-dark)] hover:border-[var(--brand)] press-tactile"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Promo Code */}
          {items.length > 0 && (
            <div className="pt-2 border-t border-[var(--line)] space-y-2.5">
              {couponCode ? (
                <div className="flex items-center justify-between px-4 py-2.5 rounded-[12px] bg-[var(--tint)] border border-[var(--tint-line)] text-[13px]">
                  <span className="inline-flex items-center gap-2 font-medium text-[var(--brand)]">
                    <Tag className="w-4 h-4" />
                    <span>{couponCode} applied (10% off)</span>
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-[12px] font-semibold text-[var(--ink)] hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <>
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (try VAIGAI10)"
                      className="flex-1 h-10 px-4 rounded-full border border-dashed border-[var(--line)] bg-[var(--bg)] text-[13px] text-[var(--ink)] placeholder:text-[var(--soft)] focus:outline-none focus:border-[var(--brand)]"
                    />
                    <button
                      type="submit"
                      className="h-10 px-5 rounded-full border border-[var(--ink)]/25 text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--brand)] hover:text-[var(--on-dark)] hover:border-[var(--brand)] transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                  <button
                    type="button"
                    onClick={() => {
                      const res = applyCoupon('VAIGAI10');
                      showToast(res.message, 'success');
                    }}
                    className="text-[12px] text-[var(--muted)] hover:text-[var(--brand)] text-left"
                  >
                    New here? Tap to apply <strong className="text-[var(--brand)]">VAIGAI10</strong> for 10% off
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Sticky Checkout Summary Footer */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-[var(--line)] bg-[var(--bg)] space-y-3">
            <div className="space-y-1.5 text-[14px] tabular-nums">
              <div className="flex justify-between text-[var(--muted)]">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {activeDiscount > 0 && (
                <div className="flex justify-between text-[var(--ok)] font-medium">
                  <span>{activeDiscountLabel ?? 'Discount'}</span>
                  <span>− ₹{activeDiscount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--muted)]">
                <span>Shipping</span>
                <span className={shippingFee === 0 ? 'text-[var(--ok)] font-semibold' : ''}>
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-[16px] font-semibold text-[var(--ink)] pt-1 border-t border-[var(--line)]">
                <span>
                  Total <span className="text-[12px] font-normal text-[var(--muted)]">incl. GST</span>
                </span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <p className="text-[12px] text-center text-[var(--muted)]">
              Pay online and save ₹22 · Cash on delivery adds ₹40
            </p>

            <button
              type="button"
              onClick={() => {
                closeDrawer();
                navigate('/checkout');
              }}
              className="w-full h-[50px] rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[15px] font-semibold hover:bg-[var(--brand-hover)] press-tactile"
            >
              Checkout securely
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[12px] text-[var(--muted)]">
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--ok)]" />
              <span>Cash on delivery available across India</span>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
