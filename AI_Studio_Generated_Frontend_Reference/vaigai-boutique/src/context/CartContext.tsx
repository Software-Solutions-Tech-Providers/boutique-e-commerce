import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product } from '../types/storefront';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  couponCode: string | null;
  totalCount: number;
  subtotal: number;
  bundleDiscount: number;
  couponDiscount: number;
  activeDiscount: number;
  activeDiscountLabel: string | null;
  shippingFee: number;
  freeShippingThreshold: number;
  amountToFreeShipping: number;
  total: number;
  gstIncluded: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, qty?: number, openDrawerOnAdd?: boolean) => void;
  updateQty: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'vaigai_boutique_bag_v1';
const COUPON_KEY = 'vaigai_boutique_coupon_v1';
const FREE_SHIPPING_THRESHOLD = 1499;
const SHIPPING_FEE = 79;

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (entry): entry is CartItem =>
          Boolean(entry) &&
          typeof entry === 'object' &&
          typeof (entry as CartItem).quantity === 'number' &&
          (entry as CartItem).quantity > 0 &&
          Boolean((entry as CartItem).product?.id),
      );
    } catch {
      return [];
    }
  });

  const [couponCode, setCouponCode] = useState<string | null>(() => {
    try {
      return localStorage.getItem(COUPON_KEY);
    } catch {
      return null;
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    try {
      if (couponCode) {
        localStorage.setItem(COUPON_KEY, couponCode);
      } else {
        localStorage.removeItem(COUPON_KEY);
      }
    } catch {
      // ignore
    }
  }, [couponCode]);

  const addToCart = (product: Product, qty = 1, openDrawerOnAdd = true) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.product.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.product.id === product.id
            ? { ...entry, quantity: Math.min(10, entry.quantity + qty) }
            : entry,
        );
      }
      return [...prev, { product, quantity: Math.max(1, qty) }];
    });
    if (openDrawerOnAdd) {
      setIsDrawerOpen(true);
    }
  };

  const updateQty = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.product.id !== productId));
  };

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code first' };
    }
    if (normalized === 'VAIGAI10' || normalized === 'AAROMALEY10') {
      setCouponCode('VAIGAI10');
      return { ok: true, message: 'VAIGAI10 applied — 10% off your order' };
    }
    return { ok: false, message: `Code "${normalized}" is not valid. Try VAIGAI10.` };
  };

  const removeCoupon = () => setCouponCode(null);
  const clearCart = () => {
    setItems([]);
    setCouponCode(null);
  };

  const derived = useMemo(() => {
    const totalCount = items.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

    // Tiered multi-buy: Buy 2 save 5%, Buy 3+ save 10%
    let bundleRate = 0;
    if (totalCount >= 3) bundleRate = 0.1;
    else if (totalCount === 2) bundleRate = 0.05;
    const bundleDiscount = Math.round(subtotal * bundleRate);

    // VAIGAI10 coupon (10%) replaces bundle discount instead of stacking
    const couponDiscount = couponCode ? Math.round(subtotal * 0.1) : 0;

    let activeDiscount = bundleDiscount;
    let activeDiscountLabel: string | null =
      bundleRate > 0 ? `Multi-buy (${Math.round(bundleRate * 100)}% off)` : null;

    if (couponCode && couponDiscount >= bundleDiscount) {
      activeDiscount = couponDiscount;
      activeDiscountLabel = `Coupon (${couponCode})`;
    }

    const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = Math.max(0, subtotal - activeDiscount + shippingFee);
    const gstIncluded = Math.round((total * 5) / 105);

    return {
      totalCount,
      subtotal,
      bundleDiscount,
      couponDiscount,
      activeDiscount,
      activeDiscountLabel,
      shippingFee,
      amountToFreeShipping,
      total,
      gstIncluded,
    };
  }, [items, couponCode]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        couponCode,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        ...derived,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQty,
        removeItem,
        applyCoupon,
        removeCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
