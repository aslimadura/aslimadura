import React from 'react';
import {
  BookOpen,
  Heart,
  Home,
  Menu,
  PackageCheck,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { ActivePage } from '../types';
import { PWAInstallButton } from './PWAInstallBanner';

export const TopHeader: React.FC = () => {
  const {
    activePage,
    navigateTo,
    cart,
    setIsCartDrawerOpen,
    setIsSideMenuOpen,
    cartBounceTick,
    currentAffiliate,
    hasAcceptedTerms,
    setIsGoogleLoginPromptOpen,
    loginWithGoogle,
    isAuthLoading,
  } = useStore();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleGoogleHeaderClick = () => {
    if (currentAffiliate) {
      navigateTo('account');
      return;
    }
    if (hasAcceptedTerms) {
      void loginWithGoogle();
    } else {
      setIsGoogleLoginPromptOpen(true);
    }
  };

  const navItems: { id: ActivePage; label: string }[] = [
    { id: 'home', label: 'Katalog' },
    { id: 'search', label: 'Cari Tahu' },
    { id: 'ai-herbalist', label: 'Konsultasi' },
    { id: 'orders', label: 'Pesanan' },
  ];

  return (
    <header
      className={`sticky top-0 z-30 bg-[#F9FCFA]/95 backdrop-blur-md border-b border-slate-200/70 ${
        activePage === 'detail' ? 'hidden md:block' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Mobile Menu Trigger + Single-Line Brand Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsSideMenuOpen(true)}
            aria-label="Buka menu navigasi"
            className="md:hidden min-h-[44px] min-w-[44px] w-11 h-11 rounded-2xl bg-white shadow-xs border border-slate-200/70 flex items-center justify-center text-[#13221B] active:scale-95 transition-transform"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-[15px] sm:text-base md:text-lg font-extrabold tracking-tight text-[#113628] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Asli Madura
          </button>
        </div>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#64748B]"
        >
          {navItems.map((item) => {
            const isActive =
              activePage === item.id ||
              (item.id === 'home' && activePage === 'detail');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                  isActive
                    ? 'text-[#113628] border-[#113628]'
                    : 'border-transparent hover:text-[#13221B]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Clean Direct Google Sign-In Icon + Cart Action */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Clean Direct Google Sign-In / Account Icon */}
          <button
            type="button"
            disabled={isAuthLoading}
            onClick={handleGoogleHeaderClick}
            title={
              currentAffiliate
                ? `Akun ${currentAffiliate.displayName} (Buka Dashboard)`
                : 'Masuk dengan Akun Google'
            }
            aria-label={
              currentAffiliate
                ? `Buka Halaman Akun ${currentAffiliate.displayName}`
                : 'Masuk dengan Akun Google'
            }
            className={`relative min-h-[44px] min-w-[44px] w-11 h-11 rounded-full flex items-center justify-center transition-transform active:scale-95 shrink-0 cursor-pointer ${
              currentAffiliate
                ? 'hover:bg-[#E8F5EE]'
                : 'bg-transparent hover:bg-slate-200/50'
            }`}
          >
            {currentAffiliate?.photoURL ? (
              <img
                src={currentAffiliate.photoURL}
                alt={currentAffiliate.displayName}
                className="w-7 h-7 rounded-full object-cover ring-2 ring-[#2E8B57]/40"
              />
            ) : (
              /* Clean Official 4-Color Google G Icon */
              <svg
                className={`w-[22px] h-[22px] shrink-0 ${isAuthLoading ? 'opacity-50' : ''}`}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.74-.06-1.46-.19-2.17H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.07Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
            )}
            {currentAffiliate && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#2E8B57] ring-2 ring-[#F9FCFA]"
              />
            )}
          </button>

          {/* Icon-Only Cart Button with Badge */}
          <button
            key={cartBounceTick}
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label={`Buka keranjang belanja (${totalItems} item)`}
            className={`relative min-h-[44px] min-w-[44px] w-11 h-11 rounded-full bg-[#113628] text-white flex items-center justify-center shadow-sm hover:bg-[#1a4c39] transition-transform active:scale-95 shrink-0 cursor-pointer ${
              cartBounceTick > 0 ? 'animate-cart-bounce' : ''
            }`}
          >
            <ShoppingBag className="w-5 h-5 text-[#5CC489]" />
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#2E8B57] border-2 border-[#F9FCFA] text-white text-[10px] font-extrabold flex items-center justify-center tabular-nums shadow-xs">
              {totalItems}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

/**
 * Curved Notch Bottom Navigation Dock for Mobile (< 768px)
 * Adopts the exact reference layout:
 * - Rounded dark forest green dock (#113628) with SVG center concave notch
 * - Floating circular Emerald Mint button (#2E8B57 -> #5CC489) in the center notch
 * - Left pair: Beranda & Cari | Right pair: Favorit & Pesanan
 */
export const MobileCurvedBottomNav: React.FC = () => {
  const {
    activePage,
    navigateTo,
    cart,
    wishlistIds,
    setIsCartDrawerOpen,
    cartBounceTick,
  } = useStore();

  // Hide on Product Detail page (which has its own sticky Add-to-Cart action bar)
  if (activePage === 'detail') {
    return null;
  }

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav
      aria-label="Navigasi Bawah Mobile"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 px-3 pb-2 pt-3 pointer-events-none"
    >
      <div className="relative max-w-md mx-auto h-16 pointer-events-auto">
        {/* Floating Center Emerald Mint Cart Button seated inside the SVG notch */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
          <button
            key={cartBounceTick}
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label={`Keranjang Belanja (${totalCartItems} produk)`}
            className={`w-14 h-14 rounded-full bg-gradient-to-tr from-[#2E8B57] to-[#5CC489] text-white shadow-lg shadow-[#113628]/35 border-4 border-[#F9FCFA] flex items-center justify-center relative transition-transform active:scale-90 ${
              cartBounceTick > 0 ? 'animate-cart-bounce' : ''
            }`}
          >
            <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#C89B3C] text-white text-[11px] font-extrabold flex items-center justify-center tabular-nums shadow">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>

        {/* SVG Curved Notch Background Bar (#113628) */}
        <svg
          viewBox="0 0 400 68"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full drop-shadow-xl"
        >
          <path
            d="M 28 0 L 142 0 C 158 0 164 38 200 38 C 236 38 242 0 258 0 L 372 0 C 387.5 0 400 12.5 400 28 L 400 44 C 400 57.2 389.2 68 376 68 L 24 68 C 10.8 68 0 57.2 0 44 L 0 28 C 0 12.5 12.5 0 28 0 Z"
            fill="#113628"
          />
        </svg>

        {/* 4 Dock Icon Buttons Flanking the Center Notch */}
        <div className="relative z-10 h-full grid grid-cols-5 items-center px-2">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            aria-label="Beranda"
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activePage === 'home'
                ? 'text-[#5CC489]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">Beranda</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('search')}
            aria-label="Cari Tahu"
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activePage === 'search'
                ? 'text-[#5CC489]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Search className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5 whitespace-nowrap">
              Cari Tahu
            </span>
          </button>

          {/* Center spacer for the notched floating cart button */}
          <div aria-hidden="true" />

          <button
            type="button"
            onClick={() => navigateTo('wishlist')}
            aria-label="Daftar Favorit"
            className={`min-h-[44px] relative flex flex-col items-center justify-center transition-colors ${
              activePage === 'wishlist'
                ? 'text-[#5CC489]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <Heart className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">
              Favorit{wishlistIds.length > 0 ? ` (${wishlistIds.length})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('orders')}
            aria-label="Lacak Pesanan & Akun"
            className={`min-h-[44px] flex flex-col items-center justify-center transition-colors ${
              activePage === 'orders' ||
              activePage === 'account' ||
              activePage === 'admin'
                ? 'text-[#5CC489]'
                : 'text-white/70 hover:text-white'
            }`}
          >
            <PackageCheck className="w-5 h-5" />
            <span className="text-[10px] font-semibold mt-0.5">Pesanan</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export const SideNavigationDrawer: React.FC = () => {
  const {
    isSideMenuOpen,
    setIsSideMenuOpen,
    activePage,
    navigateTo,
    storeSettings,
    currentAffiliate,
  } = useStore();

  if (!isSideMenuOpen) return null;

  const menuLinks: {
    id: ActivePage;
    label: string;
    subtitle: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'home',
      label: 'Beranda & Katalog Jamu',
      subtitle: 'Pilihan terbaik warisan keraton Madura',
      icon: <Home className="w-5 h-5" />,
    },
    {
      id: 'search',
      label: 'Cari Tahu',
      subtitle: 'Filter katalog & 12 artikel pilihan Asli Madura',
      icon: <Search className="w-5 h-5" />,
    },
    {
      id: 'ai-herbalist',
      label: 'Konsultasi Produk & Hampers',
      subtitle: 'Panduan pilih produk, hampers & paket mitra',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      id: 'journal',
      label: 'Tahukah Kamu (Blog Herbal)',
      subtitle: 'Artikel pilihan jamu, kuliner & budaya Madura',
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      id: 'orders',
      label: 'Lacak Pesanan & Beli Lagi',
      subtitle: 'Cek status resi & riwayat belanja',
      icon: <PackageCheck className="w-5 h-5" />,
    },
    {
      id: 'wishlist',
      label: 'Daftar Jamu Favorit',
      subtitle: 'Simpanan produk pilihan Anda',
      icon: <Heart className="w-5 h-5" />,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu Samping Jamu Asli Madura"
      className="fixed inset-0 z-50 flex"
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsSideMenuOpen(false)}
        className="fixed inset-0 bg-black/50 transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-80 max-w-[86vw] bg-[#F9FCFA] h-full shadow-2xl flex flex-col justify-between overflow-y-auto p-5">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
            <div>
              <p className="text-base font-extrabold text-[#113628]">
                {storeSettings.storeName}
              </p>
              <p className="text-xs text-[#64748B]">
                Produk Asli Madura Terbesar &amp; Terpercaya
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsSideMenuOpen(false)}
              aria-label="Tutup menu samping"
              className="min-h-[44px] min-w-[44px] rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#13221B]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="my-4 space-y-2.5">
            <PWAInstallButton />

            <button
              type="button"
              onClick={() => {
                setIsSideMenuOpen(false);
                navigateTo('account');
              }}
              className="w-full p-3.5 rounded-2xl bg-[#E8F5EE] hover:bg-[#d7ede1] border border-[#2E8B57]/30 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[#113628] truncate">
                  {currentAffiliate
                    ? `Dashboard Akun: ${currentAffiliate.affiliateCode}`
                    : 'Halaman Akun Google & Affiliate'}
                </p>
                <p className="text-[11px] text-[#2E8B57] font-semibold truncate">
                  {currentAffiliate
                    ? `Komisi Siap Cair: Rp ${currentAffiliate.pendingCommission.toLocaleString('id-ID')}`
                    : 'Belanja cepat, review pesanan & komisi 10%'}
                </p>
              </div>
              <Sparkles className="w-4 h-4 text-[#2E8B57] shrink-0" />
            </button>
          </div>

          <div className="space-y-1.5">
            {menuLinks.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full text-left p-3 rounded-2xl flex items-center gap-3.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#113628] text-white'
                      : 'hover:bg-[#E8F5EE] text-[#13221B]'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-[#2E8B57] text-white'
                        : 'bg-[#E8F5EE] text-[#113628]'
                    }`}
                  >
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold truncate">{item.label}</p>
                    <p
                      className={`text-[11px] truncate ${
                        isActive ? 'text-white/75' : 'text-[#64748B]'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 mt-6 border-t border-slate-200/80 text-[11px] text-[#64748B]">
          <p className="font-semibold text-[#13221B]">
            Pusat Produk Asli Madura
          </p>
          <p className="mt-0.5">{storeSettings.address}</p>
        </div>
      </aside>
    </div>
  );
};
