import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  Heart,
  LogOut,
  MapPin,
  MessageCircle,
  MousePointerClick,
  PackageCheck,
  RefreshCw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  Truck,
  UserCheck,
  Wallet,
  Zap,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types';
import {
  buildAffiliateShareUrl,
  calculateAffiliateCommission,
  formatRupiah,
  generateProductSvgDataUri,
  getProductAffiliateConfig,
} from '../utils/commerce';

type AccountTab = 'belanja' | 'pesanan' | 'affiliate';

export const UserDashboardPage: React.FC = () => {
  const {
    currentAffiliate,
    affiliateCommissions,
    products,
    orders,
    coupons,
    cart,
    wishlistIds,
    storeSettings,
    isAuthLoading,
    shippingProfile,
    preferredCouponCode,
    setPreferredCouponCode,
    saveShippingProfile,
    simulateAffiliateReferralClick,
    loginWithGoogle,
    hasAcceptedTerms,
    acceptTerms,
    logoutUser,
    updateAffiliatePayoutInfo,
    requestAffiliatePayout,
    showToast,
    openProductDetail,
    addToCart,
    setIsCartDrawerOpen,
    reorderItems,
    addProductReview,
    navigateTo,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AccountTab>('belanja');
  const [termsChecked, setTermsChecked] = useState<boolean>(hasAcceptedTerms);
  const [termsError, setTermsError] = useState<boolean>(false);

  // Saved Shipping Profile Form State (Kosong secara default — tanpa auto-fill)
  const [shipName, setShipName] = useState(
    () => shippingProfile.customerName || ''
  );
  const [shipPhone, setShipPhone] = useState(
    () => shippingProfile.customerPhone || ''
  );
  const [shipCity, setShipCity] = useState(
    () => shippingProfile.customerCity || ''
  );
  const [shipAddress, setShipAddress] = useState(
    () => shippingProfile.customerAddress || ''
  );
  const [shipCourier, setShipCourier] = useState<Order['courier']>(
    () => shippingProfile.preferredCourier || 'J&T Express'
  );
  const [shipPayment, setShipPayment] = useState<Order['paymentMethod']>(
    () => shippingProfile.preferredPaymentMethod || 'QRIS Instan'
  );

  // Bank / E-Wallet Payout Form State
  const [bankName, setBankName] = useState(
    currentAffiliate?.bankName || 'BCA'
  );
  const [bankAccountNumber, setBankAccountNumber] = useState(
    currentAffiliate?.bankAccountNumber || ''
  );
  const [bankAccountName, setBankAccountName] = useState(
    currentAffiliate?.bankAccountName || currentAffiliate?.displayName || ''
  );

  // Order Review Form State
  const [reviewOrderId, setReviewOrderId] = useState<string>('');
  const [reviewProductId, setReviewProductId] = useState<string>('');
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState<string>('');
  const [reviewedKeys, setReviewedKeys] = useState<string[]>([]);

  const [copiedId, setCopiedId] = useState<string>('');

  // Keep payout form synced when currentAffiliate changes (without auto-filling shipping address)
  React.useEffect(() => {
    if (currentAffiliate) {
      setBankName(currentAffiliate.bankName || 'BCA');
      setBankAccountNumber(currentAffiliate.bankAccountNumber || '');
      setBankAccountName(
        currentAffiliate.bankAccountName || currentAffiliate.displayName || ''
      );
    }
  }, [currentAffiliate]);

  React.useEffect(() => {
    setShipName(shippingProfile.customerName || '');
    setShipPhone(shippingProfile.customerPhone || '');
    setShipCity(shippingProfile.customerCity || '');
    setShipAddress(shippingProfile.customerAddress || '');
    setShipCourier(shippingProfile.preferredCourier || 'J&T Express');
    setShipPayment(shippingProfile.preferredPaymentMethod || 'QRIS Instan');
  }, [shippingProfile]);

  const baseOrigin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://aslimadura.id';

  const personalStoreLink = useMemo(() => {
    if (!currentAffiliate) return '';
    return buildAffiliateShareUrl(baseOrigin, currentAffiliate.affiliateCode);
  }, [baseOrigin, currentAffiliate]);

  const myCommissionHistory = useMemo(() => {
    if (!currentAffiliate) return [];
    return affiliateCommissions.filter(
      (c) =>
        c.affiliateUid === currentAffiliate.uid ||
        c.affiliateCode === currentAffiliate.affiliateCode
    );
  }, [affiliateCommissions, currentAffiliate]);

  const totalCartItems = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const handleCopyText = async (text: string, idKey: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopiedId(idKey);
    showToast(`${label} berhasil disalin!`);
    window.setTimeout(() => setCopiedId(''), 1800);
  };

  const handleSaveShippingProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !shipName.trim() ||
      !shipPhone.trim() ||
      !shipCity.trim() ||
      !shipAddress.trim()
    ) {
      showToast('Mohon lengkapi semua kolom alamat pengiriman.', 'info');
      return;
    }
    saveShippingProfile({
      customerName: shipName,
      customerPhone: shipPhone,
      customerCity: shipCity,
      customerAddress: shipAddress,
      preferredCourier: shipCourier,
      preferredPaymentMethod: shipPayment,
    });
  };

  const handleSaveBank = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateAffiliatePayoutInfo({
      bankName,
      bankAccountNumber,
      bankAccountName,
    });
  };

  const handleDirectGoogleSignIn = () => {
    if (!termsChecked) {
      setTermsError(true);
      return;
    }
    setTermsError(false);
    acceptTerms();
    void loginWithGoogle();
  };

  const handleOpenReviewForm = (orderId: string, productId: string) => {
    setReviewOrderId(orderId);
    setReviewProductId(productId);
    setReviewRating(5);
    setReviewComment(
      'Kualitas produk Asli Madura sangat autentik, kemasan higienis dan pengiriman dari Pamekasan sangat cepat!'
    );
  };

  const handleSubmitOrderReview = (
    e: React.FormEvent,
    orderCity: string,
    customerNameFallback: string
  ) => {
    e.preventDefault();
    if (!reviewProductId || !reviewComment.trim()) return;
    addProductReview(reviewProductId, {
      rating: reviewRating,
      comment: reviewComment.trim(),
      author: currentAffiliate?.displayName || customerNameFallback,
      city: orderCity || shipCity || 'Pamekasan, Jawa Timur',
    });
    const key = `${reviewOrderId}__${reviewProductId}`;
    setReviewedKeys((prev) => [...prev, key]);
    setReviewOrderId('');
    setReviewProductId('');
    setReviewComment('');
  };

  const commissionPercent =
    currentAffiliate?.commissionRatePercent ??
    storeSettings.affiliateCommissionPercent ??
    10;

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 pt-3 pb-28 md:pb-16 space-y-5">
      {/* Top Page Breadcrumb & Quick Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="min-h-[42px] px-3.5 rounded-2xl bg-white border border-slate-200/80 text-xs font-extrabold text-[#113628] hover:bg-[#E8F5EE] flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Katalog</span>
          </button>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8F5EE] text-[#113628] text-[11px] font-extrabold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2E8B57]" />
            <span>Pusat Produk Asli Madura · Pamekasan</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigateTo('wishlist')}
            className="min-h-[42px] px-3.5 rounded-2xl bg-white border border-slate-200/80 text-xs font-bold text-[#13221B] hover:bg-[#E8F5EE] flex items-center gap-1.5 cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 text-[#2E8B57]" />
            <span>Favorit ({wishlistIds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            className="min-h-[42px] px-4 rounded-2xl bg-[#113628] text-white text-xs font-extrabold hover:bg-[#194c38] flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#5CC489]" />
            <span>Keranjang ({totalCartItems})</span>
          </button>
        </div>
      </div>

      {/* Page Hero Banner */}
      <section className="rounded-[28px] bg-gradient-to-br from-[#113628] via-[#174835] to-[#2E8B57] text-white p-5 sm:p-7 shadow-lg shadow-[#113628]/10 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#A7F3D0] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
              <span>
                HALAMAN DASHBOARD PENGGUNA & MITRA AFFILIATE ASLI MADURA
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold leading-tight">
              {currentAffiliate
                ? `Selamat Datang, ${currentAffiliate.displayName}`
                : 'Dashboard Akun Pengguna: Belanja Cepat, Review Pesanan & Affiliate'}
            </h1>
            <p className="text-xs sm:text-sm text-white/85 max-w-2xl leading-relaxed">
              Nikmati kemudahan 1 halaman penuh tanpa pop-up untuk menyimpan
              alamat pengiriman otomatis, menerapkan voucher member, memberi
              review bintang produk pesanan, hingga mengelola komisi affiliate{' '}
              <strong>{commissionPercent}%</strong> secara real-time.
            </p>
          </div>

          {currentAffiliate && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="px-4 py-2.5 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-md">
                <span className="text-[10px] font-bold text-[#A7F3D0] block uppercase">
                  Kode Referral Aktif
                </span>
                <span className="font-mono text-sm font-extrabold text-white">
                  {currentAffiliate.affiliateCode}
                </span>
              </div>

              <div className="px-4 py-2.5 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-md">
                <span className="text-[10px] font-bold text-[#A7F3D0] block uppercase">
                  Saldo Komisi Siap Cair
                </span>
                <span className="text-sm font-extrabold text-[#A7F3D0] tabular-nums">
                  {formatRupiah(currentAffiliate.pendingCommission)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => void logoutUser()}
                className="min-h-[44px] px-4 py-2.5 rounded-2xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-300/30 text-white text-xs font-extrabold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar</span>
              </button>
            </div>
          )}
        </div>

        {/* Recommendation Strip: 4 Convenience Features (Rekomendasi Terbaik Kemudahan Penggunaan) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => {
              setPreferredCouponCode('SEHAT10');
              showToast(
                'Voucher SEHAT10 (Diskon 10%) otomatis dipasang ke Keranjang Checkout!'
              );
              setIsCartDrawerOpen(true);
            }}
            className="p-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-[#A7F3D0]">
              <Zap className="w-4 h-4 text-[#C89B3C]" />
              <span className="text-[10px] font-extrabold uppercase">
                1-Klik Voucher
              </span>
            </div>
            <p className="text-xs font-extrabold text-white mt-1">
              Pasang Kupon SEHAT10
            </p>
            <p className="text-[11px] text-white/75 truncate">
              Otomatis aktif di keranjang
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              if (orders[0]) {
                reorderItems(orders[0]);
              } else {
                navigateTo('home');
              }
            }}
            className="p-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-[#A7F3D0]">
              <RefreshCw className="w-4 h-4 text-[#5CC489]" />
              <span className="text-[10px] font-extrabold uppercase">
                Repeat Order
              </span>
            </div>
            <p className="text-xs font-extrabold text-white mt-1">
              Beli Lagi Pesanan Terakhir
            </p>
            <p className="text-[11px] text-white/75 truncate">
              {orders[0]
                ? `${orders[0].id} (${orders[0].items.length} produk)`
                : 'Pilih produk katalog'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('pesanan');
            }}
            className="p-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-[#A7F3D0]">
              <Star className="w-4 h-4 text-[#C89B3C]" />
              <span className="text-[10px] font-extrabold uppercase">
                Ulasan Cepat
              </span>
            </div>
            <p className="text-xs font-extrabold text-white mt-1">
              Review & Lacak ({orders.length} Order)
            </p>
            <p className="text-[11px] text-white/75 truncate">
              Beri rating bintang terverifikasi
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('affiliate');
            }}
            className="p-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 text-left transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between text-[#A7F3D0]">
              <TrendingUp className="w-4 h-4 text-[#5CC489]" />
              <span className="text-[10px] font-extrabold uppercase">
                Komisi {commissionPercent}%
              </span>
            </div>
            <p className="text-xs font-extrabold text-white mt-1">
              Pusat Link Affiliate
            </p>
            <p className="text-[11px] text-white/75 truncate">
              Salin link & cairkan saldo
            </p>
          </button>
        </div>
      </section>

      {!currentAffiliate ? (
        /* STATE 1: NOT LOGGED IN — FULL-PAGE GOOGLE LOGIN + SAVED SHIPPING PREVIEW */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 rounded-3xl bg-white p-5 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5EE] text-[#2E8B57] text-xs font-extrabold">
                <Award className="w-3.5 h-3.5 text-[#C89B3C]" />
                <span>AKSES PENUH PEMBELI & AFFILIATE OTOMATIS</span>
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#13221B]">
                Masuk Praktis dengan Akun Google dalam 1 Klik
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Dengan masuk menggunakan Akun Google, Anda dapat menyimpan
                profil alamat pengiriman untuk Checkout 1-klik, memberikan
                ulasan bintang pada pesanan yang telah diterima, serta langsung
                mendapatkan <strong>Kode Affiliate Resmi</strong> berkomisi{' '}
                <strong>{commissionPercent}%</strong>.
              </p>
            </div>

            {/* Syarat & Ketentuan yang Berlaku */}
            <div className="rounded-2xl bg-[#F9FCFA] border border-slate-200/80 p-4 space-y-2 text-xs text-[#334155]">
              <p className="font-extrabold text-[#113628] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2E8B57] shrink-0" />
                <span>Syarat &amp; Ketentuan yang Berlaku</span>
              </p>
              <ul className="space-y-1.5 text-[11px] leading-relaxed">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
                  <span>
                    Login diverifikasi langsung menggunakan Akun Google resmi
                    untuk keamanan data belanja, alamat, dan ulasan terverifikasi.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
                  <span>
                    Akun secara otomatis terdaftar pada Program Affiliate Asli
                    Madura (komisi {commissionPercent}%) sesuai ketentuan transaksi
                    sah.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
                  <span>
                    Seluruh pesanan dan konsultasi resmi dilayani melalui Admin
                    WhatsApp 081939293357.
                  </span>
                </li>
              </ul>

              <label className="pt-2 border-t border-slate-200/70 flex items-start gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={termsChecked}
                  onChange={(e) => {
                    setTermsChecked(e.target.checked);
                    if (e.target.checked) setTermsError(false);
                  }}
                  className="mt-0.5 w-4 h-4 rounded accent-[#113628] cursor-pointer shrink-0"
                />
                <span className="text-xs text-[#13221B] leading-snug">
                  Saya menyetujui <strong>Syarat &amp; Ketentuan</strong> serta{' '}
                  <strong>Kebijakan Privasi</strong> Asli Madura yang berlaku.
                </span>
              </label>

              {termsError && (
                <p
                  role="alert"
                  className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2"
                >
                  Mohon centang persetujuan Syarat &amp; Ketentuan terlebih
                  dahulu sebelum masuk dengan Akun Google.
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={isAuthLoading}
              onClick={handleDirectGoogleSignIn}
              className="w-full min-h-[52px] px-6 py-3.5 rounded-full bg-[#113628] hover:bg-[#194c38] text-white shadow-md flex items-center justify-center gap-3 text-xs sm:text-sm font-extrabold transition-all active:scale-98 cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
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
              </span>
              <span>
                {isAuthLoading
                  ? 'Menghubungkan Akun Google...'
                  : 'Masuk dengan Akun Google (Belanja, Review & Affiliate)'}
              </span>
            </button>
          </div>

          {/* Right Column: Optional Saved Address (Kosong by default, tanpa auto-fill) */}
          <div className="lg:col-span-5 rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-base font-extrabold text-[#13221B] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#2E8B57]" />
              <span>Simpan Alamat Checkout Cepat</span>
            </h3>
            <p className="text-xs text-[#64748B]">
              Opsional: isi manual jika ingin menyimpan catatan alamat
              pengiriman Anda (tidak diisi otomatis).
            </p>

            <form
              onSubmit={handleSaveShippingProfile}
              autoComplete="off"
              className="space-y-2.5"
            >
              <input
                type="text"
                required
                autoComplete="off"
                value={shipName}
                onChange={(e) => setShipName(e.target.value)}
                placeholder="Nama Penerima"
                className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="tel"
                  required
                  autoComplete="off"
                  value={shipPhone}
                  onChange={(e) => setShipPhone(e.target.value)}
                  placeholder="No. WhatsApp"
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold"
                />
                <input
                  type="text"
                  required
                  autoComplete="off"
                  value={shipCity}
                  onChange={(e) => setShipCity(e.target.value)}
                  placeholder="Kota / Kabupaten"
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold"
                />
              </div>
              <textarea
                rows={2}
                required
                autoComplete="off"
                value={shipAddress}
                onChange={(e) => setShipAddress(e.target.value)}
                placeholder="Alamat Lengkap Pengiriman"
                className="w-full p-2.5 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs"
              />
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 min-h-[44px] rounded-full bg-[#2E8B57] hover:bg-[#237046] text-white text-xs font-extrabold transition-colors cursor-pointer"
                >
                  Simpan Alamat
                </button>
                {(shipName || shipPhone || shipCity || shipAddress) && (
                  <button
                    type="button"
                    onClick={() => {
                      setShipName('');
                      setShipPhone('');
                      setShipCity('');
                      setShipAddress('');
                      saveShippingProfile({
                        customerName: '',
                        customerPhone: '',
                        customerCity: '',
                        customerAddress: '',
                        preferredCourier: 'J&T Express',
                        preferredPaymentMethod: 'QRIS Instan',
                      });
                    }}
                    className="min-h-[44px] px-4 rounded-full bg-slate-100 hover:bg-slate-200 text-[#13221B] text-xs font-bold transition-colors cursor-pointer"
                  >
                    Kosongkan
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* STATE 2: LOGGED IN — FULL-PAGE 3-TAB USER DASHBOARD */
        <div className="space-y-5">
          {/* 3-Tab Navigation Bar */}
          <div className="p-1.5 rounded-2xl bg-white border border-slate-200/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar shadow-2xs">
            <button
              type="button"
              onClick={() => setActiveTab('belanja')}
              className={`flex-1 min-h-[44px] px-4 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'belanja'
                  ? 'bg-[#113628] text-white shadow-xs'
                  : 'text-[#13221B] hover:bg-[#E8F5EE]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>1. Belanja Cepat, Voucher & Alamat</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pesanan')}
              className={`flex-1 min-h-[44px] px-4 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'pesanan'
                  ? 'bg-[#113628] text-white shadow-xs'
                  : 'text-[#13221B] hover:bg-[#E8F5EE]'
              }`}
            >
              <Star className="w-4 h-4" />
              <span>2. Riwayat Pesanan & Review ({orders.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('affiliate')}
              className={`flex-1 min-h-[44px] px-4 py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'affiliate'
                  ? 'bg-[#113628] text-white shadow-xs'
                  : 'text-[#13221B] hover:bg-[#E8F5EE]'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>
                3. Pusat Affiliate ({currentAffiliate.affiliateCode})
              </span>
            </button>
          </div>

          {/* TAB 1: BELANJA CEPAT, VOUCHER MEMBER & PROFIL PENGIRIMAN OTOMATIS */}
          {activeTab === 'belanja' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left Column (5 cols): Optional Shipping Profile Form (Manual, tanpa auto-fill) */}
              <div className="lg:col-span-5 rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-[#E8F5EE] text-[#113628] flex items-center justify-center shrink-0">
                      <Truck className="w-4 h-4 text-[#2E8B57]" />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-extrabold text-[#13221B]">
                        Simpan Alamat Checkout Cepat
                      </h2>
                      <p className="text-[11px] text-[#64748B]">
                        Kosong secara default — isi manual sesuai kebutuhan
                      </p>
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleSaveShippingProfile}
                  autoComplete="off"
                  className="space-y-3"
                >
                  <div>
                    <label
                      htmlFor="user-ship-name"
                      className="block text-[11px] font-bold text-[#13221B] mb-1"
                    >
                      Nama Lengkap Penerima
                    </label>
                    <input
                      id="user-ship-name"
                      type="text"
                      required
                      autoComplete="off"
                      placeholder="Masukkan nama penerima"
                      value={shipName}
                      onChange={(e) => setShipName(e.target.value)}
                      className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#113628]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="user-ship-phone"
                        className="block text-[11px] font-bold text-[#13221B] mb-1"
                      >
                        Nomor WhatsApp Aktif
                      </label>
                      <input
                        id="user-ship-phone"
                        type="tel"
                        required
                        autoComplete="off"
                        placeholder="08xxxxxxxxxx"
                        value={shipPhone}
                        onChange={(e) => setShipPhone(e.target.value)}
                        className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#113628]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="user-ship-city"
                        className="block text-[11px] font-bold text-[#13221B] mb-1"
                      >
                        Kota / Kabupaten
                      </label>
                      <input
                        id="user-ship-city"
                        type="text"
                        required
                        autoComplete="off"
                        placeholder="Masukkan kota / kabupaten"
                        value={shipCity}
                        onChange={(e) => setShipCity(e.target.value)}
                        className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#113628]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="user-ship-courier"
                        className="block text-[11px] font-bold text-[#13221B] mb-1"
                      >
                        Kurir Pilihan Utama
                      </label>
                      <select
                        id="user-ship-courier"
                        value={shipCourier}
                        onChange={(e) =>
                          setShipCourier(e.target.value as Order['courier'])
                        }
                        className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#113628]"
                      >
                        <option value="J&T Express">
                          J&T Express (Reguler)
                        </option>
                        <option value="J&T Cargo (Kargo)">
                          J&T Cargo (Kargo Hemat &gt;=10 kg)
                        </option>
                        <option value="JNE Reguler">JNE Reguler</option>
                        <option value="JNE YES">
                          JNE YES (Yakin Esok Sampai)
                        </option>
                        <option value="JNE Trucking (JTR)">
                          JNE Trucking (JTR Kargo)
                        </option>
                        <option value="SiCepat BEST">SiCepat BEST</option>
                        <option value="AnterAja Reguler">
                          AnterAja Reguler
                        </option>
                        <option value="Pos Indonesia">Pos Indonesia</option>
                        <option value="Lokal Madura/Jatim">
                          Lokal Madura/Jatim (Pamekasan 69315)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="user-ship-payment"
                        className="block text-[11px] font-bold text-[#13221B] mb-1"
                      >
                        Metode Pembayaran
                      </label>
                      <select
                        id="user-ship-payment"
                        value={shipPayment}
                        onChange={(e) =>
                          setShipPayment(
                            e.target.value as Order['paymentMethod']
                          )
                        }
                        className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#113628]"
                      >
                        <option value="QRIS Instan">QRIS Instan</option>
                        <option value="COD (Bayar di Tempat)">
                          COD (Bayar di Tempat)
                        </option>
                        <option value="Transfer VA BCA">Transfer VA BCA</option>
                        <option value="Transfer VA Mandiri / BRI">
                          Transfer VA Mandiri / BRI
                        </option>
                        <option value="GoPay / OVO / DANA">
                          GoPay / OVO / DANA
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="user-ship-address"
                      className="block text-[11px] font-bold text-[#13221B] mb-1"
                    >
                      Alamat Lengkap & Patokan
                    </label>
                    <textarea
                      id="user-ship-address"
                      rows={2}
                      required
                      autoComplete="off"
                      placeholder="Jalan, RT/RW, Desa/Kelurahan, Patokan"
                      value={shipAddress}
                      onChange={(e) => setShipAddress(e.target.value)}
                      className="w-full p-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs focus:outline-none focus:border-[#113628]"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="flex-1 min-h-[44px] rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#5CC489]" />
                      <span>Simpan Alamat</span>
                    </button>
                    {(shipName || shipPhone || shipCity || shipAddress) && (
                      <button
                        type="button"
                        onClick={() => {
                          setShipName('');
                          setShipPhone('');
                          setShipCity('');
                          setShipAddress('');
                          saveShippingProfile({
                            customerName: '',
                            customerPhone: '',
                            customerCity: '',
                            customerAddress: '',
                            preferredCourier: 'J&T Express',
                            preferredPaymentMethod: 'QRIS Instan',
                          });
                        }}
                        className="min-h-[44px] px-4 rounded-full bg-slate-100 hover:bg-slate-200 text-[#13221B] text-xs font-bold transition-colors cursor-pointer"
                      >
                        Kosongkan
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Right Column (7 cols): 1-Click Vouchers & Quick-Buy Bestsellers */}
              <div className="lg:col-span-7 space-y-5">
                {/* 1-Click Member Vouchers Card */}
                <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm sm:text-base font-extrabold text-[#13221B] flex items-center gap-1.5">
                        <Tag className="w-4 h-4 text-[#2E8B57]" />
                        <span>
                          Voucher Member Aktif (Klik untuk Pasang Otomatis ke
                          Keranjang)
                        </span>
                      </h2>
                      <p className="text-xs text-[#64748B]">
                        Kupon aktif saat ini di keranjang Anda:{' '}
                        <strong className="font-mono text-[#113628]">
                          {preferredCouponCode}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {coupons
                      .filter((c) => c.active)
                      .map((c) => {
                        const isSelected =
                          preferredCouponCode.toUpperCase() ===
                          c.code.toUpperCase();
                        return (
                          <div
                            key={c.code}
                            className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                              isSelected
                                ? 'bg-[#E8F5EE] border-[#2E8B57]'
                                : 'bg-[#F9FCFA] border-slate-200/80'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-xs font-extrabold text-[#113628]">
                                  {c.code}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-white text-[#2E8B57] text-[10px] font-extrabold border border-[#2E8B57]/20">
                                  {c.freeShipping
                                    ? 'Gratis Ongkir'
                                    : `Diskon ${c.discountPercent}%`}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#64748B] truncate mt-0.5">
                                Min. {formatRupiah(c.minPurchase)} ·{' '}
                                {c.description}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setPreferredCouponCode(c.code);
                                showToast(
                                  `Kupon ${c.code} dipasang! Otomatis memotong harga di Keranjang.`
                                );
                              }}
                              className={`min-h-[36px] px-3.5 rounded-full text-[11px] font-extrabold shrink-0 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#2E8B57] text-white'
                                  : 'bg-[#113628] hover:bg-[#194c38] text-white'
                              }`}
                            >
                              {isSelected ? 'Terpasang ✓' : 'Pasang'}
                            </button>
                          </div>
                        );
                      })}
                  </div>
                </div>

                {/* Quick Buy Catalog inside User Dashboard Page */}
                <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#13221B]">
                        Rekomendasi Belanja Cepat Produk Unggulan
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        Tambahkan produk favorit ke keranjang dalam 1 klik
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsCartDrawerOpen(true)}
                      className="min-h-[38px] px-3.5 rounded-full bg-[#E8F5EE] text-[#113628] text-xs font-extrabold hover:bg-[#d7ede1] cursor-pointer"
                    >
                      Buka Checkout ({totalCartItems})
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {products.slice(0, 6).map((prod) => {
                      const imgSrc =
                        prod.customImageUrl ||
                        generateProductSvgDataUri({
                          title: prod.name,
                          subtitle: prod.subcategory,
                          primaryColor: prod.visualConfig.primaryColor,
                          accentColor: prod.visualConfig.accentColor,
                          capColor: prod.visualConfig.capColor,
                          formType: prod.visualConfig.formType,
                          badgeLabel: prod.visualConfig.badgeLabel,
                        });

                      return (
                        <div
                          key={prod.id}
                          className="p-3 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex items-center justify-between gap-2.5"
                        >
                          <div
                            onClick={() => openProductDetail(prod.id)}
                            className="flex items-center gap-2.5 min-w-0 cursor-pointer"
                          >
                            <img
                              src={imgSrc}
                              alt={prod.name}
                              loading="lazy"
                              decoding="async"
                              className="w-12 h-12 rounded-xl object-cover bg-[#E8F5EE] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-[#13221B] truncate hover:text-[#2E8B57]">
                                {prod.name}
                              </p>
                              <p className="text-[11px] text-[#64748B] truncate">
                                {prod.subcategory}
                              </p>
                              <div className="flex items-baseline gap-1.5 mt-0.5">
                                <p className="text-xs font-extrabold text-[#2E8B57] tabular-nums">
                                  {formatRupiah(prod.price)}
                                </p>
                                {prod.originalPrice &&
                                  prod.originalPrice > prod.price && (
                                    <p className="text-[10px] text-slate-400 line-through font-semibold tabular-nums">
                                      {formatRupiah(prod.originalPrice)}
                                    </p>
                                  )}
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              addToCart(
                                prod,
                                prod.variants[0]?.name,
                                prod.sizes[0]?.label,
                                1,
                                false
                              )
                            }
                            title={`Tambah ${prod.name} ke keranjang`}
                            aria-label={`Tambah ${prod.name} ke keranjang`}
                            className="min-h-[44px] min-w-[44px] w-11 h-11 rounded-full bg-[#113628] hover:bg-[#194c38] text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-90"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: RIWAYAT PESANAN & BERI REVIEW PRODUK TERVERIFIKASI */}
          {activeTab === 'pesanan' && (
            <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#13221B] flex items-center gap-2">
                    <PackageCheck className="w-5 h-5 text-[#2E8B57]" />
                    <span>
                      Riwayat Pesanan & Ulasan Produk Terverifikasi ({orders.length})
                    </span>
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Beri rating bintang 1–5 dan tulis pengalaman Anda. Review
                    akan langsung terbit di halaman detail produk!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => navigateTo('orders')}
                  className="min-h-[38px] px-4 rounded-full bg-[#E8F5EE] text-[#113628] text-xs font-extrabold hover:bg-[#d7ede1] cursor-pointer"
                >
                  Lihat Halaman Lacak Resi & QRIS
                </button>
              </div>

              <div className="space-y-3.5">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/70">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-extrabold text-[#113628]">
                            {order.id}
                          </span>
                          <span>·</span>
                          <span className="text-[#64748B]">
                            {order.createdAt}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5EE] text-[#2E8B57] text-[10px] font-extrabold">
                            {order.status}
                          </span>
                          {order.affiliateCode && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 font-mono text-[10px] font-bold">
                              Ref: {order.affiliateCode}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-[#13221B] mt-0.5">
                          Penerima: {order.customerName} ({order.customerCity}) ·{' '}
                          {order.courier}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-extrabold text-[#113628] tabular-nums">
                          {formatRupiah(order.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => reorderItems(order)}
                          className="min-h-[36px] px-3.5 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-3 h-3 text-[#5CC489]" />
                          <span>Beli Lagi</span>
                        </button>
                      </div>
                    </div>

                    {/* Ordered Products List with Inline Review Builder */}
                    <div className="space-y-2">
                      {order.items.map((item, idx) => {
                        const reviewKey = `${order.id}__${item.productId}`;
                        const isAlreadyReviewed =
                          reviewedKeys.includes(reviewKey);
                        const isReviewingThis =
                          reviewOrderId === order.id &&
                          reviewProductId === item.productId;

                        return (
                          <div
                            key={`${order.id}-${item.productId}-${idx}`}
                            className="p-3 rounded-xl bg-white border border-slate-200/70 space-y-2.5"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <div>
                                <p className="text-xs font-extrabold text-[#13221B]">
                                  {item.productName}{' '}
                                  <span className="font-normal text-[#64748B]">
                                    ({item.variantName} · {item.sizeLabel}) x
                                    {item.quantity}
                                  </span>
                                </p>
                              </div>

                              <div className="flex items-center gap-2 self-start sm:self-center">
                                {isAlreadyReviewed ? (
                                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-[#2E8B57] text-[11px] font-extrabold flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    <span>Review Terkirim</span>
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      isReviewingThis
                                        ? setReviewOrderId('')
                                        : handleOpenReviewForm(
                                            order.id,
                                            item.productId
                                          )
                                    }
                                    className="min-h-[36px] px-3.5 rounded-full bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer"
                                  >
                                    <Star className="w-3.5 h-3.5 fill-[#C89B3C] text-[#C89B3C]" />
                                    <span>
                                      {isReviewingThis
                                        ? 'Tutup Form'
                                        : 'Beri Review Pesanan'}
                                    </span>
                                  </button>
                                )}
                              </div>
                            </div>

                            {isReviewingThis && (
                              <form
                                onSubmit={(e) =>
                                  handleSubmitOrderReview(
                                    e,
                                    order.customerCity,
                                    order.customerName
                                  )
                                }
                                className="p-3.5 rounded-2xl bg-[#E8F5EE]/75 border border-[#2E8B57]/30 space-y-2.5"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-extrabold text-[#113628]">
                                    Pilih Rating Bintang Produk:
                                  </span>
                                  <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <button
                                        key={star}
                                        type="button"
                                        onClick={() => setReviewRating(star)}
                                        aria-label={`Beri ${star} bintang`}
                                        className="p-1 cursor-pointer"
                                      >
                                        <Star
                                          className={`w-5 h-5 ${
                                            star <= reviewRating
                                              ? 'fill-[#C89B3C] text-[#C89B3C]'
                                              : 'text-slate-300'
                                          }`}
                                        />
                                      </button>
                                    ))}
                                  </div>
                                </div>

                                <textarea
                                  rows={2}
                                  required
                                  value={reviewComment}
                                  onChange={(e) =>
                                    setReviewComment(e.target.value)
                                  }
                                  placeholder="Tulis pengalaman Anda tentang khasiat, rasa, atau kemasan produk ini..."
                                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#113628]"
                                />

                                <div className="flex justify-end gap-2">
                                  <button
                                    type="submit"
                                    className="min-h-[38px] px-4 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold cursor-pointer"
                                  >
                                    Kirim Review & Rating ★{reviewRating}
                                  </button>
                                </div>
                              </form>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PUSAT AFFILIATE OTOMATIS & PENCAIRAN KOMISI */}
          {activeTab === 'affiliate' && (
            <div className="space-y-5">
              {/* Real-Time Affiliate KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="rounded-3xl bg-white p-4 sm:p-5 border border-slate-200/80 space-y-1">
                  <span className="text-xs font-semibold text-[#64748B] block">
                    Total Klik Link Referral
                  </span>
                  <p className="text-2xl font-extrabold text-[#13221B] tabular-nums">
                    {currentAffiliate.totalClicks} Klik
                  </p>
                  <button
                    type="button"
                    onClick={simulateAffiliateReferralClick}
                    className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#2E8B57] hover:underline cursor-pointer pt-0.5"
                  >
                    <MousePointerClick className="w-3.5 h-3.5" />
                    <span>+ Tes Simulasi Klik Link</span>
                  </button>
                </div>

                <div className="rounded-3xl bg-white p-4 sm:p-5 border border-slate-200/80 space-y-1">
                  <span className="text-xs font-semibold text-[#64748B] block">
                    Konversi Pesanan
                  </span>
                  <p className="text-2xl font-extrabold text-[#113628] tabular-nums">
                    {currentAffiliate.totalConversions} Order
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    Rasio konversi:{' '}
                    <strong>
                      {currentAffiliate.totalClicks > 0
                        ? (
                            (currentAffiliate.totalConversions /
                              currentAffiliate.totalClicks) *
                            100
                          ).toFixed(1)
                        : '0.0'}
                      %
                    </strong>
                  </p>
                </div>

                <div className="rounded-3xl bg-[#E8F5EE] p-4 sm:p-5 border border-[#2E8B57]/30 space-y-1">
                  <span className="text-xs font-extrabold text-[#113628] block">
                    Komisi Siap Cair (Pending)
                  </span>
                  <p className="text-2xl font-extrabold text-[#2E8B57] tabular-nums">
                    {formatRupiah(currentAffiliate.pendingCommission)}
                  </p>
                  <p className="text-[11px] text-[#113628] font-semibold">
                    Komisi otomatis {commissionPercent}% per order
                  </p>
                </div>

                <div className="rounded-3xl bg-white p-4 sm:p-5 border border-slate-200/80 space-y-1">
                  <span className="text-xs font-semibold text-[#64748B] block">
                    Total Sudah Dicairkan
                  </span>
                  <p className="text-2xl font-extrabold text-[#C89B3C] tabular-nums">
                    {formatRupiah(currentAffiliate.paidCommission)}
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    Ke {currentAffiliate.bankName || 'Rekening Mitra'}
                  </p>
                </div>
              </div>

              {/* Main Store Referral Link & 1-Click Share */}
              <div className="rounded-3xl bg-[#113628] text-white p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5CC489]">
                      LINK AFFILIATE TOKO UTAMA OTOMATIS
                    </span>
                    <h2 className="text-base sm:text-lg font-extrabold">
                      Bagikan Link Ini & Dapatkan Komisi {commissionPercent}%
                      dari Setiap Pesanan
                    </h2>
                  </div>
                  <Share2 className="w-5 h-5 text-[#5CC489] shrink-0" />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <input
                    type="text"
                    readOnly
                    value={personalStoreLink}
                    aria-label="Link Affiliate Pribadi"
                    className="flex-1 min-h-[44px] px-3.5 rounded-2xl bg-white/10 border border-white/20 text-xs font-mono text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      void handleCopyText(
                        personalStoreLink,
                        'store-link',
                        'Link Affiliate Toko'
                      )
                    }
                    className="min-h-[44px] px-4 rounded-2xl bg-white text-[#113628] hover:bg-[#E8F5EE] text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedId === 'store-link' ? (
                      <>
                        <Check className="w-4 h-4 text-[#2E8B57]" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#2E8B57]" />
                        <span>Salin Link</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `Halo! Yuk cobain Jamu Keraton, Oleh-Oleh Khas (Kripik Tette, Petis Tuna, Rengginang Lorjuk) & Souvenir Batik Tulis *Asli Madura* langgananku dari Kabupaten Pamekasan. Dijamin 100% autentik & berizin resmi!\n\nPesan langsung lewat link resmiku (kode promo/referral *${currentAffiliate.affiliateCode}*): ${personalStoreLink}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] px-4 rounded-2xl bg-[#2E8B57] hover:bg-[#257347] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Bagikan ke WA</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Product-Specific Affiliate Links Generator (7 cols) */}
                <div className="lg:col-span-7 rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm sm:text-base font-extrabold text-[#13221B]">
                        Generator Link Produk Affiliate Aktif
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        Hanya menampilkan produk dengan program affiliate aktif
                        beserta persentase komisi masing-masing
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                    {products
                      .filter(
                        (prod) =>
                          getProductAffiliateConfig(prod, commissionPercent)
                            .enabled
                      )
                      .slice(0, 12)
                      .map((prod) => {
                        const prodAff = getProductAffiliateConfig(
                          prod,
                          commissionPercent
                        );
                        const prodLink = buildAffiliateShareUrl(
                          baseOrigin,
                          currentAffiliate.affiliateCode,
                          prod.slug
                        );
                        const estCommission = calculateAffiliateCommission(
                          prod.price,
                          prodAff.ratePercent
                        );
                        const copyKey = `prod-${prod.id}`;

                        return (
                          <div
                            key={prod.id}
                            className="p-3 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-[#13221B] truncate">
                                {prod.name}
                              </p>
                              <p className="text-[11px] text-[#64748B] tabular-nums">
                                Harga: {formatRupiah(prod.price)} ·{' '}
                                <strong className="text-[#2E8B57]">
                                  Komisi {prodAff.ratePercent}% (+
                                  {formatRupiah(estCommission)} / pcs)
                                </strong>
                              </p>
                            </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                void handleCopyText(
                                  prodLink,
                                  copyKey,
                                  `Link Affiliate ${prod.name}`
                                )
                              }
                              className="min-h-[36px] px-3 rounded-xl bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                            >
                              {copiedId === copyKey ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#2E8B57]" />
                                  <span>Tersalin</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Salin Link</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => openProductDetail(prod.id)}
                              title="Buka halaman produk"
                              className="min-h-[36px] min-w-[36px] rounded-xl bg-white border border-slate-200 text-[#13221B] hover:bg-slate-50 flex items-center justify-center cursor-pointer"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bank / E-Wallet Payout Settings & 1-Click Withdrawal (5 cols) */}
                <div className="lg:col-span-5 rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm sm:text-base font-extrabold text-[#13221B] flex items-center gap-1.5">
                      <Wallet className="w-4 h-4 text-[#2E8B57]" />
                      <span>Rekening / E-Wallet Pencairan</span>
                    </h3>
                    {currentAffiliate.payoutRequested && (
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                        Menunggu Pencairan Admin
                      </span>
                    )}
                  </div>

                  <form onSubmit={handleSaveBank} className="space-y-3">
                    <div>
                      <label
                        htmlFor="aff-bank-name"
                        className="block text-[11px] font-bold text-[#13221B] mb-1"
                      >
                        Pilih Bank / E-Wallet
                      </label>
                      <select
                        id="aff-bank-name"
                        value={bankName}
                        onChange={(e) => setBankName(e.target.value)}
                        className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                      >
                        <option value="BCA">Bank BCA</option>
                        <option value="Mandiri">Bank Mandiri</option>
                        <option value="BRI">Bank BRI</option>
                        <option value="BNI">Bank BNI</option>
                        <option value="BSI">Bank Syariah Indonesia (BSI)</option>
                        <option value="DANA">E-Wallet DANA</option>
                        <option value="GoPay">E-Wallet GoPay</option>
                        <option value="OVO">E-Wallet OVO</option>
                        <option value="ShopeePay">E-Wallet ShopeePay</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="aff-bank-number"
                        className="block text-[11px] font-bold text-[#13221B] mb-1"
                      >
                        Nomor Rekening / No. HP E-Wallet
                      </label>
                      <input
                        id="aff-bank-number"
                        type="text"
                        required
                        value={bankAccountNumber}
                        onChange={(e) => setBankAccountNumber(e.target.value)}
                        placeholder="Contoh: 081234567890"
                        className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-mono font-bold"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="aff-bank-owner"
                        className="block text-[11px] font-bold text-[#13221B] mb-1"
                      >
                        Atas Nama Pemilik
                      </label>
                      <input
                        id="aff-bank-owner"
                        type="text"
                        required
                        value={bankAccountName}
                        onChange={(e) => setBankAccountName(e.target.value)}
                        placeholder="Nama sesuai rekening"
                        className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold"
                      />
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        type="submit"
                        className="w-full min-h-[42px] px-4 rounded-full bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Simpan Data Rekening</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => void requestAffiliatePayout()}
                        disabled={
                          currentAffiliate.pendingCommission <= 0 ||
                          currentAffiliate.payoutRequested
                        }
                        className={`w-full min-h-[44px] px-5 rounded-full text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors ${
                          currentAffiliate.pendingCommission > 0 &&
                          !currentAffiliate.payoutRequested
                            ? 'bg-[#2E8B57] hover:bg-[#237046] text-white cursor-pointer shadow-sm'
                            : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {currentAffiliate.payoutRequested
                            ? 'Permintaan Pencairan Diproses'
                            : `Tarik Komisi (${formatRupiah(currentAffiliate.pendingCommission)})`}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Commission History Log */}
              <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 space-y-3">
                <h3 className="text-sm sm:text-base font-extrabold text-[#13221B]">
                  Riwayat Komisi Pesanan Referral Anda ({myCommissionHistory.length})
                </h3>

                {myCommissionHistory.length === 0 ? (
                  <p className="text-xs text-[#64748B]">
                    Belum ada riwayat komisi untuk kode{' '}
                    <strong>{currentAffiliate.affiliateCode}</strong>. Bagikan
                    link di atas atau masukkan kode{' '}
                    <strong>{currentAffiliate.affiliateCode}</strong> saat
                    checkout keranjang untuk melihat komisi otomatis tercatat!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {myCommissionHistory.map((item) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200/70 flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <p className="font-extrabold text-[#13221B]">
                            Pesanan {item.orderId} · {item.customerName}
                          </p>
                          <p className="text-[11px] text-[#64748B]">
                            {item.createdAt} · Total Belanja{' '}
                            {formatRupiah(item.orderTotal)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-[#2E8B57] tabular-nums">
                            +{formatRupiah(item.commissionAmount)}
                          </p>
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                              item.status === 'Cair'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
