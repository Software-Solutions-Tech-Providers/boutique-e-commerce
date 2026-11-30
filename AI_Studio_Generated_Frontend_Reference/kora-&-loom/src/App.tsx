import { lazy, Suspense, useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BoutiqueCartDrawer } from './components/boutique/BoutiqueCartDrawer';
import { BoutiqueHeader } from './components/boutique/BoutiqueHeader';
import { BoutiqueMobileBottomBar } from './components/boutique/BoutiqueMobileBottomBar';
import { BoutiqueSupportChatbot } from './components/boutique/BoutiqueSupportChatbot';
import { BoutiqueUtilityModals } from './components/boutique/BoutiqueUtilityModals';
import { Footer } from './components/layout/Footer';
import { BrowseAbandonmentStrip } from './components/retention/BrowseAbandonmentStrip';
import { AuthProvider } from './context/AuthContext';
import { BoutiqueCartProvider } from './context/BoutiqueCartContext';
import { LanguageProvider } from './context/LanguageContext';
import { StoreProvider } from './context/StoreContext';
import { ToastProvider } from './context/ToastContext';
import { BoutiqueHomePage } from './pages/BoutiqueHomePage';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const CollectionPage = lazy(() => import('./pages/CollectionPage').then((m) => ({ default: m.CollectionPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const CampaignPage = lazy(() => import('./pages/CampaignPage').then((m) => ({ default: m.CampaignPage })));
const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const OffersPage = lazy(() => import('./pages/OffersPage').then((m) => ({ default: m.OffersPage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const OrderConfirmationPage = lazy(() =>
  import('./pages/OrderConfirmationPage').then((m) => ({ default: m.OrderConfirmationPage }))
);
const AccountPage = lazy(() => import('./pages/AccountPage').then((m) => ({ default: m.AccountPage })));
const WishlistPage = lazy(() => import('./pages/WishlistPage').then((m) => ({ default: m.WishlistPage })));
const SupportPage = lazy(() => import('./pages/SupportPage').then((m) => ({ default: m.SupportPage })));

function ScrollToTop() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    const scrollTarget = (state as { scrollTo?: string } | null)?.scrollTo;
    if (scrollTarget) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, state]);
  return null;
}

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-[#FAF9F6] text-sm text-[#57534E]">
      Loading Kora &amp; Loom...
    </div>
  );
}

function MainLayout() {
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#FCF9F4] pb-12 text-[#231712] md:pb-0">
      <BoutiqueHeader
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
      />

      <main className="flex-1">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/classic" element={<HomePage />} />
            <Route path="/collections" element={<CollectionPage />} />
            <Route path="/collections/:slug" element={<CollectionPage />} />
            <Route path="/product/:id" element={<ProductDetailPage />} />
            <Route path="/campaign/diwali" element={<CampaignPage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation/:id" element={<OrderConfirmationPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer onOpenAccount={() => setAccountOpen(true)} />
      <BrowseAbandonmentStrip />
      <BoutiqueSupportChatbot />

      <BoutiqueMobileBottomBar
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <BoutiqueCartDrawer />
      <BoutiqueUtilityModals
        wishlistOpen={wishlistOpen}
        onCloseWishlist={() => setWishlistOpen(false)}
        accountOpen={accountOpen}
        onCloseAccount={() => setAccountOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <AuthProvider>
          <StoreProvider>
            <LanguageProvider>
              <BoutiqueCartProvider>
                <ScrollToTop />
                <Routes>
                  <Route path="/" element={<BoutiqueHomePage />} />
                  <Route path="*" element={<MainLayout />} />
                </Routes>
              </BoutiqueCartProvider>
            </LanguageProvider>
          </StoreProvider>
        </AuthProvider>
      </ToastProvider>
    </HashRouter>
  );
}
