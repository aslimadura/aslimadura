import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  Heart,
  MessageCircle,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ShippingCalculator } from '../components/ShippingCalculator';
import { useStore } from '../context/StoreContext';
import type { VariantFormType } from '../types';
import {
  buildAdminWhatsAppUrl,
  calculateAffiliateCommission,
  calculateUnitPrice,
  formatRupiah,
  generateProductSvgDataUri,
  getProductAffiliateConfig,
} from '../utils/commerce';

type DetailTab =
  | 'khasiat'
  | 'komposisi'
  | 'aturan'
  | 'factsheet'
  | 'ulasan';

export const ProductDetailPage: React.FC = () => {
  const {
    products,
    selectedProductId,
    navigateTo,
    addToCart,
    wishlistIds,
    toggleWishlist,
    showToast,
    storeSettings,
    currentAffiliate,
    setIsAffiliateModalOpen,
    shippingProfile,
    saveShippingProfile,
  } = useStore();

  const product = useMemo(
    () =>
      products.find((p) => p.id === selectedProductId) ?? products[0],
    [products, selectedProductId]
  );

  const [selectedVariant, setSelectedVariant] = useState<VariantFormType>(
    () => product.variants[0]?.name ?? 'Kapsul'
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    () => product.sizes[0]?.label ?? 'Isi 30'
  );
  const [activeTab, setActiveTab] = useState<DetailTab>('khasiat');
  const [reviewStarFilter, setReviewStarFilter] = useState<'all' | 5 | 4>('all');
  const [visibleReviewCount, setVisibleReviewCount] = useState<number>(12);

  // Keep variant, size & review pagination in sync when switching products or after admin edits
  useEffect(() => {
    if (!product.variants.some((v) => v.name === selectedVariant)) {
      setSelectedVariant(product.variants[0]?.name ?? 'Kapsul');
    }
    if (!product.sizes.some((s) => s.label === selectedSize)) {
      setSelectedSize(product.sizes[0]?.label ?? 'Isi 30');
    }
  }, [product, selectedVariant, selectedSize]);

  useEffect(() => {
    setReviewStarFilter('all');
    setVisibleReviewCount(12);
  }, [product.id]);

  const fiveStarWrittenCount = useMemo(
    () => product.reviews.filter((r) => r.rating >= 5).length,
    [product.reviews]
  );

  const fourStarWrittenCount = useMemo(
    () => product.reviews.filter((r) => r.rating === 4).length,
    [product.reviews]
  );

  const filteredReviews = useMemo(() => {
    if (reviewStarFilter === 5) {
      return product.reviews.filter((r) => r.rating >= 5);
    }
    if (reviewStarFilter === 4) {
      return product.reviews.filter((r) => r.rating === 4);
    }
    return product.reviews;
  }, [product.reviews, reviewStarFilter]);

  const visibleReviews = useMemo(
    () => filteredReviews.slice(0, visibleReviewCount),
    [filteredReviews, visibleReviewCount]
  );

  const estimatedFiveStarTotal = useMemo(() => {
    const ratio =
      product.reviews.length > 0
        ? fiveStarWrittenCount / product.reviews.length
        : 0.96;
    return Math.round(product.reviewCount * Math.max(0.92, ratio));
  }, [product.reviewCount, product.reviews.length, fiveStarWrittenCount]);

  const currentVariantObj =
    product.variants.find((v) => v.name === selectedVariant) ??
    product.variants[0];
  const currentSizeObj =
    product.sizes.find((s) => s.label === selectedSize) ?? product.sizes[0];

  const computedPrice = useMemo(
    () =>
      calculateUnitPrice(
        product.price,
        currentVariantObj?.priceDelta ?? 0,
        currentSizeObj?.priceMultiplier ?? 1
      ),
    [product.price, currentVariantObj, currentSizeObj]
  );

  const singleUnitBasePrice = useMemo(
    () =>
      calculateUnitPrice(
        product.price,
        currentVariantObj?.priceDelta ?? 0,
        1
      ),
    [product.price, currentVariantObj]
  );

  // Detect package item quantity for per-unit price & savings comparison
  const packageQuantity = useMemo(() => {
    const label = selectedSize.toLowerCase();
    if (label.includes('30 pcs') || label.includes('distributor')) return 30;
    if (label.includes('10 pcs') || label.includes('mitra')) return 10;
    if (label.includes('3 pcs') || label.includes('hemat')) return 3;
    return 1;
  }, [selectedSize]);

  const computedOriginalPrice = useMemo(() => {
    if (packageQuantity > 1) {
      return singleUnitBasePrice * packageQuantity;
    }
    if (product.originalPrice && product.originalPrice > product.price) {
      return calculateUnitPrice(
        product.originalPrice,
        currentVariantObj?.priceDelta ?? 0,
        currentSizeObj?.priceMultiplier ?? 1
      );
    }
    return 0;
  }, [
    packageQuantity,
    singleUnitBasePrice,
    product.originalPrice,
    product.price,
    currentVariantObj,
    currentSizeObj,
  ]);

  const savingsAmount = useMemo(
    () =>
      computedOriginalPrice > computedPrice
        ? computedOriginalPrice - computedPrice
        : 0,
    [computedOriginalPrice, computedPrice]
  );

  const savingsPercent = useMemo(
    () =>
      computedOriginalPrice > computedPrice
        ? Math.round((savingsAmount / computedOriginalPrice) * 100)
        : 0,
    [computedOriginalPrice, computedPrice, savingsAmount]
  );

  const perPcsPrice = useMemo(
    () => Math.round(computedPrice / packageQuantity),
    [computedPrice, packageQuantity]
  );

  const fallbackCommissionPercent =
    currentAffiliate?.commissionRatePercent ??
    storeSettings.affiliateCommissionPercent ??
    10;

  const productAffiliate = useMemo(
    () => getProductAffiliateConfig(product, fallbackCommissionPercent),
    [product, fallbackCommissionPercent]
  );

  const estimatedAffiliateCommission = useMemo(
    () =>
      productAffiliate.enabled
        ? calculateAffiliateCommission(
            computedPrice,
            productAffiliate.ratePercent
          )
        : 0,
    [computedPrice, productAffiliate]
  );

  // Detect Mitra & Distributor package options from admin-managed product.sizes
  const mitraSizeOption = useMemo(
    () =>
      product.sizes.find((s) =>
        s.label.toLowerCase().includes('mitra')
      ),
    [product.sizes]
  );

  const distributorSizeOption = useMemo(
    () =>
      product.sizes.find((s) =>
        s.label.toLowerCase().includes('distributor')
      ),
    [product.sizes]
  );

  const mitraPackagePrice = useMemo(
    () =>
      mitraSizeOption
        ? calculateUnitPrice(
            product.price,
            currentVariantObj?.priceDelta ?? 0,
            mitraSizeOption.priceMultiplier
          )
        : singleUnitBasePrice * 7.5,
    [product.price, currentVariantObj, mitraSizeOption, singleUnitBasePrice]
  );

  const distributorPackagePrice = useMemo(
    () =>
      distributorSizeOption
        ? calculateUnitPrice(
            product.price,
            currentVariantObj?.priceDelta ?? 0,
            distributorSizeOption.priceMultiplier
          )
        : singleUnitBasePrice * 19.5,
    [product.price, currentVariantObj, distributorSizeOption, singleUnitBasePrice]
  );

  const isWishlisted = wishlistIds.includes(product.id);

  const mainProductImage = useMemo(
    () =>
      product.customImageUrl ||
      generateProductSvgDataUri({
        title: product.name,
        subtitle: `${currentVariantObj?.name ?? 'Asli'} · ${currentSizeObj?.label ?? ''}`,
        primaryColor: product.visualConfig.primaryColor,
        accentColor:
          currentVariantObj?.accentHex ?? product.visualConfig.accentColor,
        capColor: product.visualConfig.capColor,
        formType:
          currentVariantObj?.formStyle ?? product.visualConfig.formType,
        badgeLabel: product.visualConfig.badgeLabel,
      }),
    [product, currentVariantObj, currentSizeObj]
  );

  const handleShare = async () => {
    const refQuery = currentAffiliate
      ? `&ref=${currentAffiliate.affiliateCode}`
      : '';
    const shareUrl = `${window.location.origin}/?product=${product.slug}${refQuery}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} – Asli Madura`,
          text: product.shortDescription,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled share
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Tautan produk berhasil disalin ke clipboard!', 'info');
    } catch {
      showToast(`Bagikan produk: ${product.name}`, 'info');
    }
  };

  const whatsappConsultUrl = useMemo(() => {
    const text = `Halo Admin *${storeSettings.storeName}*, saya ingin memesan / berkonsultasi mengenai produk *${product.name}* (Sediaan: ${currentVariantObj?.name}, Paket/Ukuran: ${currentSizeObj?.label} - ${formatRupiah(computedPrice)}). Apakah stok tersedia untuk pengiriman hari ini?`;
    return buildAdminWhatsAppUrl(storeSettings.whatsappNumber, text);
  }, [storeSettings, product, currentVariantObj, currentSizeObj, computedPrice]);

  const whatsappMitraOrderUrl = useMemo(() => {
    const text = `Halo Admin Kemitraan *${storeSettings.storeName}*, saya tertarik mengambil *Paket Mitra Reseller / Distributor* untuk produk *${product.name}* (Sediaan: ${currentVariantObj?.name}). Mohon informasi cara pemesanan grosir dan materi promosinya.`;
    return buildAdminWhatsAppUrl(storeSettings.whatsappNumber, text);
  }, [storeSettings, product, currentVariantObj]);

  return (
    <div className="min-h-screen bg-[#F9FCFA] pb-28 md:pb-16">
      <div className="max-w-5xl mx-auto md:py-6 md:px-6">
        <div className="bg-white md:rounded-[32px] md:shadow-sm md:border md:border-slate-200/80 overflow-hidden">
          {/* 1. Modern Full-Right Product Hero Header (#E2F3EA gradient blend + edge-to-edge right visual + 60fps motion) */}
          <div className="group relative bg-gradient-to-br from-[#E2F3EA] via-[#D8EFE3] to-[#C2E7D3] min-h-[295px] sm:min-h-[355px] overflow-hidden flex flex-col justify-between">
            {/* Full-Bleed Right Product Image Canvas (fills right 55% on mobile, 58% on desktop edge-to-edge) */}
            <div className="absolute inset-y-0 right-0 w-[55%] sm:w-[58%] overflow-hidden select-none">
              <div
                key={`${product.id}-${selectedVariant}`}
                className="relative w-full h-full animate-hero-slide"
              >
                <img
                  src={mainProductImage}
                  alt={`${product.name} - ${selectedVariant}`}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Smooth Multi-Stop Horizontal Gradient Mask blending left soft mint surface into full-right image */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 md:w-48 bg-gradient-to-r from-[#E2F3EA] via-[#E2F3EA]/90 to-transparent"
              />

              {/* Subtle Bottom Fade for Smooth Curve Sheet Transition */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#E2F3EA]/70 to-transparent"
              />
            </div>

            {/* Top Navigation Bar inside Hero: Back (<) & Share */}
            <div className="relative z-20 px-5 pt-5 sm:px-8 sm:pt-7 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                aria-label="Kembali ke katalog"
                className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-2xl bg-white/95 backdrop-blur-xs shadow-xs flex items-center justify-center text-[#13221B] hover:bg-white active:scale-95 transition-transform cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.2]" />
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Bagikan produk ini"
                  className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-2xl bg-white/95 backdrop-blur-xs shadow-xs flex items-center justify-center text-[#13221B] hover:bg-white active:scale-95 transition-transform cursor-pointer"
                >
                  <Share2 className="w-4 h-4 stroke-[2.2]" />
                </button>
              </div>
            </div>

            {/* 2. Left Editorial Product Identity Column */}
            <div className="relative z-10 px-5 pt-4 pb-12 sm:px-8 sm:pt-6 sm:pb-14 max-w-[58%] sm:max-w-[54%] my-auto space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#113628] text-white text-[10px] sm:text-xs font-extrabold tracking-wide uppercase shadow-2xs">
                <Award className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>{product.visualConfig.badgeLabel}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#13221B] tracking-tight leading-[1.12]">
                {product.name}
              </h1>

              <p className="text-xs sm:text-sm font-semibold text-[#2E8B57]">
                {product.subcategory}
              </p>

              <div className="pt-1 space-y-1 text-[11px] sm:text-xs text-[#113628] font-bold">
                <p className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2E8B57] shrink-0" />
                  <span>{product.bpomNumber} · Halal MUI</span>
                </p>
                <p className="text-[#64748B] font-semibold">
                  Sediaan: <strong className="text-[#13221B]">{selectedVariant}</strong> · Stok:{' '}
                  <strong className="text-[#113628]">{product.stock} pcs</strong>
                </p>
              </div>
            </div>
          </div>

          {/* 3. White Curved Information Sheet + Modern Professional Animated Price Showcase */}
          <div className="relative bg-white px-5 sm:px-8 pt-6 pb-8 rounded-t-[32px] -mt-6">
            {/* Redesigned Modern Professional Price Card with Smooth 60fps Motion */}
            <div
              key={`${product.id}-${selectedVariant}-${selectedSize}`}
              className="relative z-10 -mt-12 rounded-3xl bg-white/95 backdrop-blur-md border border-[#2E8B57]/25 shadow-[0_14px_34px_-12px_rgba(17,54,40,0.14)] p-4 sm:p-5 animate-hero-slide transition-all duration-300 ease-out hover:-translate-y-0.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                {/* Left Column: Active Tier Label, Dynamic Tabular Price, Original Strikethrough & Savings Badge */}
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#2E8B57] bg-[#E8F5EE] px-2.5 py-0.5 rounded-full">
                      <Tag className="w-3 h-3" />
                      <span>
                        Harga Resmi · {selectedVariant} ({selectedSize})
                      </span>
                    </span>

                    {savingsAmount > 0 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#113628] to-[#2E8B57] text-white text-[11px] font-extrabold tabular-nums shadow-2xs">
                        <Sparkles className="w-3 h-3 text-[#C89B3C]" />
                        <span>
                          Hemat {formatRupiah(savingsAmount)} (-{savingsPercent}
                          %)
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="text-2xl sm:text-4xl font-extrabold text-[#113628] tabular-nums tracking-tight">
                      {formatRupiah(computedPrice)}
                    </span>

                    {computedOriginalPrice > computedPrice && (
                      <span className="text-xs sm:text-sm text-slate-400 line-through font-bold tabular-nums">
                        {formatRupiah(computedOriginalPrice)}
                      </span>
                    )}

                    {packageQuantity > 1 && (
                      <span className="text-xs font-extrabold text-[#2E8B57] bg-[#F2FBF6] border border-[#2E8B57]/20 px-2.5 py-0.5 rounded-lg tabular-nums">
                        Setara {formatRupiah(perPcsPrice)} / pcs
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Column: Live Per-Product Affiliate Commission Preview (Only shown when affiliate is active on this product) */}
                {productAffiliate.enabled && (
                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between gap-2 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <button
                      type="button"
                      onClick={() => setIsAffiliateModalOpen(true)}
                      className="group/aff inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[#F9FCFA] hover:bg-[#E8F5EE] border border-slate-200/90 hover:border-[#2E8B57]/40 text-left transition-all active:scale-95 cursor-pointer"
                    >
                      <div className="w-7 h-7 rounded-xl bg-[#113628] text-[#5CC489] flex items-center justify-center shrink-0 transition-transform group-hover/aff:scale-105">
                        <TrendingUp className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <span className="block text-[10px] font-bold text-[#64748B] leading-tight">
                          Komisi Affiliate ({productAffiliate.ratePercent}%)
                        </span>
                        <span className="block text-xs font-extrabold text-[#2E8B57] tabular-nums">
                          +{formatRupiah(estimatedAffiliateCommission)} /
                          transaksi
                        </span>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Description Header + Green Stars & Review Count on Right */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <h2 className="text-sm sm:text-base font-extrabold text-[#13221B]">
                Deskripsi Racikan
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('ulasan')}
                className="flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition-opacity"
                aria-label={`Lihat ${product.reviews.length} ulasan dan ${product.reviewCount.toLocaleString('id-ID')} penilaian`}
              >
                <div
                  className="flex items-center gap-0.5 text-[#2E8B57]"
                  aria-label={`Rating ${product.rating} dari 5 bintang`}
                >
                  {[1, 2, 3, 4, 5].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-[#2E8B57] text-[#2E8B57]"
                    />
                  ))}
                </div>
                <span className="text-xs font-extrabold text-[#113628] tabular-nums">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-xs font-semibold text-[#64748B] tabular-nums">
                  ({product.reviewCount.toLocaleString('id-ID')})
                </span>
              </button>
            </div>

            <p className="mt-2 text-xs sm:text-sm text-[#64748B] leading-relaxed">
              {product.description}
            </p>

            {/* 4. Visual Variant Selector ("Pilih Sediaan" with Square Thumbnails & Green Active Border) */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#13221B]">
                  Pilih Sediaan
                </h3>
                <span className="text-[11px] font-semibold text-[#64748B]">
                  Aktif: <strong className="text-[#113628]">{selectedVariant}</strong>
                </span>
              </div>
              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                {product.variants.map((variant) => {
                  const isSelected = selectedVariant === variant.name;
                  const thumbUri =
                    product.customImageUrl ||
                    generateProductSvgDataUri({
                      title: product.name,
                      subtitle: variant.name,
                      primaryColor: product.visualConfig.primaryColor,
                      accentColor: variant.accentHex,
                      capColor: product.visualConfig.capColor,
                      formType: variant.formStyle,
                      badgeLabel: variant.name,
                    });

                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant.name)}
                      aria-label={`Pilih sediaan ${variant.name}`}
                      className={`group flex flex-col items-center p-2 rounded-2xl transition-all shrink-0 cursor-pointer border-2 ${
                        isSelected
                          ? 'bg-[#E8F5EE] border-[#113628] shadow-xs'
                          : 'bg-[#E8F5EE]/50 border-transparent hover:bg-[#E8F5EE]'
                      }`}
                    >
                      <img
                        src={thumbUri}
                        alt={variant.name}
                        loading="lazy"
                        decoding="async"
                        className="w-16 h-12 rounded-xl object-cover"
                      />
                      <span
                        className={`text-[11px] font-bold mt-1.5 whitespace-nowrap ${
                          isSelected ? 'text-[#113628]' : 'text-[#64748B]'
                        }`}
                      >
                        {variant.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Pill Size / Package Selector ("Pilih Ukuran / Paket" with rounded-full & #113628 active fill) */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#13221B]">
                  Pilih Ukuran / Paket (Eceran & Grosir Mitra)
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size.label;
                  const isMitraOrDist =
                    size.label.toLowerCase().includes('mitra') ||
                    size.label.toLowerCase().includes('distributor');
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSize(size.label)}
                      className={`min-h-[44px] px-5 py-2 rounded-full text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#113628] text-white shadow-sm'
                          : isMitraOrDist
                            ? 'bg-[#E8F5EE] text-[#113628] border border-[#2E8B57]/35 hover:bg-[#d7ede1]'
                            : 'bg-[#F9FCFA] text-[#13221B] border border-slate-200 hover:bg-[#E8F5EE]'
                      }`}
                    >
                      {isMitraOrDist && (
                        <Sparkles
                          className={`w-3.5 h-3.5 ${
                            isSelected ? 'text-[#C89B3C]' : 'text-[#2E8B57]'
                          }`}
                        />
                      )}
                      <span>{size.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 6. NEW: Paket Mitra Reseller & Distributor Resmi Showcase Card */}
            <div className="mt-6 rounded-3xl bg-gradient-to-br from-[#113628] to-[#1A4E3A] text-white p-5 sm:p-6 space-y-4 shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#C89B3C] flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#5CC489]" />
                    <span>PROGRAM GROSIR · PAKET MITRA & DISTRIBUTOR RESMI</span>
                  </p>
                  <h3 className="text-base sm:text-lg font-extrabold">
                    Jual Kembali {product.name} dengan Margin Keuntungan Tinggi
                  </h3>
                </div>
                <a
                  href={whatsappMitraOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] px-4 py-2 rounded-full bg-[#5CC489] text-[#113628] text-xs font-extrabold hover:bg-[#4eb57b] transition-colors flex items-center justify-center gap-1.5 shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Gabung Mitra via WA</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Tier 1: Paket Mitra Reseller (10 Pcs) */}
                <div
                  onClick={() => {
                    if (mitraSizeOption) setSelectedSize(mitraSizeOption.label);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedSize.toLowerCase().includes('mitra')
                      ? 'bg-white text-[#13221B] border-[#5CC489] shadow-md'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold">
                      {mitraSizeOption?.label ?? 'Paket Mitra (10 Pcs)'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#C89B3C] text-white text-[10px] font-extrabold">
                      Hemat 25%
                    </span>
                  </div>
                  <p
                    className={`text-lg font-extrabold tabular-nums mt-1.5 ${
                      selectedSize.toLowerCase().includes('mitra')
                        ? 'text-[#113628]'
                        : 'text-[#A7F3D0]'
                    }`}
                  >
                    {formatRupiah(mitraPackagePrice)}
                  </p>
                  <p
                    className={`text-[11px] mt-1 ${
                      selectedSize.toLowerCase().includes('mitra')
                        ? 'text-[#64748B]'
                        : 'text-white/80'
                    }`}
                  >
                    Modal hanya{' '}
                    <strong>{formatRupiah(mitraPackagePrice / 10)}/pcs</strong> ·
                    Estimasi untung jual eceran:{' '}
                    <strong>
                      +{formatRupiah(singleUnitBasePrice * 10 - mitraPackagePrice)}
                    </strong>
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const label =
                        mitraSizeOption?.label ?? product.sizes[0].label;
                      setSelectedSize(label);
                      addToCart(product, selectedVariant, label, 1, true);
                    }}
                    className={`mt-3 w-full min-h-[38px] rounded-full text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      selectedSize.toLowerCase().includes('mitra')
                        ? 'bg-[#113628] text-white'
                        : 'bg-white text-[#113628] hover:bg-[#E8F5EE]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8B57]" />
                    <span>Ambil Paket Mitra (10 Pcs)</span>
                  </button>
                </div>

                {/* Tier 2: Paket Distributor (30 Pcs) */}
                <div
                  onClick={() => {
                    if (distributorSizeOption)
                      setSelectedSize(distributorSizeOption.label);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    selectedSize.toLowerCase().includes('distributor')
                      ? 'bg-white text-[#13221B] border-[#5CC489] shadow-md'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold">
                      {distributorSizeOption?.label ??
                        'Paket Distributor (30 Pcs)'}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#2E8B57] text-white text-[10px] font-extrabold">
                      Hemat 35% · Best Margin
                    </span>
                  </div>
                  <p
                    className={`text-lg font-extrabold tabular-nums mt-1.5 ${
                      selectedSize.toLowerCase().includes('distributor')
                        ? 'text-[#113628]'
                        : 'text-[#A7F3D0]'
                    }`}
                  >
                    {formatRupiah(distributorPackagePrice)}
                  </p>
                  <p
                    className={`text-[11px] mt-1 ${
                      selectedSize.toLowerCase().includes('distributor')
                        ? 'text-[#64748B]'
                        : 'text-white/80'
                    }`}
                  >
                    Modal hanya{' '}
                    <strong>
                      {formatRupiah(distributorPackagePrice / 30)}/pcs
                    </strong>{' '}
                    · Estimasi untung jual eceran:{' '}
                    <strong>
                      +
                      {formatRupiah(
                        singleUnitBasePrice * 30 - distributorPackagePrice
                      )}
                    </strong>
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const label =
                        distributorSizeOption?.label ?? product.sizes[0].label;
                      setSelectedSize(label);
                      addToCart(product, selectedVariant, label, 1, true);
                    }}
                    className={`mt-3 w-full min-h-[38px] rounded-full text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      selectedSize.toLowerCase().includes('distributor')
                        ? 'bg-[#113628] text-white'
                        : 'bg-white text-[#113628] hover:bg-[#E8F5EE]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#2E8B57]" />
                    <span>Ambil Paket Distributor (30 Pcs)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* 6B. Cek Ongkos Kirim Langsung dari Kecamatan Pamekasan, Kabupaten Pamekasan, Jawa Timur, 69315 */}
            <div className="mt-6">
              <ShippingCalculator
                title="Cek Ongkos Kirim (J&T, J&T Kargo, JNE & Lainnya)"
                initialDestination={
                  shippingProfile.customerCity || 'Surabaya, Jawa Timur'
                }
                initialWeightKg={
                  packageQuantity >= 30
                    ? 12
                    : packageQuantity >= 10
                      ? 5
                      : packageQuantity >= 3
                        ? 2
                        : 1
                }
                selectedCourier={shippingProfile.preferredCourier}
                onSelectCourier={(quote, dest) => {
                  saveShippingProfile({
                    ...shippingProfile,
                    customerCity: dest,
                    preferredCourier: quote.courier,
                  });
                  showToast(
                    `Kurir ${quote.courier} (${formatRupiah(quote.cost)}) dipilih untuk checkout!`
                  );
                }}
              />
            </div>

            {/* 7. Structured Tabs: Khasiat | Komposisi | Aturan Minum | Fact Sheet | Ulasan */}
            <div className="mt-7 pt-5 border-t border-slate-200/80">
              <div
                role="tablist"
                aria-label="Detail Informasi Jamu"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2"
              >
                {(
                  [
                    { id: 'khasiat', label: 'Manfaat & Keunggulan' },
                    { id: 'komposisi', label: 'Komposisi & Isi' },
                    { id: 'aturan', label: 'Saran Penyajian' },
                    { id: 'factsheet', label: 'Fact Sheet' },
                    {
                      id: 'ulasan',
                      label: `Ulasan (${product.reviews.length})`,
                    },
                  ] as { id: DetailTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#113628] text-white'
                        : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-3 p-4 sm:p-5 rounded-3xl bg-[#F9FCFA] border border-slate-200/80">
                {activeTab === 'khasiat' && (
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-extrabold text-[#113628]">
                      Manfaat, Khasiat & Keunggulan Produk Asli Madura
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#13221B]">
                      {product.benefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <ShieldCheck className="w-4 h-4 text-[#2E8B57] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeTab === 'komposisi' && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold text-[#113628]">
                      Komposisi Bahan, Rimpang & Kriya Autentik Madura
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {product.composition.map((ing, i) => (
                        <div
                          key={i}
                          className="p-3.5 rounded-2xl bg-white border border-slate-200/70"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-[#13221B]">
                              {ing.name}
                            </span>
                            <span className="text-xs font-mono font-bold text-[#2E8B57]">
                              {ing.percentage}
                            </span>
                          </div>
                          <p className="text-[11px] italic text-[#C89B3C] font-medium">
                            {ing.latinName}
                          </p>
                          <p className="text-xs text-[#64748B] mt-1">
                            {ing.functionSummary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'aturan' && (
                  <div className="space-y-2.5">
                    <h4 className="text-xs font-extrabold text-[#113628]">
                      Takaran Konsumsi, Saran Penyajian & Perawatan
                    </h4>
                    <ol className="space-y-2 text-xs sm:text-sm text-[#13221B] list-decimal list-inside">
                      {product.dosage.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {activeTab === 'factsheet' && (
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-extrabold text-[#113628]">
                        Spesifikasi &amp; Informasi Produk (Fact Sheet)
                      </h4>
                      <p className="text-[11px] text-[#64748B]">
                        Ringkasan legalitas, komposisi, dan detail penyimpanan produk
                      </p>
                    </div>
                    <dl className="divide-y divide-slate-200/70 text-xs">
                      {product.factSheet.map((fact, idx) => (
                        <div
                          key={idx}
                          className="py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                        >
                          <dt className="font-bold text-[#13221B]">
                            {fact.label}:
                          </dt>
                          <dd className="text-[#64748B] sm:text-right font-medium">
                            {fact.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                {activeTab === 'ulasan' && (
                  <div className="space-y-3.5">
                    {/* Ringkasan Rating Ribuan Bintang 5 & Filter */}
                    <div className="p-4 rounded-2xl bg-white border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <div className="text-center pr-3.5 border-r border-slate-200/80">
                          <p className="text-2xl sm:text-3xl font-extrabold text-[#113628] leading-none tabular-nums">
                            {product.rating.toFixed(1)}
                          </p>
                          <div className="flex items-center justify-center gap-0.5 mt-1 text-[#2E8B57]">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className="w-3 h-3 fill-[#2E8B57] text-[#2E8B57]"
                              />
                            ))}
                          </div>
                        </div>
                        <div className="space-y-0.5">
                          <p className="text-xs sm:text-sm font-extrabold text-[#13221B] tabular-nums">
                            {estimatedFiveStarTotal.toLocaleString('id-ID')}+ Penilaian Bintang 5
                          </p>
                          <p className="text-[11px] text-[#64748B] tabular-nums">
                            Total {product.reviewCount.toLocaleString('id-ID')} penilaian · {product.reviews.length} ulasan pembeli terverifikasi
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {(
                          [
                            {
                              id: 'all',
                              label: `Semua (${product.reviews.length})`,
                            },
                            {
                              id: 5,
                              label: `★ 5 (${fiveStarWrittenCount})`,
                            },
                            {
                              id: 4,
                              label: `★ 4 (${fourStarWrittenCount})`,
                            },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={String(opt.id)}
                            type="button"
                            onClick={() => {
                              setReviewStarFilter(opt.id);
                              setVisibleReviewCount(12);
                            }}
                            className={`min-h-[34px] px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer tabular-nums ${
                              reviewStarFilter === opt.id
                                ? 'bg-[#113628] text-white'
                                : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {visibleReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-3.5 rounded-2xl bg-white border border-slate-200/70 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs min-w-0 truncate">
                              <span className="font-bold text-[#13221B]">
                                {rev.author}
                              </span>
                              <span className="text-[#64748B]">
                                {' '}
                                · {rev.city} · {rev.date}
                              </span>
                            </div>
                            <span className="text-xs font-bold text-[#2E8B57] shrink-0 tabular-nums">
                              ★ {rev.rating}.0
                            </span>
                          </div>
                          <p className="text-xs text-[#475569] leading-relaxed">
                            {rev.comment}
                          </p>
                        </div>
                      ))}
                    </div>

                    {visibleReviewCount < filteredReviews.length && (
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setVisibleReviewCount((prev) => prev + 16)
                          }
                          className="min-h-[42px] px-5 py-2 rounded-full bg-[#113628] text-white text-xs font-bold hover:bg-[#1a4e3a] transition-colors cursor-pointer tabular-nums"
                        >
                          Tampilkan Ulasan Lainnya (
                          {Math.min(
                            16,
                            filteredReviews.length - visibleReviewCount
                          )}
                          )
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setVisibleReviewCount(filteredReviews.length)
                          }
                          className="min-h-[42px] px-4 py-2 rounded-full bg-white border border-slate-200 text-[#113628] text-xs font-bold hover:bg-[#E8F5EE] transition-colors cursor-pointer tabular-nums"
                        >
                          Lihat Semua ({filteredReviews.length})
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 8. Sticky Bottom Action Bar: Heart Button + WhatsApp + #113628 Full Pill Cart CTA (Zero Mobile Overflow) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-3 sm:px-4 py-2.5 sm:py-3">
        <div className="max-w-5xl mx-auto flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={
              isWishlisted ? 'Hapus dari Favorit' : 'Tambah ke Favorit'
            }
            className="min-h-[46px] min-w-[46px] w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center text-[#13221B] hover:bg-[#E8F5EE] active:scale-95 transition-transform shrink-0 cursor-pointer"
          >
            <Heart
              className={`w-5 h-5 ${
                isWishlisted
                  ? 'fill-[#113628] text-[#113628]'
                  : 'text-[#13221B]'
              }`}
            />
          </button>

          <a
            href={whatsappConsultUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Konsultasi produk via WhatsApp"
            className="min-h-[46px] px-3 sm:px-4 rounded-2xl bg-[#E8F5EE] text-[#113628] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#d7ede1] transition-colors shrink-0 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#2E8B57] shrink-0" />
            <span>Konsultasi WA</span>
          </a>

          <button
            type="button"
            onClick={() =>
              addToCart(product, selectedVariant, selectedSize, 1, true)
            }
            className="min-w-0 flex-1 min-h-[46px] sm:min-h-[48px] px-3.5 sm:px-5 rounded-full bg-[#113628] hover:bg-[#1a4e3a] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98 cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4 text-[#5CC489] shrink-0" />
            <span className="truncate">
              <span className="hidden sm:inline">Tambah ke Keranjang · </span>
              <span className="sm:hidden">Keranjang · </span>
              {formatRupiah(computedPrice)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
