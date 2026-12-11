import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BadgePercent,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Flame,
  Flower2,
  Gift,
  MessageCircle,
  Package,
  ShieldCheck,
  ShieldPlus,
  ShoppingBag,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PWAInstallButton } from '../components/PWAInstallBanner';
import { useStore } from '../context/StoreContext';
import type { BenefitCategory } from '../types';
import {
  buildAdminWhatsAppUrl,
  filterAndSortProducts,
  formatRupiah,
  generateProductSvgDataUri,
} from '../utils/commerce';

const BENEFIT_CATEGORIES: {
  id: BenefitCategory;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'Populer', label: 'Populer', icon: Zap },
  { id: 'Paket Mitra', label: 'Paket Mitra', icon: Package },
  { id: 'Oleh-Oleh', label: 'Oleh-Oleh', icon: ShoppingBag },
  { id: 'Souvenir', label: 'Souvenir', icon: Gift },
  { id: 'Stamina', label: 'Stamina', icon: Flame },
  { id: 'Kewanitaan', label: 'Kewanitaan', icon: Flower2 },
  { id: 'Pegal Linu', label: 'Pegal Linu', icon: Activity },
  { id: 'Pelangsing', label: 'Pelangsing', icon: Sparkles },
  { id: 'Imunitas', label: 'Imunitas', icon: ShieldPlus },
];

export const HomePage: React.FC = () => {
  const {
    products,
    heroBanners,
    selectedCategory,
    setSelectedCategory,
    wishlistIds,
    openProductDetail,
    addToCart,
    toggleWishlist,
    navigateTo,
    faqs,
    coupons,
    storeSettings,
    currentAffiliate,
    setIsAffiliateModalOpen,
    preferredCouponCode,
    setPreferredCouponCode,
    setIsCartDrawerOpen,
    showToast,
  } = useStore();

  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? 'faq-1');
  const [isCouponMenuOpen, setIsCouponMenuOpen] = useState(false);
  const [copiedCouponCode, setCopiedCouponCode] = useState<string>('');
  const [wholesaleTab, setWholesaleTab] = useState<
    'all' | 'jamu' | 'oleholeh-souvenir'
  >('all');

  const activeCoupons = useMemo(
    () => coupons.filter((c) => c.active),
    [coupons]
  );

  const handleCopyCoupon = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // ignore clipboard fallback
    }
    setCopiedCouponCode(code);
    showToast(`Kode voucer ${code} berhasil disalin!`);
    window.setTimeout(() => setCopiedCouponCode(''), 1800);
  };

  const handleUseCoupon = (code: string) => {
    setPreferredCouponCode(code);
    setIsCouponMenuOpen(false);
    setIsCartDrawerOpen(true);
    showToast(`Voucer ${code} siap digunakan di keranjang!`);
  };

  // Auto-advance hero banner carousel every 6 seconds
  useEffect(() => {
    if (heroBanners.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [heroBanners.length]);

  const currentBanner = heroBanners[activeSlide] ?? heroBanners[0];

  const featuredBannerProduct = useMemo(
    () =>
      products.find((p) => p.id === currentBanner?.featuredProductId) ??
      products[0],
    [products, currentBanner]
  );

  // Use admin-uploaded banner customImageUrl first, then product customImageUrl, then studio full-bleed SVG
  const heroImageUri = useMemo(() => {
    if (currentBanner?.customImageUrl) {
      return currentBanner.customImageUrl;
    }
    if (!featuredBannerProduct) return '';
    return (
      featuredBannerProduct.customImageUrl ||
      generateProductSvgDataUri({
        title: featuredBannerProduct.name,
        subtitle: featuredBannerProduct.subcategory,
        primaryColor: featuredBannerProduct.visualConfig.primaryColor,
        accentColor: featuredBannerProduct.visualConfig.accentColor,
        capColor: featuredBannerProduct.visualConfig.capColor,
        formType: featuredBannerProduct.visualConfig.formType,
        badgeLabel: featuredBannerProduct.visualConfig.badgeLabel,
      })
    );
  }, [currentBanner, featuredBannerProduct]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        category: selectedCategory,
        searchQuery: '',
        maxPrice: 0,
        sortBy: 'popular',
      }),
    [products, selectedCategory]
  );

  const olehOlehAndSouvenirProducts = useMemo(
    () =>
      products.filter(
        (p) => p.category === 'Oleh-Oleh' || p.category === 'Souvenir'
      ),
    [products]
  );

  const paketMitraProducts = useMemo(
    () => products.filter((p) => p.category === 'Paket Mitra'),
    [products]
  );

  const filteredPaketMitra = useMemo(() => {
    if (wholesaleTab === 'all') return paketMitraProducts;
    return paketMitraProducts.filter((p) => p.wholesaleGroup === wholesaleTab);
  }, [paketMitraProducts, wholesaleTab]);

  const jamuMitraCount = useMemo(
    () =>
      paketMitraProducts.filter((p) => p.wholesaleGroup === 'jamu').length,
    [paketMitraProducts]
  );

  const olehOlehMitraCount = useMemo(
    () =>
      paketMitraProducts.filter((p) => p.wholesaleGroup === 'oleholeh-souvenir')
        .length,
    [paketMitraProducts]
  );

  const whatsappMitraUrl = useMemo(() => {
    const msg = `Halo Admin *${storeSettings.storeName}*, saya tertarik bergabung menjadi *Mitra Reseller / Distributor Resmi Asli Madura* (Jamu Keraton, Oleh-Oleh Khas & Souvenir Hampers). Mohon info katalog harga grosir dan syarat kemitraannya.`;
    return buildAdminWhatsAppUrl(storeSettings.whatsappNumber, msg);
  }, [storeSettings]);

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 pt-3 pb-28 md:pb-16 space-y-6 sm:space-y-7">
      {/* Slim Promotional Announcement Strip */}
      {storeSettings.promoAnnouncement && (
        <div className="flex items-center justify-center sm:justify-start px-3.5 sm:px-4 py-2.5 rounded-2xl bg-[#E8F5EE] text-[#113628] text-xs">
          <p className="font-semibold truncate min-w-0 text-center sm:text-left">
            {storeSettings.promoAnnouncement}
          </p>
        </div>
      )}

      {/* 1. Full-Right Product Visual Hero Banner Carousel (rounded-[28px], edge-to-edge unobstructed right image, transparent glassmorphic Product Name & Price in left column with smooth 60fps motion) */}
      {currentBanner && (
        <section
          aria-label="Promo Utama Asli Madura"
          className="group relative rounded-[28px] bg-[#113628] text-white min-h-[295px] sm:min-h-[365px] lg:min-h-[405px] overflow-hidden shadow-lg shadow-[#113628]/15 flex flex-col justify-between"
        >
          {/* Full-Bleed Right-Side Product Visual Canvas (100% unobstructed product subject on the right) */}
          <div
            onClick={() =>
              featuredBannerProduct &&
              openProductDetail(featuredBannerProduct.id)
            }
            className="absolute inset-y-0 right-0 w-[52%] sm:w-[56%] lg:w-[56%] overflow-hidden cursor-pointer select-none"
          >
            {/* Full-bleed Hero Product / Admin Banner Image with smooth 60fps slide & subtle float */}
            <div
              key={`${currentBanner.id}-${activeSlide}`}
              className="relative w-full h-full animate-hero-slide"
            >
              <img
                src={heroImageUri}
                alt={featuredBannerProduct?.name ?? 'Asli Madura'}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 animate-hero-float"
              />
            </div>

            {/* Smooth Multi-Stop Horizontal Gradient Mask blending left forest green copy area into the full-right image */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 lg:w-48 bg-gradient-to-r from-[#113628] via-[#113628]/80 to-transparent"
            />
          </div>

          {/* Left Copy Column with Transparent Glassmorphic Product Name & Price Pill (Never Covers Right Product Image) */}
          <div className="relative z-10 p-4 sm:p-8 lg:p-10 max-w-[54%] sm:max-w-[52%] lg:max-w-[49%] space-y-2.5 sm:space-y-3.5 my-auto">
            <div
              key={`copy-${currentBanner.id}-${activeSlide}`}
              className="space-y-2 sm:space-y-3 animate-hero-slide"
            >
              <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-[#C89B3C]">
                {currentBanner.badgeText} · Terbesar &amp; Terpercaya
              </p>

              <h1 className="text-xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.08] tracking-tight text-balance drop-shadow-xs">
                <span className="block">{currentBanner.headlineLine1}</span>
                <span className="block text-[#A7F3D0]">
                  {currentBanner.headlineLine2}
                </span>
              </h1>

              <p className="text-[11px] sm:text-sm text-white/90 max-w-md leading-relaxed line-clamp-2">
                {currentBanner.subtitle}
              </p>

              {/* Transparent Glassmorphic Product Name & Price Showcase (Positioned cleanly in left editorial zone so right product image is 100% uncovered) */}
              {featuredBannerProduct && (
                <div
                  key={`featured-card-${currentBanner.id}-${activeSlide}`}
                  onClick={() => openProductDetail(featuredBannerProduct.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProductDetail(featuredBannerProduct.id);
                    }
                  }}
                  aria-label={`Lihat produk unggulan ${featuredBannerProduct.name} seharga ${formatRupiah(featuredBannerProduct.price)}`}
                  className="inline-flex flex-col gap-1.5 w-full max-w-[248px] sm:max-w-[335px] rounded-2xl bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/22 px-3 py-2 sm:px-4 sm:py-2.5 text-white shadow-lg shadow-black/10 hover:border-[#5CC489]/60 transition-all duration-300 cursor-pointer animate-hero-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[9px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#A7F3D0] truncate">
                      <Award className="w-3 h-3 text-[#C89B3C] shrink-0" />
                      <span className="truncate">
                        {featuredBannerProduct.name}
                      </span>
                    </span>
                    <span className="inline-block px-1.5 sm:px-2 py-0.5 rounded-full bg-white/12 border border-white/15 text-[9px] sm:text-[10px] font-extrabold text-[#C89B3C] whitespace-nowrap shrink-0">
                      Mitra -35%
                    </span>
                  </div>

                  <div className="flex items-end sm:items-center justify-between gap-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 min-w-0">
                      {featuredBannerProduct.originalPrice &&
                        featuredBannerProduct.originalPrice >
                          featuredBannerProduct.price && (
                          <span className="text-[10px] sm:text-xs text-white/60 line-through font-semibold tabular-nums whitespace-nowrap leading-none sm:order-2">
                            {formatRupiah(featuredBannerProduct.originalPrice)}
                          </span>
                        )}
                      <span className="text-sm sm:text-lg font-extrabold text-white tabular-nums tracking-tight whitespace-nowrap leading-tight sm:order-1">
                        {formatRupiah(featuredBannerProduct.price)}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-extrabold text-[#A7F3D0] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                      <span className="hidden sm:inline">Lihat Produk</span>
                      <span className="sm:hidden">Detail</span>
                      <ArrowRight className="w-3 h-3 text-[#5CC489]" />
                    </span>
                  </div>
                </div>
              )}

              <div className="pt-0.5 sm:pt-1.5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory(currentBanner.targetCategory);
                    const catalogEl =
                      document.getElementById('top-picks-section');
                    catalogEl?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="min-h-[44px] max-w-full px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-white text-[#113628] text-[11px] sm:text-sm font-extrabold shadow-md hover:bg-[#E8F5EE] transition-transform duration-200 active:scale-95 flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="truncate">{currentBanner.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2E8B57] shrink-0" />
                </button>

                {featuredBannerProduct && (
                  <button
                    type="button"
                    onClick={() => openProductDetail(featuredBannerProduct.id)}
                    className="inline-flex min-h-[44px] px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] sm:text-xs font-bold items-center gap-1.5 border border-white/25 backdrop-blur-md transition-colors cursor-pointer"
                  >
                    <span>Detail &amp; Paket Mitra</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom-Left Carousel Dots & Prev/Next Quick Controls (Positioned cleanly away from Bottom-Right Product Card) */}
          <div className="relative z-10 px-5 pb-4 sm:px-8 sm:pb-6 flex items-center gap-3 self-start">
            <div className="flex items-center gap-2">
              {heroBanners.map((banner, idx) => (
                <button
                  key={banner.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Slide promo ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeSlide === idx
                      ? 'w-7 bg-white shadow-xs'
                      : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>

            {heroBanners.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide(
                      (prev) =>
                        (prev - 1 + heroBanners.length) % heroBanners.length
                    )
                  }
                  aria-label="Slide sebelumnya"
                  className="w-8 h-8 rounded-full bg-[#113628]/75 hover:bg-[#113628] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev + 1) % heroBanners.length)
                  }
                  aria-label="Slide berikutnya"
                  className="w-8 h-8 rounded-full bg-[#113628]/75 hover:bg-[#113628] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. Kategori Manfaat, Oleh-Oleh, Souvenir & Voucer (Full Grid tanpa scroll samping di mobile: 2 baris x 5 kolom) */}
      <section aria-label="Filter Kategori Produk & Voucer Asli Madura">
        <div className="grid grid-cols-5 lg:grid-cols-10 gap-x-1.5 gap-y-3 sm:gap-x-3 sm:gap-y-3.5 py-1">
          {BENEFIT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className="group flex flex-col items-center gap-1.5 min-w-0 cursor-pointer focus:outline-none"
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-150 ${
                    isActive
                      ? 'bg-[#113628] text-white shadow-md scale-[1.02]'
                      : 'bg-white text-[#13221B] border border-slate-200/80 group-hover:bg-[#E8F5EE]'
                  }`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.8]" />
                </div>
                <span
                  className={`text-[10.5px] sm:text-xs font-bold tracking-tight text-center leading-tight max-w-full truncate ${
                    isActive ? 'text-[#113628]' : 'text-[#64748B]'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}

          {/* Voucer Promo ditempatkan menyatu di posisi kategori */}
          <button
            type="button"
            onClick={() => setIsCouponMenuOpen(true)}
            aria-label={`Buka Voucer Promo (${activeCoupons.length} aktif)`}
            className="group flex flex-col items-center gap-1.5 min-w-0 cursor-pointer focus:outline-none"
          >
            <div
              className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-150 ${
                isCouponMenuOpen
                  ? 'bg-[#113628] text-white shadow-md scale-[1.02]'
                  : 'bg-[#E8F5EE] text-[#113628] border border-[#2E8B57]/30 group-hover:bg-[#113628] group-hover:text-white'
              }`}
            >
              <BadgePercent className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.9]" />
              {activeCoupons.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2E8B57] text-white text-[10px] font-extrabold flex items-center justify-center shadow-xs tabular-nums">
                  {activeCoupons.length}
                </span>
              )}
            </div>
            <span
              className={`text-[10.5px] sm:text-xs font-bold tracking-tight text-center leading-tight max-w-full truncate ${
                isCouponMenuOpen ? 'text-[#113628]' : 'text-[#2E8B57]'
              }`}
            >
              Voucer
            </span>
          </button>
        </div>
      </section>

      {/* 3. Bagian "Pilihan Terbaik" + "Lihat Semua" (Redesigned Full-Image Product Cards Grid) */}
      <section id="top-picks-section" aria-labelledby="top-picks-heading">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2
              id="top-picks-heading"
              className="text-lg sm:text-xl font-extrabold text-[#13221B]"
            >
              Pilihan Terbaik{' '}
              {selectedCategory !== 'Populer' ? `· ${selectedCategory}` : ''}
            </h2>
            <p className="text-xs text-[#64748B]">
              Jamu Keraton, Oleh-Oleh Khas & Souvenir Eksklusif Asli Madura
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('search')}
            className="min-h-[44px] px-2 text-xs sm:text-sm font-bold text-[#113628] hover:text-[#2E8B57] flex items-center gap-1 cursor-pointer"
          >
            <span>Lihat Semua</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onSelect={openProductDetail}
              onAddToCart={(p) => addToCart(p)}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* 4. NEW HIGH-CONVERTING SECTION: Pusat Oleh-Oleh Khas & Souvenir Eksklusif Asli Madura */}
      {olehOlehAndSouvenirProducts.length > 0 && (
        <section
          aria-labelledby="souvenir-section-heading"
          className="rounded-[28px] bg-gradient-to-br from-[#E8F5EE] via-[#F2FAF6] to-white p-5 sm:p-7 border border-[#2E8B57]/25 space-y-5"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#113628] text-[#5CC489] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider max-w-full">
                <Gift className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
                <span className="truncate">
                  KOLEKSI AUFA IMILIYANA · BUAH TANGAN &amp; KADO MADURA
                </span>
              </div>
              <h2
                id="souvenir-section-heading"
                className="text-lg sm:text-2xl font-extrabold text-[#13221B]"
              >
                Oleh-Oleh Khas & Souvenir Asli Madura Paling Dicari
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] max-w-2xl">
                Lengkapi pesanan jamu Anda dengan kuliner khas kurasi Aufa
                Imiliyana:{' '}
                <strong>Kripik Tette Singkong Mentega</strong>,{' '}
                <strong>Petis Udang Super</strong>,{' '}
                <strong>Petis Ikan Tuna</strong>,{' '}
                <strong>Kacang Otok Pamekasan</strong>,{' '}
                <strong>Rengginang Lorjuk Prenduan</strong>, hingga kriya{' '}
                <strong>Batik Tulis Sekar Jagad Madura</strong> &{' '}
                <strong>Batik Motif Khas Pamekasan (Mo&apos;-Ramo&apos;)</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Oleh-Oleh');
                  const catalogEl =
                    document.getElementById('top-picks-section');
                  catalogEl?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[40px] px-4 py-2 rounded-full bg-white text-[#113628] border border-[#113628]/20 text-xs font-extrabold hover:bg-[#113628] hover:text-white transition-colors cursor-pointer"
              >
                Filter Oleh-Oleh
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Souvenir');
                  const catalogEl =
                    document.getElementById('top-picks-section');
                  catalogEl?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#113628] text-white text-xs font-extrabold hover:bg-[#1a4e3a] transition-colors cursor-pointer"
              >
                Filter Souvenir & Hampers
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {olehOlehAndSouvenirProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onSelect={openProductDetail}
                onAddToCart={(p) => addToCart(p)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4B. Etalase Khusus: 6 Paket Mitra & Partai Besar (3 Jamu + 3 Oleh-Oleh & Souvenir) */}
      {paketMitraProducts.length > 0 && (
        <section
          id="paket-mitra-section"
          aria-labelledby="paket-mitra-heading"
          className="rounded-[28px] bg-white p-5 sm:p-7 border border-[#113628]/15 shadow-xs space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2E8B57]">
                <Package className="w-4 h-4 shrink-0" />
                <span>KHUSUS RESELLER, AGEN &amp; PARTAI BESAR</span>
              </p>
              <h2
                id="paket-mitra-heading"
                className="text-lg sm:text-2xl font-extrabold text-[#13221B] tracking-tight"
              >
                Paket Mitra &amp; Partai Asli Madura Siap Jual
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] max-w-2xl leading-relaxed">
                Pilihan paket grosir paling dicari: 3 paket partai Jamu Keraton
                Madura dengan repeat order tinggi serta 3 paket partai Oleh-Oleh
                &amp; Souvenir Batik Pamekasan untuk reseller, toko pusat
                oleh-oleh, hingga hampers instansi.
              </p>
            </div>

            {/* Clean Segmented Tabs for 6 Paket Mitra */}
            <div
              role="tablist"
              aria-label="Filter jenis paket mitra"
              className="flex flex-wrap items-center gap-1.5 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={wholesaleTab === 'all'}
                onClick={() => setWholesaleTab('all')}
                className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  wholesaleTab === 'all'
                    ? 'bg-[#113628] text-white shadow-xs'
                    : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
                }`}
              >
                Semua Paket ({paketMitraProducts.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={wholesaleTab === 'jamu'}
                onClick={() => setWholesaleTab('jamu')}
                className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  wholesaleTab === 'jamu'
                    ? 'bg-[#113628] text-white shadow-xs'
                    : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
                }`}
              >
                Jamu Partai ({jamuMitraCount})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={wholesaleTab === 'oleholeh-souvenir'}
                onClick={() => setWholesaleTab('oleholeh-souvenir')}
                className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                  wholesaleTab === 'oleholeh-souvenir'
                    ? 'bg-[#113628] text-white shadow-xs'
                    : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
                }`}
              >
                Oleh-Oleh &amp; Souvenir ({olehOlehMitraCount})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
            {filteredPaketMitra.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onSelect={openProductDetail}
                onAddToCart={(p) => addToCart(p)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </section>
      )}

      {/* 5. Highlight Banner: Layanan Konsultasi Produk & Program Paket Mitra / Distributor */}
      <section
        aria-label="Konsultasi dan Program Kemitraan Asli Madura"
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch"
      >
        {/* Card 1: Konsultasi Produk & Hampers Asli Madura */}
        <article className="rounded-[28px] bg-[#113628] text-white p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-md shadow-[#113628]/10 min-w-0">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#5CC489]">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>KONSULTASI PRODUK &amp; HAMPERS ASLI MADURA</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold leading-snug tracking-tight text-white">
                Konsultasi Jamu, Rekomendasi Hampers &amp; Ulasan Pembeli
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Temukan panduan racikan jamu tradisional sesuai kebutuhan
                keluarga hingga kurasi hampers oleh-oleh dan souvenir batik khas
                Madura.
              </p>
            </div>

            <ul className="space-y-2 pt-1 text-xs text-white/85">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#5CC489] shrink-0 mt-0.5" />
                <span>
                  Rekomendasi tepat untuk kewanitaan, stamina, pegal linu &amp;
                  singset
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#5CC489] shrink-0 mt-0.5" />
                <span>
                  Kurasi paket oleh-oleh &amp; kado instansi berlogo khusus
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#5CC489] shrink-0 mt-0.5" />
                <span>
                  Dilengkapi ulasan asli pembeli &amp; aturan konsumsi harian
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-white/12 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigateTo('ai-herbalist')}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#5CC489] text-[#113628] text-xs font-extrabold hover:bg-[#4eb57b] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Mulai Konsultasi</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
            <PWAInstallButton compact />
          </div>
        </article>

        {/* Card 2: Paket Mitra Reseller & Distributor Resmi */}
        <article className="rounded-[28px] bg-gradient-to-br from-[#E8F5EE] via-[#F2FAF6] to-white text-[#13221B] p-6 sm:p-7 flex flex-col justify-between gap-6 border border-[#2E8B57]/25 shadow-xs min-w-0">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#2E8B57]">
              <Users className="w-4 h-4 shrink-0" />
              <span>PAKET MITRA RESELLER &amp; DISTRIBUTOR RESMI</span>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold leading-snug tracking-tight text-[#113628]">
                Peluang Usaha Asli Madura · Hemat Grosir hingga 35%
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Tersedia stok siap jual kategori Jamu Keraton, Oleh-Oleh Khas,
                dan Souvenir Batik Pamekasan dengan margin menguntungkan &amp;
                legalitas resmi.
              </p>
            </div>

            <ul className="space-y-2 pt-1 text-xs text-[#334155]">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
                <span>
                  3 Paket Partai Jamu (20–50 pcs) &amp; 3 Paket Oleh-Oleh /
                  Souvenir
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
                <span>
                  Pengiriman aman seluruh Indonesia via Kargo dari Pamekasan
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
                <span>
                  Bonus program Affiliate otomatis dengan komisi 10% per pesanan
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-[#2E8B57]/15 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setWholesaleTab('all');
                const sectionEl = document.getElementById(
                  'paket-mitra-section'
                );
                sectionEl?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#113628] text-white text-xs font-extrabold hover:bg-[#1a4e3a] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Lihat 6 Paket Mitra</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#5CC489] shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => setIsAffiliateModalOpen(true)}
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-white text-[#113628] border border-[#113628]/20 text-xs font-extrabold hover:bg-[#E8F5EE] transition-colors cursor-pointer"
            >
              {currentAffiliate
                ? `Affiliate (${currentAffiliate.affiliateCode})`
                : 'Komisi Affiliate 10%'}
            </button>
            <a
              href={whatsappMitraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-full bg-white text-[#113628] border border-[#2E8B57]/30 text-xs font-extrabold hover:bg-[#E8F5EE] inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#2E8B57] shrink-0" />
              <span>Chat WA</span>
            </a>
          </div>
        </article>
      </section>


      {/* 7. FAQ E-E-A-T Asli Madura (Structured for Google AI Overviews & Schema.org FAQPage) */}
      <section
        aria-labelledby="faq-section-heading"
        className="rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2
              id="faq-section-heading"
              className="text-lg font-extrabold text-[#13221B]"
            >
              Tanya Jawab Seputar Asli Madura (FAQ)
            </h2>
            <p className="text-xs text-[#64748B]">
              Informasi resmi legalitas BPOM, pengiriman oleh-oleh & souvenir
              hampers, serta Paket Mitra
            </p>
          </div>
          <span className="text-xs font-bold text-[#2E8B57] flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Terverifikasi BPOM, P-IRT & Halal MUI</span>
          </span>
        </div>

        <div className="divide-y divide-slate-200/70">
          {faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-3">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[44px] flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-bold text-[#13221B]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#113628] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2 text-xs text-[#64748B] leading-relaxed pr-6">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Voucer Promo Modal (Beranda) */}
      {isCouponMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Voucer Promo Asli Madura"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={() => setIsCouponMenuOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-[1px]"
          />
          <div className="relative z-10 w-full max-w-lg max-h-[85vh] rounded-3xl bg-[#F9FCFA] border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-4 bg-white border-b border-slate-200/80 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] text-[#113628] flex items-center justify-center shrink-0">
                  <BadgePercent className="w-5 h-5 text-[#2E8B57]" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-extrabold text-[#13221B] truncate">
                    Voucer Promo
                  </h2>
                  <p className="text-[11px] text-[#64748B] truncate">
                    Salin kode lalu tempel di kolom voucer saat checkout
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCouponMenuOpen(false)}
                aria-label="Tutup voucer promo"
                className="min-h-[40px] min-w-[40px] rounded-full bg-[#F9FCFA] border border-slate-200 flex items-center justify-center text-[#13221B] hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 overflow-y-auto space-y-3">
              {activeCoupons.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center text-xs text-[#64748B]">
                  Belum ada voucer promo aktif saat ini.
                </div>
              ) : (
                activeCoupons.map((coupon) => {
                  const isCopied = copiedCouponCode === coupon.code;
                  const isPreferred =
                    preferredCouponCode.toUpperCase() ===
                    coupon.code.toUpperCase();
                  return (
                    <div
                      key={coupon.code}
                      className="rounded-2xl bg-white border border-slate-200/90 p-4 space-y-3 shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-1 rounded-lg bg-[#E8F5EE] border border-dashed border-[#2E8B57]/60 font-mono text-xs font-extrabold text-[#113628] tracking-wide">
                              {coupon.code}
                            </span>
                            {isPreferred && (
                              <span className="px-2 py-0.5 rounded-full bg-[#113628] text-[#5CC489] text-[10px] font-extrabold">
                                Dipilih
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-bold text-[#13221B] leading-snug">
                            {coupon.description}
                          </p>
                          <p className="text-[11px] text-[#64748B]">
                            Minimal belanja:{' '}
                            <strong className="text-[#13221B]">
                              {formatRupiah(coupon.minPurchase)}
                            </strong>
                          </p>
                        </div>

                        <span className="px-2.5 py-1 rounded-full bg-[#113628] text-white text-[11px] font-extrabold whitespace-nowrap shrink-0">
                          {coupon.discountPercent > 0 && coupon.freeShipping
                            ? `Diskon ${coupon.discountPercent}% + Gratis Ongkir`
                            : coupon.discountPercent > 0
                              ? `Diskon ${coupon.discountPercent}%`
                              : coupon.freeShipping
                                ? 'Gratis Ongkir'
                                : 'Promo Khusus'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleCopyCoupon(coupon.code)}
                          className="flex-1 min-h-[40px] px-3.5 rounded-full bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#2E8B57]" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#2E8B57]" />
                              <span>Salin Kode</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUseCoupon(coupon.code)}
                          className="flex-1 min-h-[40px] px-3.5 rounded-full bg-[#113628] hover:bg-[#1a4e3a] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>Pakai di Checkout</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#5CC489]" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
