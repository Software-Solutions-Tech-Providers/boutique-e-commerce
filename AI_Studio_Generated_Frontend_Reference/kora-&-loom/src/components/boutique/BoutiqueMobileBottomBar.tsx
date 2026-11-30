import { Grid, Heart, Home, ShoppingBag, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useBoutiqueCart } from '../../context/BoutiqueCartContext';
import { useLanguage } from '../../context/LanguageContext';

interface BoutiqueMobileBottomBarProps {
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
}

export function BoutiqueMobileBottomBar({ onOpenWishlist, onOpenAccount }: BoutiqueMobileBottomBarProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { cartCount, wishlistIds, openCart } = useBoutiqueCart();
  const { t } = useLanguage();

  const isHomePage = pathname === '/';
  const isCollections = pathname.startsWith('/collections');
  const isWishlistPage = pathname === '/wishlist';
  const isAccountPage = pathname === '/account';

  const handleHomeClick = () => {
    if (isHomePage) {
      const el = document.getElementById('top');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    navigate('/');
  };

  const handleWeavesClick = () => {
    if (isHomePage) {
      const el = document.getElementById('shop-by-category');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/collections');
  };

  return (
    <nav
      aria-label="Mobile quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid min-h-12 pb-[env(safe-area-inset-bottom)] grid-cols-5 items-center border-t border-[#E6DDD0] bg-[#FCF9F4]/95 backdrop-blur-md md:hidden"
    >
      <button
        type="button"
        onClick={handleHomeClick}
        className={`flex h-12 w-full flex-col items-center justify-center gap-0.5 text-[10px] active:text-[#7C1D26] cursor-pointer ${
          isHomePage ? 'font-bold text-[#7C1D26]' : 'font-medium text-[#231712]'
        }`}
      >
        <Home className="h-4 w-4" />
        <span className="truncate max-w-full px-1">{t.home}</span>
      </button>

      <button
        type="button"
        onClick={handleWeavesClick}
        className={`flex h-12 w-full flex-col items-center justify-center gap-0.5 text-[10px] active:text-[#7C1D26] cursor-pointer ${
          isCollections ? 'font-bold text-[#7C1D26]' : 'font-medium text-[#231712]'
        }`}
      >
        <Grid className="h-4 w-4" />
        <span className="truncate max-w-full px-1">{t.weaves}</span>
      </button>

      <button
        type="button"
        onClick={onOpenWishlist}
        aria-label={`${t.wishlist} (${wishlistIds.length})`}
        className={`relative flex h-12 w-full flex-col items-center justify-center gap-0.5 text-[10px] active:text-[#7C1D26] cursor-pointer ${
          isWishlistPage ? 'font-bold text-[#7C1D26]' : 'font-medium text-[#231712]'
        }`}
      >
        <Heart className="h-4 w-4" />
        <span className="tabular-nums truncate max-w-full px-1">
          {t.wishlist} ({wishlistIds.length})
        </span>
      </button>

      <button
        type="button"
        onClick={onOpenAccount}
        className={`flex h-12 w-full flex-col items-center justify-center gap-0.5 text-[10px] active:text-[#7C1D26] cursor-pointer ${
          isAccountPage ? 'font-bold text-[#7C1D26]' : 'font-medium text-[#231712]'
        }`}
      >
        <User className="h-4 w-4" />
        <span className="truncate max-w-full px-1">{t.account}</span>
      </button>

      <button
        type="button"
        onClick={openCart}
        className="flex h-12 w-full flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-[#7C1D26] cursor-pointer"
      >
        <ShoppingBag className="h-4 w-4" />
        <span className="tabular-nums truncate max-w-full px-1">
          {t.bag} ({cartCount})
        </span>
      </button>
    </nav>
  );
}
