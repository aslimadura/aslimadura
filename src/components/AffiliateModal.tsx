import React, { useMemo, useState } from 'react';
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  LogOut,
  MessageCircle,
  PackageCheck,
  RefreshCw,
  Share2,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildAffiliateShareUrl,
  calculateAffiliateCommission,
  formatRupiah,
  generateProductSvgDataUri,
} from '../utils/commerce';

type AccountTab = 'belanja' | 'pesanan' | 'affiliate';

export const AffiliateModal: React.FC = () => {
  const {
    isAffiliateModalOpen,
    setIsAffiliateModalOpen,
    currentAffiliate,
    affiliateCommissions,
    products,
    orders,
    coupons,
    cart,
    storeSettings,
    isAuthLoading,
    loginWithGoogle,
    loginWithQuickGoogleAccount,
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
  const [customGoogleName, setCustomGoogleName] = useState('');
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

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

  // Keep form synced when currentAffiliate changes
  React.useEffect(() => {
    if (currentAffiliate) {
      setBankName(currentAffiliate.bankName || 'BCA');
      setBankAccountNumber(currentAffiliate.bankAccountNumber || '');
      setBankAccountName(
        currentAffiliate.bankAccountName || currentAffiliate.displayName || ''
      );
    }
  }, [currentAffiliate]);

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

  if (!isAffiliateModalOpen) return null;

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

  const handleSaveBank = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateAffiliatePayoutInfo({
      bankName,
      bankAccountNumber,
      bankAccountName,
    });
  };

  const handleCustomQuickLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGoogleName.trim() || !customGoogleEmail.trim()) return;
    loginWithQuickGoogleAccount(customGoogleName, customGoogleEmail);
  };

  const handleOpenReviewForm = (orderId: string, productId: string) => {
    setReviewOrderId(orderId);
    setReviewProductId(productId);
    setReviewRating(5);
    setReviewComment(
      'Kualitas jamu dan oleh-oleh Asli Madura sangat autentik, kemasan rapi dan berkhasiat nyata!'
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
      city: orderCity || 'Surabaya, Jawa Timur',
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Akun Pengguna Google: Belanja, Review Pesanan & Menu Affiliate"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsAffiliateModalOpen(false)}
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] bg-[#F9FCFA] rounded-3xl shadow-2xl border border-slate-200/80 flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 bg-[#113628] text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#2E8B57] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#A7F3D0]" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5CC489] block">
                AKUN PENGGUNA GOOGLE · BELANJA, REVIEW PESANAN & AFFILIATE
              </span>
              <h2 className="text-base sm:text-lg font-extrabold truncate">
                {currentAffiliate
                  ? `Halo, ${currentAffiliate.displayName}`
                  : 'Masuk Akun Google: Belanja, Review Pesanan & Affiliate'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsAffiliateModalOpen(false)}
            aria-label="Tutup modal akun pengguna"
            className="min-h-[44px] min-w-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Logged-in 3-Tab Navigation Bar: Belanja | Pesanan & Review | Menu Affiliate */}
        {currentAffiliate && (
          <div className="px-5 pt-3 pb-2 bg-white border-b border-slate-200/80 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab('belanja')}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'belanja'
                  ? 'bg-[#113628] text-white shadow-2xs'
                  : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Belanja & Akun</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('pesanan')}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'pesanan'
                  ? 'bg-[#113628] text-white shadow-2xs'
                  : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span>Review Pesanan ({orders.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('affiliate')}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'affiliate'
                  ? 'bg-[#113628] text-white shadow-2xs'
                  : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d7ede1]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Menu Affiliate ({currentAffiliate.affiliateCode})</span>
            </button>
          </div>
        )}

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {!currentAffiliate ? (
            /* STATE 1: NOT LOGGED IN — UNIFIED GOOGLE LOGIN FOR BUYING, REVIEWING ORDERS & AFFILIATE */
            <div className="space-y-5">
              <div className="rounded-3xl bg-gradient-to-br from-[#113628] via-[#174936] to-[#2E8B57] text-white p-6 space-y-4 shadow-md">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[#A7F3D0] text-xs font-extrabold">
                  <Award className="w-3.5 h-3.5 text-[#C89B3C]" />
                  <span>1 AKUN GOOGLE UNTUK BELANJA, REVIEW & AFFILIATE</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
                  Login Praktis dengan Akun Google: Checkout Otomatis, Beri
                  Ulasan Pesanan & Komisi Affiliate {commissionPercent}%!
                </h3>

                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Cukup 1-klik masuk dengan Akun Google untuk menikmati kemudahan
                  belanja produk <strong>Asli Madura</strong>, memberi rating &
                  review pesanan yang langsung terverifikasi, serta mendapatkan{' '}
                  <strong>Kode Affiliate Pribadi</strong> berkomisi{' '}
                  <strong>{commissionPercent}%</strong> otomatis.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                    <p className="font-extrabold text-[#A7F3D0]">
                      1. Belanja & Checkout Cepat
                    </p>
                    <p className="text-white/75 text-[11px] mt-0.5">
                      Data nama pembeli terisi otomatis di keranjang checkout &
                      kupon promo siap pakai.
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                    <p className="font-extrabold text-[#A7F3D0]">
                      2. Review & Lacak Pesanan
                    </p>
                    <p className="text-white/75 text-[11px] mt-0.5">
                      Pantau resi pengiriman, beli lagi 1-klik, dan tulis ulasan
                      bintang produk pesanan Anda.
                    </p>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/10 border border-white/15">
                    <p className="font-extrabold text-[#A7F3D0]">
                      3. Menu Affiliate {commissionPercent}%
                    </p>
                    <p className="text-white/75 text-[11px] mt-0.5">
                      Link referral otomatis aktif, pantau klik & konversi, lalu
                      cairkan komisi ke Bank/E-Wallet.
                    </p>
                  </div>
                </div>
              </div>

              {/* Primary Google Sign-In CTA Card */}
              <div className="rounded-3xl bg-white p-6 border border-slate-200/80 shadow-xs space-y-4 text-center">
                <button
                  type="button"
                  disabled={isAuthLoading}
                  onClick={() => void loginWithGoogle()}
                  className="w-full min-h-[52px] px-6 py-3 rounded-full bg-white hover:bg-slate-50 text-[#13221B] border-2 border-slate-200 hover:border-[#113628] shadow-md flex items-center justify-center gap-3 text-sm font-extrabold transition-all active:scale-98 cursor-pointer"
                >
                  {/* Official Google "G" SVG Logo */}
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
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
                  <span>
                    {isAuthLoading
                      ? 'Menghubungkan Akun Google...'
                      : 'Masuk dengan Akun Google (Belanja, Review & Affiliate)'}
                  </span>
                </button>

                <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
                  <span>
                    Ingin masuk dengan nama & email Google pilihan Anda?
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowCustomForm((prev) => !prev)}
                    className="font-extrabold text-[#113628] hover:text-[#2E8B57] underline cursor-pointer"
                  >
                    {showCustomForm
                      ? 'Sembunyikan Form Cepat'
                      : 'Masuk Cepat dengan Nama & Email Google'}
                  </button>
                </div>

                {showCustomForm && (
                  <form
                    onSubmit={handleCustomQuickLogin}
                    className="p-4 rounded-2xl bg-[#E8F5EE] border border-[#2E8B57]/25 space-y-3 text-left"
                  >
                    <p className="text-xs font-extrabold text-[#113628]">
                      Login Praktis Akun Google (Aktifkan Belanja, Review &
                      Affiliate)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={customGoogleName}
                        onChange={(e) => setCustomGoogleName(e.target.value)}
                        placeholder="Nama Lengkap (mis: Budi Santoso)"
                        className="min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                      />
                      <input
                        type="email"
                        required
                        value={customGoogleEmail}
                        onChange={(e) => setCustomGoogleEmail(e.target.value)}
                        placeholder="Email Google (mis: budi@gmail.com)"
                        className="min-h-[42px] px-3.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full min-h-[44px] rounded-full bg-[#113628] hover:bg-[#1a4e3a] text-white text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      Aktifkan Akun Pembeli & Mitra Affiliate Sekarang
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            /* STATE 2: LOGGED IN — 3-IN-1 USER HUB (BELANJA | REVIEW PESANAN | MENU AFFILIATE) */
            <div className="space-y-5">
              {/* Persistent Profile Header Card */}
              <div className="rounded-3xl bg-white p-4 sm:p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  {currentAffiliate.photoURL ? (
                    <img
                      src={currentAffiliate.photoURL}
                      alt={currentAffiliate.displayName}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-2xl object-cover border-2 border-[#2E8B57]"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-[#113628] text-[#5CC489] flex items-center justify-center text-base font-extrabold shrink-0">
                      {currentAffiliate.displayName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#13221B]">
                        {currentAffiliate.displayName}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5EE] text-[#2E8B57] text-[10px] font-extrabold flex items-center gap-1">
                        <UserCheck className="w-3 h-3" />
                        <span>Pembeli & Affiliate Verified</span>
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B]">
                      {currentAffiliate.email}
                    </p>
                    <p className="text-xs font-bold text-[#113628] mt-0.5">
                      ID Affiliate:{' '}
                      <span className="font-mono px-2 py-0.5 rounded-lg bg-[#E8F5EE] text-[#113628]">
                        {currentAffiliate.affiliateCode}
                      </span>{' '}
                      · Saldo Komisi:{' '}
                      <span className="text-[#2E8B57] font-extrabold">
                        {formatRupiah(currentAffiliate.pendingCommission)}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void logoutUser()}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar Akun</span>
                </button>
              </div>

              {/* TAB 1: BELANJA & AKUN (BUYER EXPERIENCE) */}
              {activeTab === 'belanja' && (
                <div className="space-y-4">
                  {/* Quick Buyer Action Banner */}
                  <div className="rounded-3xl bg-gradient-to-br from-[#113628] to-[#1D543E] text-white p-5 space-y-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5CC489]">
                          CHECKOUT OTOMATIS TERHUBUNG AKUN GOOGLE
                        </span>
                        <h4 className="text-base font-extrabold">
                          Belanja Praktis Tanpa Input Ulang Data Penerima
                        </h4>
                        <p className="text-xs text-white/80">
                          Nama akun Anda (
                          <strong>{currentAffiliate.displayName}</strong>) dan
                          kode cashback affiliate otomatis terisi saat Anda
                          membuka Keranjang Checkout.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setIsAffiliateModalOpen(false);
                          setIsCartDrawerOpen(true);
                        }}
                        className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#5CC489] hover:bg-[#4eb57b] text-[#113628] text-xs font-extrabold flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-sm"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>
                          Buka Keranjang ({totalCartItems} Item)
                        </span>
                      </button>
                    </div>

                    {/* Active Vouchers for Logged-in Member */}
                    <div className="pt-3 border-t border-white/15 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-[#A7F3D0] flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" />
                        <span>Voucher Member Aktif:</span>
                      </span>
                      {coupons
                        .filter((c) => c.active)
                        .map((c) => (
                          <button
                            key={c.code}
                            type="button"
                            onClick={() =>
                              void handleCopyText(
                                c.code,
                                `coupon-${c.code}`,
                                `Kode Voucher ${c.code}`
                              )
                            }
                            className="px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-mono font-extrabold flex items-center gap-1.5 cursor-pointer"
                          >
                            <span>{c.code}</span>
                            <span className="font-sans font-normal text-white/80">
                              ({c.freeShipping ? 'Gratis Ongkir' : `-${c.discountPercent}%`})
                            </span>
                          </button>
                        ))}
                    </div>
                  </div>

                  {/* Quick Buy Recommended Bestsellers inside Account Modal */}
                  <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-extrabold text-[#13221B]">
                          Beli Cepat Produk Unggulan Asli Madura
                        </h4>
                        <p className="text-xs text-[#64748B]">
                          Klik + Beli untuk langsung memasukkan ke keranjang &
                          lanjut checkout
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('pesanan')}
                        className="text-xs font-extrabold text-[#2E8B57] hover:underline cursor-pointer"
                      >
                        Lihat Pesanan Saya →
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {products.slice(0, 4).map((prod) => {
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
                            className="p-3 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex items-center justify-between gap-3"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={imgSrc}
                                alt={prod.name}
                                loading="lazy"
                                decoding="async"
                                className="w-12 h-12 rounded-xl object-cover bg-[#E8F5EE] shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-extrabold text-[#13221B] truncate">
                                  {prod.name}
                                </p>
                                <p className="text-xs font-extrabold text-[#2E8B57] tabular-nums">
                                  {formatRupiah(prod.price)}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                addToCart(
                                  prod,
                                  prod.variants[0]?.name,
                                  prod.sizes[0]?.label,
                                  1,
                                  false
                                );
                              }}
                              className="min-h-[38px] px-3.5 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-[11px] font-extrabold shrink-0 cursor-pointer"
                            >
                              + Beli
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PESANAN & REVIEW SAYA (ORDER HISTORY + VERIFIED PRODUCT REVIEW) */}
              {activeTab === 'pesanan' && (
                <div className="space-y-4">
                  <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-extrabold text-[#13221B] flex items-center gap-1.5">
                          <PackageCheck className="w-4 h-4 text-[#2E8B57]" />
                          <span>
                            Riwayat Pesanan & Beri Review Produk ({orders.length})
                          </span>
                        </h4>
                        <p className="text-xs text-[#64748B]">
                          Beri rating bintang & ulasan pada produk yang Anda
                          pesan. Ulasan otomatis tampil di halaman detail
                          produk!
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setIsAffiliateModalOpen(false);
                          navigateTo('orders');
                        }}
                        className="min-h-[36px] px-3.5 rounded-full bg-[#E8F5EE] text-[#113628] text-xs font-extrabold hover:bg-[#d7ede1] cursor-pointer"
                      >
                        Halaman Lacak Resi Lengkap
                      </button>
                    </div>

                    <div className="space-y-3">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
                            <div>
                              <div className="flex items-center gap-2 text-xs">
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
                              </div>
                              <p className="text-xs font-bold text-[#13221B] mt-0.5">
                                Penerima: {order.customerName} ({order.customerCity})
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-xs font-extrabold text-[#113628] tabular-nums">
                                {formatRupiah(order.total)}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setIsAffiliateModalOpen(false);
                                  reorderItems(order);
                                }}
                                className="min-h-[36px] px-3 rounded-full bg-[#113628] text-white text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                              >
                                <RefreshCw className="w-3 h-3 text-[#5CC489]" />
                                <span>Beli Lagi</span>
                              </button>
                            </div>
                          </div>

                          {/* Ordered Products List with "Tulis Review" Button */}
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
                                          ({item.variantName} · {item.sizeLabel})
                                          x{item.quantity}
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
                                          className="min-h-[34px] px-3.5 rounded-full bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer"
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

                                  {/* Inline Interactive Star Rating & Review Form */}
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
                                              onClick={() =>
                                                setReviewRating(star)
                                              }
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
                </div>
              )}

              {/* TAB 3: MENU AFFILIATE OTOMATIS */}
              {activeTab === 'affiliate' && (
                <div className="space-y-5">
                  {/* Real-Time Affiliate KPI Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-2xl bg-white p-4 border border-slate-200/80 space-y-1">
                      <span className="text-[11px] font-semibold text-[#64748B] block">
                        Total Klik Link
                      </span>
                      <p className="text-xl font-extrabold text-[#13221B] tabular-nums">
                        {currentAffiliate.totalClicks} Klik
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-slate-200/80 space-y-1">
                      <span className="text-[11px] font-semibold text-[#64748B] block">
                        Pesanan Terafiliasi
                      </span>
                      <p className="text-xl font-extrabold text-[#113628] tabular-nums">
                        {currentAffiliate.totalConversions} Order
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#E8F5EE] p-4 border border-[#2E8B57]/30 space-y-1">
                      <span className="text-[11px] font-extrabold text-[#113628] block">
                        Komisi Siap Cair
                      </span>
                      <p className="text-xl font-extrabold text-[#2E8B57] tabular-nums">
                        {formatRupiah(currentAffiliate.pendingCommission)}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white p-4 border border-slate-200/80 space-y-1">
                      <span className="text-[11px] font-semibold text-[#64748B] block">
                        Total Sudah Cair
                      </span>
                      <p className="text-xl font-extrabold text-[#C89B3C] tabular-nums">
                        {formatRupiah(currentAffiliate.paidCommission)}
                      </p>
                    </div>
                  </div>

                  {/* Instant 1-Click Store Affiliate Link & WhatsApp Broadcast */}
                  <div className="rounded-3xl bg-[#113628] text-white p-5 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5CC489]">
                          LINK AFFILIATE TOKO UTAMA OTOMATIS
                        </span>
                        <h4 className="text-sm sm:text-base font-extrabold">
                          Bagikan Link Ini & Dapatkan Komisi {commissionPercent}%
                          Otomatis
                        </h4>
                      </div>
                      <Share2 className="w-5 h-5 text-[#5CC489] shrink-0" />
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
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
                          `Halo! Yuk cobain Jamu Keraton, Oleh-Oleh Khas (Kripik Tette, Petis Tuna, Rengginang Lorjuk) & Souvenir Batik Tulis *Asli Madura* langgananku. Dijamin 100% autentik & berizin resmi!\n\nPesan langsung lewat link resmiku (kode promo/referral *${currentAffiliate.affiliateCode}*): ${personalStoreLink}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 rounded-2xl bg-[#2E8B57] hover:bg-[#257649] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Share ke WA</span>
                      </a>
                    </div>
                  </div>

                  {/* Product-Specific Affiliate Share Links with Commission Preview */}
                  <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-3.5">
                    <div>
                      <h4 className="text-sm font-extrabold text-[#13221B] flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-[#2E8B57]" />
                        <span>
                          Share Link Affiliate Per Produk (Komisi Langsung{' '}
                          {commissionPercent}%)
                        </span>
                      </h4>
                      <p className="text-xs text-[#64748B]">
                        Pilih produk terlaris di bawah untuk menyalin link
                        affiliate produk spesifik
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
                      {products.slice(0, 8).map((prod) => {
                        const estCommission = calculateAffiliateCommission(
                          prod.price,
                          commissionPercent
                        );
                        const prodLink = buildAffiliateShareUrl(
                          baseOrigin,
                          currentAffiliate.affiliateCode,
                          prod.slug
                        );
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
                            className="p-2.5 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex items-center justify-between gap-2.5"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={imgSrc}
                                alt={prod.name}
                                loading="lazy"
                                decoding="async"
                                className="w-11 h-11 rounded-xl object-cover bg-[#E8F5EE] shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-extrabold text-[#13221B] truncate">
                                  {prod.name}
                                </p>
                                <p className="text-[11px] font-extrabold text-[#2E8B57]">
                                  Komisi +{formatRupiah(estCommission)} / pcs
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() =>
                                  void handleCopyText(
                                    prodLink,
                                    `prod-${prod.id}`,
                                    `Link Affiliate ${prod.name}`
                                  )
                                }
                                className="min-h-[38px] px-3 rounded-full bg-[#113628] hover:bg-[#1c523d] text-white text-[11px] font-extrabold flex items-center gap-1 cursor-pointer"
                              >
                                {copiedId === `prod-${prod.id}` ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-[#5CC489]" />
                                    <span>Disalin</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5 text-[#5CC489]" />
                                    <span>Link</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setIsAffiliateModalOpen(false);
                                  openProductDetail(prod.id);
                                }}
                                title="Buka halaman produk"
                                className="min-h-[38px] min-w-[38px] rounded-full bg-white border border-slate-200 text-[#13221B] flex items-center justify-center hover:bg-[#E8F5EE] cursor-pointer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Payout Bank / E-Wallet Settings & 1-Click Withdrawal Request */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <form
                      onSubmit={(e) => void handleSaveBank(e)}
                      className="md:col-span-7 rounded-3xl bg-white p-5 border border-slate-200/80 space-y-3"
                    >
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#2E8B57]" />
                        <h4 className="text-sm font-extrabold text-[#13221B]">
                          Rekening / E-Wallet Pencairan Komisi
                        </h4>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <div>
                          <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                            Bank / E-Wallet
                          </label>
                          <select
                            value={bankName}
                            onChange={(e) => setBankName(e.target.value)}
                            className="w-full min-h-[40px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                          >
                            <option value="BCA">Bank BCA</option>
                            <option value="Mandiri">Bank Mandiri</option>
                            <option value="BRI">Bank BRI</option>
                            <option value="BNI">Bank BNI</option>
                            <option value="DANA">E-Wallet DANA</option>
                            <option value="GoPay">E-Wallet GoPay</option>
                            <option value="OVO">E-Wallet OVO</option>
                            <option value="ShopeePay">ShopeePay</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                            No. Rekening / HP
                          </label>
                          <input
                            type="text"
                            required
                            value={bankAccountNumber}
                            onChange={(e) =>
                              setBankAccountNumber(e.target.value)
                            }
                            placeholder="0812xxxx / No Rek"
                            className="w-full min-h-[40px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-mono font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                            Atas Nama
                          </label>
                          <input
                            type="text"
                            required
                            value={bankAccountName}
                            onChange={(e) => setBankAccountName(e.target.value)}
                            placeholder="Nama Pemilik"
                            className="w-full min-h-[40px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full min-h-[42px] rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold transition-colors cursor-pointer"
                      >
                        Simpan Rekening Pencairan
                      </button>
                    </form>

                    {/* Request Payout Box */}
                    <div className="md:col-span-5 rounded-3xl bg-[#E8F5EE] p-5 border border-[#2E8B57]/30 flex flex-col justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#113628]">
                          <Wallet className="w-4 h-4 text-[#2E8B57]" />
                          <span>PENCAIRAN SALDO KOMISI</span>
                        </div>
                        <p className="text-2xl font-extrabold text-[#2E8B57] tabular-nums">
                          {formatRupiah(currentAffiliate.pendingCommission)}
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {currentAffiliate.payoutRequested
                            ? 'Status: Menunggu pencairan oleh Admin Toko'
                            : 'Cairkan kapan saja tanpa minimal penarikan.'}
                        </p>
                      </div>

                      {currentAffiliate.payoutRequested ? (
                        <div className="min-h-[42px] px-4 rounded-full bg-white text-[#2E8B57] border border-[#2E8B57]/30 text-xs font-extrabold flex items-center justify-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Pengajuan Pencairan Terkirim</span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => void requestAffiliatePayout()}
                          className="w-full min-h-[44px] rounded-full bg-[#2E8B57] hover:bg-[#237046] text-white text-xs font-extrabold shadow-sm transition-colors cursor-pointer"
                        >
                          Ajukan Pencairan Komisi Sekarang
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Commission History Table */}
                  {myCommissionHistory.length > 0 && (
                    <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-3">
                      <h4 className="text-sm font-extrabold text-[#13221B]">
                        Riwayat Transaksi & Komisi Affiliate Anda
                      </h4>
                      <div className="space-y-2">
                        {myCommissionHistory.map((item) => (
                          <div
                            key={item.id}
                            className="p-3 rounded-2xl bg-[#F9FCFA] border border-slate-200/70 flex items-center justify-between gap-3 text-xs"
                          >
                            <div>
                              <p className="font-extrabold text-[#13221B]">
                                Order #{item.orderId} · {item.customerName}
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
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
