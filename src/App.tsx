/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { AppErrorBoundary } from './components/AppErrorBoundary';
import { AutoFullscreenController } from './components/AutoFullscreenController';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { GoogleSignInTermsDialog } from './components/GoogleSignInTermsDialog';
import {
  MobileCurvedBottomNav,
  SideNavigationDrawer,
  TopHeader,
} from './components/NavigationChrome';
import { OfflineIndicator } from './components/PWAInstallBanner';
import { ScrollAssistant } from './components/ScrollAssistant';
import { StoreProvider, useStore } from './context/StoreContext';
import { AIHerbalistPage } from './pages/AIHerbalistPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import {
  JournalPage,
  OrdersTrackingPage,
  SearchCatalogPage,
  WishlistPage,
} from './pages/ShopSecondaryPages';
import { UserDashboardPage } from './pages/UserDashboardPage';
import type { ActivePage } from './types';
import { updatePageSeoAndSchema } from './utils/seoSchema';

const MainShell: React.FC = () => {
  const {
    activePage,
    navigateTo,
    products,
    selectedProductId,
    articles,
    faqs,
    storeSettings,
    toast,
  } = useStore();

  // Support URL query parameter deep linking (?view=journal, ?product=slug)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const viewParam = params.get('view') as ActivePage | null;
    const prodSlug = params.get('product');
    if (prodSlug) {
      const matched = products.find(
        (p) => p.slug === prodSlug || p.id === prodSlug
      );
      if (matched) {
        navigateTo('detail', matched.id);
        return;
      }
    }
    if (
      viewParam &&
      [
        'home',
        'detail',
        'search',
        'wishlist',
        'orders',
        'journal',
        'ai-herbalist',
        'admin',
        'account',
      ].includes(viewParam)
    ) {
      navigateTo(viewParam);
    }
  }, []);

  // Dynamically update SEO <title>, <meta name="description">, OpenGraph, and JSON-LD Schema.org
  useEffect(() => {
    const activeProduct =
      activePage === 'detail'
        ? products.find((p) => p.id === selectedProductId) ?? null
        : null;

    const activeArticle =
      activePage === 'journal' ? articles[0] ?? null : null;

    let pageTitle = `${storeSettings.storeName} – Pusat Produk Asli Madura (Jamu Keraton, Oleh-Oleh Khas & Souvenir)`;
    let pageDescription =
      'Toko online resmi Asli Madura di Kabupaten Pamekasan, Provinsi Jawa Timur. Pusat jamu tradisional keraton, oleh-oleh khas Madura, souvenir Batik Tulis & Royal Hampers, serta Paket Mitra & Distributor.';

    if (activePage === 'detail' && activeProduct) {
      pageTitle = `${activeProduct.name} – ${storeSettings.storeName}`;
      pageDescription = activeProduct.shortDescription;
    } else if (activePage === 'search') {
      pageTitle = `Cari Tahu – ${storeSettings.storeName}`;
    } else if (activePage === 'ai-herbalist') {
      pageTitle = `Konsultasi Jamu, Oleh-Oleh & Hampers – ${storeSettings.storeName}`;
    } else if (activePage === 'journal') {
      pageTitle = `Tahukah Kamu: Blog Jamu, Oleh-Oleh & Budaya Madura – ${storeSettings.storeName}`;
    } else if (activePage === 'orders') {
      pageTitle = `Lacak Pesanan & Riwayat Belanja – ${storeSettings.storeName}`;
    } else if (activePage === 'account') {
      pageTitle = `Dashboard Pengguna & Mitra Affiliate – ${storeSettings.storeName}`;
    } else if (activePage === 'admin') {
      pageTitle = `Panel Admin Toko – ${storeSettings.storeName}`;
    }

    updatePageSeoAndSchema({
      pageTitle,
      pageDescription,
      storeSettings,
      activeProduct,
      activeArticle,
      faqs,
    });
  }, [
    activePage,
    selectedProductId,
    products,
    articles,
    faqs,
    storeSettings,
  ]);

  return (
    <div className="min-h-[100dvh] min-h-[var(--app-dvh,100dvh)] w-full max-w-full overflow-x-clip flex flex-col bg-[#F9FCFA] text-[#13221B]">
      <AutoFullscreenController />
      <OfflineIndicator />
      <TopHeader />
      <SideNavigationDrawer />
      <CartCheckoutDrawer />
      <GoogleSignInTermsDialog />

      {/* Micro-Feedback Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 right-3 left-3 sm:left-auto sm:right-4 z-50 sm:max-w-sm rounded-2xl bg-[#113628] text-white px-4 py-3 shadow-xl border border-white/15 flex items-center gap-2.5 text-xs font-bold transition-transform"
        >
          <CheckCircle2 className="w-4 h-4 text-[#5CC489] shrink-0" />
          <span className="min-w-0 break-words">{toast.message}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-full overflow-x-clip">
        {activePage === 'home' && <HomePage />}
        {activePage === 'detail' && <ProductDetailPage />}
        {activePage === 'search' && <SearchCatalogPage />}
        {activePage === 'wishlist' && <WishlistPage />}
        {activePage === 'orders' && <OrdersTrackingPage />}
        {activePage === 'journal' && <JournalPage />}
        {activePage === 'ai-herbalist' && <AIHerbalistPage />}
        {activePage === 'account' && <UserDashboardPage />}
        {activePage === 'admin' && <AdminDashboardPage />}
      </main>

      {/* Clean Editorial Footer with Icon-Only Admin Button */}
      {activePage !== 'detail' && (
        <footer className="border-t border-slate-200/80 bg-white pt-8 pb-24 md:py-8 text-xs text-[#64748B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="font-extrabold text-[#113628]">
                Pusat Produk Asli Madura
              </p>
              <p className="mt-0.5">{storeSettings.address}</p>
            </div>
            <div className="flex items-center gap-5 font-semibold text-[#13221B]">
              <button
                type="button"
                onClick={() => navigateTo('journal')}
                className="hover:text-[#2E8B57] cursor-pointer"
              >
                Tahukah Kamu
              </button>
              <button
                type="button"
                onClick={() => navigateTo('ai-herbalist')}
                className="hover:text-[#2E8B57] cursor-pointer"
              >
                Konsultasi
              </button>
              <button
                type="button"
                onClick={() => navigateTo('admin')}
                title="Panel Admin Toko"
                aria-label="Panel Admin Toko"
                className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-transparent border-0 p-0 transition-colors active:scale-95 cursor-pointer ${
                  activePage === 'admin'
                    ? 'text-[#2E8B57]'
                    : 'text-[#113628]/75 hover:text-[#113628]'
                }`}
              >
                <ShieldCheck className="w-5 h-5" />
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Floating Transparent Scroll-Down Indicator & Smooth Back-to-Top Button */}
      <ScrollAssistant />

      {/* Mobile Curved Notch Bottom Navigation Bar */}
      <MobileCurvedBottomNav />
    </div>
  );
};

export default function App() {
  return (
    <AppErrorBoundary>
      <StoreProvider>
        <MainShell />
      </StoreProvider>
    </AppErrorBoundary>
  );
}
