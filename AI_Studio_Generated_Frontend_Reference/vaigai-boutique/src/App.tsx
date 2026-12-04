import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { UIProvider } from './context/UIContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { SiteHeader } from './components/layout/SiteHeader';
import { MobileNavDrawer } from './components/layout/MobileNavDrawer';
import { MobileBottomTabBar } from './components/layout/MobileBottomTabBar';
import { SiteFooter } from './components/layout/SiteFooter';
import { WhatsAppFab } from './components/layout/WhatsAppFab';
import { BackToTopButton } from './components/layout/BackToTopButton';
import { SearchOverlay } from './components/overlays/SearchOverlay';
import { CartDrawer } from './components/overlays/CartDrawer';
import { ReelPlayerModal } from './components/overlays/ReelPlayerModal';
import { SizeGuideModal } from './components/overlays/SizeGuideModal';
import { ToastViewport } from './components/overlays/ToastViewport';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes per senior-frontend route bundle optimization
const ShopPage = lazy(() => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
);
const BridalPage = lazy(() => import('./pages/BridalPage').then((m) => ({ default: m.BridalPage })));
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })),
);
const TrackOrderPage = lazy(() =>
  import('./pages/TrackOrderPage').then((m) => ({ default: m.TrackOrderPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const AccountPage = lazy(() =>
  import('./pages/AccountPage').then((m) => ({ default: m.AccountPage })),
);
const WishlistPage = lazy(() =>
  import('./pages/WishlistPage').then((m) => ({ default: m.WishlistPage })),
);
const PolicyPage = lazy(() =>
  import('./pages/PolicyPage').then((m) => ({ default: m.PolicyPage })),
);

const ScrollToTop: React.FC = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);
  return null;
};

const RouteFallback: React.FC = () => (
  <div className="container-vb py-24 text-center text-[15px] text-[var(--muted)]">
    Loading Vaigai Boutique…
  </div>
);

const StorefrontShell: React.FC = () => {
  const location = useLocation();
  const isCheckout = location.pathname === '/checkout';
  const isBridal = location.pathname === '/bridal';

  if (isCheckout) {
    return (
      <Suspense fallback={<RouteFallback />}>
        <CheckoutPage />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <AnnouncementBar />
      <SiteHeader dark={isBridal} />

      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/shop/:category" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/bridal" element={<BridalPage />} />
            <Route path="/track" element={<TrackOrderPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/login" element={<AccountPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/policy/:slug" element={<PolicyPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>

      <SiteFooter />
      <WhatsAppFab />
      <BackToTopButton />
      <MobileBottomTabBar />
      <MobileNavDrawer />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <UIProvider>
        <WishlistProvider>
          <CartProvider>
            <ScrollToTop />
            <StorefrontShell />
            <SearchOverlay />
            <CartDrawer />
            <ReelPlayerModal />
            <SizeGuideModal />
            <ToastViewport />
          </CartProvider>
        </WishlistProvider>
      </UIProvider>
    </BrowserRouter>
  );
}

export default App;
