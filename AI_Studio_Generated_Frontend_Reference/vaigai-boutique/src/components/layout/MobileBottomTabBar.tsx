import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useUI } from '../../context/UIContext';

export const MobileBottomTabBar: React.FC = () => {
  const { totalCount, openDrawer } = useCart();
  const { openMobileMenu, openSearch } = useUI();
  const location = useLocation();

  // On PDP, the dedicated PdpStickyBar takes the bottom slot cleanly
  if (location.pathname.startsWith('/product/')) {
    return null;
  }

  return (
    <nav
      aria-label="Quick links"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-[var(--line)] h-[60px] px-2 grid grid-cols-5 items-center text-[11px] font-medium text-[var(--ink)]"
    >
      <button
        type="button"
        onClick={openMobileMenu}
        className="flex flex-col items-center justify-center gap-1 py-1 hover:text-[var(--brand)]"
      >
        <Menu className="w-[18px] h-[18px]" strokeWidth={1.6} />
        <span>Menu</span>
      </button>

      <Link
        to="/wishlist"
        className="flex flex-col items-center justify-center gap-1 py-1 hover:text-[var(--brand)]"
      >
        <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
        <span>Wishlist</span>
      </Link>

      <button
        type="button"
        onClick={openSearch}
        className="flex flex-col items-center justify-center gap-1 py-1 hover:text-[var(--brand)]"
      >
        <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
        <span>Search</span>
      </button>

      <Link
        to="/account"
        className="flex flex-col items-center justify-center gap-1 py-1 hover:text-[var(--brand)]"
      >
        <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
        <span>Account</span>
      </Link>

      <button
        type="button"
        onClick={openDrawer}
        className="relative flex flex-col items-center justify-center gap-1 py-1 hover:text-[var(--brand)]"
      >
        <span className="relative">
          <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
          {totalCount > 0 && (
            <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[var(--brand)] text-[var(--on-dark)] text-[10px] font-bold flex items-center justify-center tabular-nums">
              {totalCount}
            </span>
          )}
        </span>
        <span>Bag</span>
      </button>
    </nav>
  );
};
