import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { CourierService, Order } from '../types';
import {
  buildAdminWhatsAppUrl,
  calculateCartTotals,
  calculateShippingCost,
  downloadQrisImage,
  formatRupiah,
  generateProductSvgDataUri,
  generateQrisSvgDataUri,
  getShippingQuotes,
  searchShippingCities,
  SHIPPING_ORIGIN,
} from '../utils/commerce';

export const CartCheckoutDrawer: React.FC = () => {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cart,
    products,
    coupons,
    updateCartQuantity,
    removeFromCart,
    placeOrder,
    navigateTo,
    storeSettings,
    activeReferralCode,
    setActiveReferralCode,
    currentAffiliate,
    shippingProfile,
    preferredCouponCode,
    showToast,
  } = useStore();

  const [couponInput, setCouponInput] = useState(
    () => preferredCouponCode || ''
  );
  const [appliedCouponCode, setAppliedCouponCode] = useState<string>(
    () => preferredCouponCode || ''
  );
  const [affiliateCodeInput, setAffiliateCodeInput] = useState<string>(
    activeReferralCode || currentAffiliate?.affiliateCode || ''
  );
  const [courier, setCourier] = useState<CourierService>('J&T Express');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const cityComboboxRef = useRef<HTMLDivElement | null>(null);
  const [customerAddress, setCustomerAddress] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<Order['paymentMethod']>('QRIS Instan');
  const [formError, setFormError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const hasSavedShippingProfile = Boolean(
    shippingProfile.customerName ||
      shippingProfile.customerPhone ||
      shippingProfile.customerCity ||
      shippingProfile.customerAddress
  );

  const handleUseSavedShippingProfile = () => {
    setCustomerName(shippingProfile.customerName || '');
    setCustomerPhone(shippingProfile.customerPhone || '');
    setCustomerCity(shippingProfile.customerCity || '');
    setCustomerAddress(shippingProfile.customerAddress || '');
    setCourier(shippingProfile.preferredCourier || 'J&T Express');
    setPaymentMethod(shippingProfile.preferredPaymentMethod || 'QRIS Instan');
  };

  // Only sync active referral code when signed in (never auto-fill address inputs)
  React.useEffect(() => {
    if (currentAffiliate?.affiliateCode) {
      setAffiliateCodeInput((prev) => prev || currentAffiliate.affiliateCode);
    }
  }, [currentAffiliate]);

  React.useEffect(() => {
    if (preferredCouponCode) {
      setCouponInput(preferredCouponCode);
      setAppliedCouponCode(preferredCouponCode);
    }
  }, [preferredCouponCode]);

  React.useEffect(() => {
    if (!isCityDropdownOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (
        cityComboboxRef.current &&
        !cityComboboxRef.current.contains(event.target as Node)
      ) {
        setIsCityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isCityDropdownOpen]);

  const totalQty = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const estimatedWeightKg = useMemo(
    () => Math.max(1, Math.ceil(totalQty / 4)),
    [totalQty]
  );

  const filteredCityOptions = useMemo(
    () => searchShippingCities(customerCity, 25),
    [customerCity]
  );

  const shippingQuotes = useMemo(
    () =>
      getShippingQuotes({
        destination: customerCity || 'Kab. Pamekasan, Jawa Timur',
        weightKg: estimatedWeightKg,
      }),
    [customerCity, estimatedWeightKg]
  );

  const activeCoupon = useMemo(
    () =>
      coupons.find(
        (c) =>
          c.code.toUpperCase() === appliedCouponCode.toUpperCase() && c.active
      ) ?? null,
    [coupons, appliedCouponCode]
  );

  const shippingCost = useMemo(
    () => calculateShippingCost(courier, customerCity, totalQty),
    [courier, customerCity, totalQty]
  );

  const totals = useMemo(
    () => calculateCartTotals(cart, shippingCost, activeCoupon),
    [cart, shippingCost, activeCoupon]
  );

  // Admin-customizable QRIS image (falls back to official national QRIS SVG card)
  const qrisImageSrc = useMemo(
    () =>
      storeSettings.qrisImageUrl ||
      generateQrisSvgDataUri({
        merchantName: storeSettings.qrisMerchantName || storeSettings.storeName,
        nmid: storeSettings.qrisNmid || 'ID1026098812441',
      }),
    [
      storeSettings.qrisImageUrl,
      storeSettings.qrisMerchantName,
      storeSettings.qrisNmid,
      storeSettings.storeName,
    ]
  );

  if (!isCartDrawerOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedCouponCode(couponInput.trim().toUpperCase());
  };

  const handleDownloadQris = async (orderId?: string) => {
    const filename = orderId ? `QRIS-${orderId}.png` : 'QRIS-Asli-Madura.png';
    await downloadQrisImage(qrisImageSrc, filename);
    showToast('Gambar QRIS resmi berhasil diunduh.', 'success');
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !customerCity.trim() ||
      !customerAddress.trim()
    ) {
      setFormError(
        'Mohon lengkapi Nama, Nomor WhatsApp, Kota, dan Alamat Lengkap pengiriman.'
      );
      return;
    }

    setFormError('');

    const orderItems = cart.map((item) => {
      const prod = products.find((p) => p.id === item.productId);
      return {
        productId: item.productId,
        productName: prod?.name ?? 'Jamu Madura',
        variantName: item.variantName,
        sizeLabel: item.sizeLabel,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
      };
    });

    const effectiveRef = (
      affiliateCodeInput ||
      activeReferralCode ||
      currentAffiliate?.affiliateCode ||
      ''
    )
      .toUpperCase()
      .trim();

    if (effectiveRef) {
      setActiveReferralCode(effectiveRef);
    }

    const created = placeOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerCity: customerCity.trim(),
      customerAddress: customerAddress.trim(),
      courier,
      shippingCost: totals.finalShipping,
      paymentMethod,
      couponCode: totals.couponApplied ? activeCoupon?.code : undefined,
      discountAmount: totals.discountAmount,
      subtotal: totals.subtotal,
      total: totals.total,
      items: orderItems,
      affiliateCode: effectiveRef || undefined,
    });

    setCompletedOrder(created);
  };

  const buildWhatsAppReceiptUrl = (order: Order) => {
    const itemsList = order.items
      .map(
        (i) =>
          `• ${i.productName} (${i.variantName} - ${i.sizeLabel}) x${i.quantity} = ${formatRupiah(i.unitPrice * i.quantity)}`
      )
      .join('\n');
    const text = `Halo Admin *${storeSettings.storeName}*, saya ingin konfirmasi pesanan baru:\n\n*ID Pesanan:* ${order.id}\n*Nama:* ${order.customerName}\n*No. WA:* ${order.customerPhone}\n*Alamat:* ${order.customerAddress}, ${order.customerCity}\n*Asal Kirim:* ${SHIPPING_ORIGIN}\n*Kurir:* ${order.courier}\n*Metode Bayar:* ${order.paymentMethod}\n\n*Rincian Produk:*\n${itemsList}\n\n*Total Bayar:* ${formatRupiah(order.total)}\n\nMohon segera diproses, terima kasih!`;
    return buildAdminWhatsAppUrl(storeSettings.whatsappNumber, text);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja dan Checkout"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={() => {
          setIsCartDrawerOpen(false);
          setCompletedOrder(null);
        }}
        className="fixed inset-0 bg-black/50 transition-opacity"
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 w-full max-w-lg bg-[#F9FCFA] h-full shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Drawer Header */}
        <div className="px-4 sm:px-5 py-4 bg-white border-b border-slate-200/80 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-[#E8F5EE] text-[#113628] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold text-[#13221B] truncate">
                {completedOrder
                  ? 'Pesanan Berhasil Dibuat'
                  : 'Keranjang & Checkout Cepat'}
              </h2>
              <p className="text-[11px] sm:text-xs text-[#64748B] truncate">
                {completedOrder
                  ? `ID Pesanan: ${completedOrder.id}`
                  : `${totalQty} produk · Dikirim dari Kec. Pamekasan (69315)`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsCartDrawerOpen(false);
              setCompletedOrder(null);
            }}
            aria-label="Tutup keranjang"
            className="min-h-[44px] min-w-[44px] rounded-full bg-[#F9FCFA] border border-slate-200 flex items-center justify-center text-[#13221B] hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {completedOrder ? (
            <div className="bg-white rounded-3xl p-6 border border-[#2E8B57]/25 shadow-xs space-y-4">
              <div className="flex items-center gap-3 text-[#2E8B57]">
                <CheckCircle2 className="w-10 h-10 shrink-0" />
                <div>
                  <span className="text-xs font-bold text-[#2E8B57]">
                    TERKONFIRMASI
                  </span>
                  <h3 className="text-lg font-extrabold text-[#13221B]">
                    Terima kasih, {completedOrder.customerName}!
                  </h3>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#E8F5EE] space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Nomor Pesanan:</span>
                  <span className="font-mono font-bold text-[#113628]">
                    {completedOrder.id}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Metode Pembayaran:</span>
                  <span className="font-bold text-[#13221B]">
                    {completedOrder.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#64748B]">Kurir Pengiriman:</span>
                  <span className="font-semibold text-[#13221B]">
                    {completedOrder.courier}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#113628]/10 text-sm">
                  <span className="font-bold text-[#13221B]">Total Bayar:</span>
                  <span className="font-extrabold text-[#113628] tabular-nums">
                    {formatRupiah(completedOrder.total)}
                  </span>
                </div>
              </div>

              {/* Larger, Clean QRIS Card with Download Icon on Order Confirmation */}
              <div className="p-5 rounded-3xl bg-[#F9FCFA] border border-[#2E8B57]/25 text-center space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#113628]">
                    <QrCode className="w-4 h-4 text-[#2E8B57]" />
                    <span>
                      QRIS Resmi{' '}
                      {storeSettings.qrisMerchantName || storeSettings.storeName}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadQris(completedOrder.id)}
                    aria-label="Unduh gambar QRIS pembayaran"
                    title="Unduh Gambar QRIS"
                    className="w-10 h-10 rounded-full bg-[#E8F5EE] hover:bg-[#d5ebdf] text-[#113628] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-[11px] font-mono text-[#64748B]">
                  NMID: {storeSettings.qrisNmid || 'ID1026098812441'} · Bebas
                  Biaya Admin
                </p>
                <div className="w-64 sm:w-72 max-w-full mx-auto rounded-2xl bg-white border border-slate-200 shadow-sm p-3">
                  <img
                    src={qrisImageSrc}
                    alt={`QRIS ${storeSettings.storeName}`}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto object-contain rounded-xl"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadQris(completedOrder.id)}
                  className="min-h-[44px] px-5 rounded-full bg-[#113628] hover:bg-[#1a523c] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#5CC489]" />
                  <span>Unduh Gambar QRIS</span>
                </button>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={buildWhatsAppReceiptUrl(completedOrder)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[48px] rounded-full bg-[#2E8B57] hover:bg-[#257347] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim Struk Pesanan ke WhatsApp Admin</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setCompletedOrder(null);
                    setIsCartDrawerOpen(false);
                    navigateTo('orders');
                  }}
                  className="w-full min-h-[48px] rounded-full bg-[#113628] hover:bg-[#194b38] text-white font-bold text-xs flex items-center justify-center transition-colors cursor-pointer"
                >
                  Lihat & Lacak Status Pesanan
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="text-center py-14 px-4 bg-white rounded-3xl border border-slate-100 space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-[#E8F5EE] text-[#113628] mx-auto flex items-center justify-center">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#13221B]">
                  Keranjang Belanja Masih Kosong
                </h3>
                <p className="text-xs text-[#64748B] max-w-xs mx-auto">
                  Pilih jamu racikan keraton, oleh-oleh khas, atau souvenir
                  eksklusif Asli Madura untuk keluarga dan relasi Anda.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartDrawerOpen(false)}
                className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#113628] text-white text-xs font-bold hover:bg-[#1b4e3a] transition-colors cursor-pointer"
              >
                Mulai Belanja Sekarang
              </button>
            </div>
          ) : (
            <>
              {/* 1. Cart Items List */}
              <div className="space-y-3">
                {cart.map((item) => {
                  const prod = products.find((p) => p.id === item.productId);
                  if (!prod) return null;
                  const thumbSvg =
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
                      key={item.cartItemId}
                      className="p-3.5 rounded-3xl bg-white border border-slate-200/70 flex items-start gap-3"
                    >
                      <img
                        src={thumbSvg}
                        alt={prod.name}
                        loading="lazy"
                        decoding="async"
                        className="w-16 h-16 rounded-2xl bg-[#E8F5EE] object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-[#13221B] leading-snug line-clamp-2">
                              {prod.name}
                            </h4>
                            <p className="text-[11px] text-[#64748B] mt-0.5 line-clamp-1">
                              {item.variantName} · {item.sizeLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.cartItemId)}
                            aria-label={`Hapus ${prod.name} dari keranjang`}
                            className="w-8 h-8 -mt-1 -mr-1 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <p className="text-[13px] font-extrabold text-[#2E8B57] tabular-nums">
                            {formatRupiah(item.unitPrice * item.quantity)}
                          </p>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.cartItemId, -1)
                              }
                              aria-label={`Kurangi jumlah ${prod.name}`}
                              className="w-9 h-9 rounded-full bg-[#E8F5EE] text-[#113628] flex items-center justify-center hover:bg-[#d5ebdf] cursor-pointer transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums text-[#13221B]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.cartItemId, 1)
                              }
                              aria-label={`Tambah jumlah ${prod.name}`}
                              className="w-9 h-9 rounded-full bg-[#113628] text-white flex items-center justify-center hover:bg-[#1c523d] cursor-pointer transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 2. Clean Voucer Input Column (Daftar kode tersedia di menu Voucer Beranda) */}
              <div className="p-4 rounded-3xl bg-white border border-slate-200/70 space-y-2.5">
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) =>
                      setCouponInput(e.target.value.toUpperCase())
                    }
                    placeholder="Masukkan kode voucer (lihat Voucer di Beranda)"
                    aria-label="Kolom kode voucer"
                    className="min-w-0 flex-1 min-h-[44px] px-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold uppercase focus:outline-none focus:border-[#113628]"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-4 rounded-2xl bg-[#113628] text-white text-xs font-bold hover:bg-[#194c38] transition-colors shrink-0 cursor-pointer"
                  >
                    Pakai
                  </button>
                </form>

                {appliedCouponCode && !activeCoupon && (
                  <p className="text-[11px] font-medium text-amber-700">
                    Kode voucer &ldquo;{appliedCouponCode}&rdquo; tidak
                    ditemukan atau sudah tidak aktif. Cek daftar kode terbaru di
                    menu Voucer pada halaman Beranda.
                  </p>
                )}

                {totals.couponMessage && (
                  <p
                    className={`text-[11px] font-medium ${
                      totals.couponApplied
                        ? 'text-[#2E8B57]'
                        : 'text-amber-700'
                    }`}
                  >
                    {totals.couponMessage}
                  </p>
                )}

                {/* Automatic Affiliate Referral Attribution Input */}
                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="checkout-affiliate-ref"
                    className="text-[11px] font-bold text-[#64748B]"
                  >
                    Kode Affiliate (Opsional):
                  </label>
                  <input
                    id="checkout-affiliate-ref"
                    type="text"
                    value={
                      affiliateCodeInput ||
                      activeReferralCode ||
                      currentAffiliate?.affiliateCode ||
                      ''
                    }
                    onChange={(e) =>
                      setAffiliateCodeInput(e.target.value.toUpperCase())
                    }
                    placeholder="Mis: MADURA-AUF001"
                    className="min-w-0 w-full sm:w-44 min-h-[36px] px-2.5 rounded-xl bg-[#F9FCFA] border border-slate-200 text-[11px] font-mono font-bold uppercase text-[#113628]"
                  />
                </div>
              </div>

              {/* 3. 1-Page Ultra-Simple Checkout Form + Live Customizable QRIS Preview */}
              <form
                id="one-page-checkout-form"
                onSubmit={handleCheckoutSubmit}
                className="p-4 rounded-3xl bg-white border border-slate-200/70 space-y-3.5"
              >
                <div className="flex items-center gap-2 pb-1 border-b border-slate-100">
                  <Truck className="w-4 h-4 text-[#2E8B57] shrink-0" />
                  <h3 className="text-xs font-extrabold text-[#13221B]">
                    Data Pengiriman & Pilihan Ongkos Kirim
                  </h3>
                </div>

                {/* Fixed Shipping Origin Banner */}
                <div className="p-2.5 rounded-2xl bg-[#F9FCFA] border border-[#2E8B57]/20 flex items-start gap-2 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#2E8B57] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="font-extrabold text-[#2E8B57] block">
                      Pengiriman Dari:
                    </span>
                    <span className="font-semibold text-[#13221B] leading-snug break-words">
                      {SHIPPING_ORIGIN}
                    </span>
                  </div>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800"
                  >
                    {formError}
                  </div>
                )}

                {hasSavedShippingProfile && (
                  <button
                    type="button"
                    onClick={handleUseSavedShippingProfile}
                    className="w-full min-h-[40px] px-3 rounded-xl bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#2E8B57]" />
                    <span>Isi dari Alamat Tersimpan (Opsional)</span>
                  </button>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-[11px] font-bold text-[#13221B] mb-1"
                    >
                      Nama Penerima
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      autoComplete="off"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Contoh: Ibu Siti Rahma"
                      className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs focus:outline-none focus:border-[#113628]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-[11px] font-bold text-[#13221B] mb-1"
                    >
                      Nomor WhatsApp Aktif
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      autoComplete="off"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs focus:outline-none focus:border-[#113628]"
                    />
                  </div>
                </div>

                {/* Searchable Kota / Kabupaten Tujuan Combobox with Live Shipping Rates */}
                <div ref={cityComboboxRef} className="relative">
                  <label
                    htmlFor="checkout-city"
                    className="block text-[11px] font-bold text-[#13221B] mb-1"
                  >
                    Kota / Kabupaten Tujuan (Ongkir otomatis terhitung)
                  </label>
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      autoComplete="off"
                      role="combobox"
                      aria-expanded={isCityDropdownOpen}
                      aria-controls="checkout-city-listbox"
                      aria-autocomplete="list"
                      value={customerCity}
                      onFocus={() => setIsCityDropdownOpen(true)}
                      onChange={(e) => {
                        setCustomerCity(e.target.value);
                        setIsCityDropdownOpen(true);
                      }}
                      placeholder="Ketik & pilih Kota/Kabupaten (mis: Surabaya, Bandung, Jakarta, Medan)..."
                      className="w-full min-h-[44px] pl-9 pr-16 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold text-[#13221B] focus:outline-none focus:border-[#113628]"
                    />
                    <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
                      {customerCity && (
                        <button
                          type="button"
                          onClick={() => {
                            setCustomerCity('');
                            setIsCityDropdownOpen(true);
                          }}
                          aria-label="Hapus kota tujuan"
                          className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setIsCityDropdownOpen((prev) => !prev)
                        }
                        aria-label="Buka daftar kota dan kabupaten tujuan"
                        className="w-8 h-8 rounded-full flex items-center justify-center text-[#113628] hover:bg-[#E8F5EE] cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isCityDropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {isCityDropdownOpen && (
                    <div
                      id="checkout-city-listbox"
                      role="listbox"
                      aria-label="Pilihan Kota dan Kabupaten Tujuan"
                      className="absolute z-30 left-0 right-0 mt-1.5 rounded-2xl bg-white border border-slate-200 shadow-xl max-h-60 overflow-y-auto divide-y divide-slate-100"
                    >
                      {filteredCityOptions.length === 0 ? (
                        <div className="p-3 text-xs text-[#64748B]">
                          Kota tidak ada di daftar cepat — tarif tetap dihitung
                          otomatis berdasarkan nama wilayah yang Anda ketik.
                        </div>
                      ) : (
                        filteredCityOptions.map((option) => {
                          const optionQuotes = getShippingQuotes({
                            destination: option.label,
                            weightKg: estimatedWeightKg,
                          });
                          const lowestRate = Math.min(
                            ...optionQuotes.map((q) => q.cost)
                          );
                          const isCurrent =
                            customerCity.trim().toLowerCase() ===
                            option.label.toLowerCase();

                          return (
                            <button
                              key={option.id}
                              type="button"
                              role="option"
                              aria-selected={isCurrent}
                              onClick={() => {
                                setCustomerCity(option.label);
                                if (
                                  option.zone !== 'madura' &&
                                  option.zone !== 'jatim' &&
                                  courier === 'Lokal Madura/Jatim'
                                ) {
                                  setCourier('J&T Express');
                                }
                                setIsCityDropdownOpen(false);
                              }}
                              className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isCurrent
                                  ? 'bg-[#E8F5EE]'
                                  : 'hover:bg-[#F9FCFA]'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-extrabold text-[#13221B] truncate">
                                  {option.name}
                                </p>
                                <p className="text-[10px] text-[#64748B] truncate">
                                  {option.province}
                                  {option.postalHint
                                    ? ` · Kode Pos ${option.postalHint}`
                                    : ''}
                                </p>
                              </div>
                              <span className="text-[11px] font-extrabold text-[#2E8B57] tabular-nums shrink-0">
                                Mulai {formatRupiah(lowestRate)}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>

                {/* Interactive Selectable Shipping Options (J&T, J&T Kargo, JNE, SiCepat, AnterAja, Pos, Lokal) */}
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-[#13221B]">
                      Pilih Ekspedisi & Ongkos Kirim ({estimatedWeightKg} kg)
                    </span>
                    <span className="text-[10px] font-semibold text-[#2E8B57]">
                      J&amp;T · J&amp;T Kargo · JNE · Lainnya
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto pr-0.5">
                    {shippingQuotes.map((quote) => {
                      const isSelected = courier === quote.courier;
                      return (
                        <button
                          key={quote.courier}
                          type="button"
                          onClick={() => setCourier(quote.courier)}
                          aria-pressed={isSelected}
                          className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                            isSelected
                              ? 'bg-[#E8F5EE] border-[#113628] shadow-2xs'
                              : 'bg-[#F9FCFA] border-slate-200/80 hover:border-[#2E8B57]/40'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-xs font-extrabold text-[#13221B]">
                                {quote.courier}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                                  quote.category === 'Kargo'
                                    ? 'bg-amber-100 text-amber-900'
                                    : quote.category === 'Ekspres'
                                      ? 'bg-emerald-100 text-emerald-900'
                                      : 'bg-white text-[#64748B] border border-slate-200'
                                }`}
                              >
                                {quote.category}
                              </span>
                            </div>
                            <p className="text-[10px] text-[#64748B] flex items-center gap-1 mt-0.5">
                              <Clock className="w-3 h-3 text-[#2E8B57] shrink-0" />
                              <span className="truncate">
                                {quote.etd} · {quote.serviceName}
                              </span>
                            </p>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="text-xs font-extrabold text-[#113628] tabular-nums whitespace-nowrap">
                              {formatRupiah(quote.cost)}
                            </p>
                            {isSelected && (
                              <span className="text-[10px] font-extrabold text-[#2E8B57]">
                                Dipilih ✓
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-[11px] font-bold text-[#13221B] mb-1"
                  >
                    Alamat Lengkap & Patokan
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan..."
                    className="w-full p-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs focus:outline-none focus:border-[#113628]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-payment"
                    className="block text-[11px] font-bold text-[#13221B] mb-1"
                  >
                    Metode Pembayaran Lokal
                  </label>
                  <select
                    id="checkout-payment"
                    value={paymentMethod}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value as Order['paymentMethod'])
                    }
                    className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#113628]"
                  >
                    <option value="QRIS Instan">
                      QRIS Instan (Bebas Biaya Admin)
                    </option>
                    <option value="COD (Bayar di Tempat)">
                      COD (Bayar di Tempat Saat Kurir Tiba)
                    </option>
                    <option value="Transfer VA BCA">
                      Transfer Virtual Account BCA
                    </option>
                    <option value="Transfer VA Mandiri / BRI">
                      Transfer Virtual Account Mandiri / BRI
                    </option>
                    <option value="GoPay / OVO / DANA">
                      E-Wallet (GoPay / OVO / DANA)
                    </option>
                  </select>
                </div>

                {/* Larger, Clean QRIS Payment Image Box with Download Icon Button */}
                <div className="p-4 sm:p-5 rounded-3xl bg-[#F9FCFA] border border-[#2E8B57]/25 space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#113628]">
                        <QrCode className="w-4 h-4 text-[#2E8B57] shrink-0" />
                        <span>QRIS Pembayaran Toko</span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#2E8B57] block mt-0.5">
                        NMID: {storeSettings.qrisNmid || 'ID1026098812441'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDownloadQris()}
                      aria-label="Unduh gambar QRIS toko"
                      title="Unduh Gambar QRIS"
                      className="w-10 h-10 rounded-full bg-[#E8F5EE] hover:bg-[#d5ebdf] text-[#113628] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="w-64 sm:w-72 max-w-full mx-auto rounded-2xl bg-white border border-slate-200 p-3 shadow-sm">
                    <img
                      src={qrisImageSrc}
                      alt={`QRIS ${storeSettings.storeName}`}
                      loading="eager"
                      decoding="async"
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  </div>

                  <div className="text-center space-y-2">
                    <p className="text-xs font-extrabold text-[#13221B]">
                      {storeSettings.qrisMerchantName ||
                        storeSettings.storeName}
                    </p>
                    <p className="text-[11px] text-[#64748B] leading-relaxed">
                      Scan atau unduh gambar QRIS di atas melalui M-Banking /
                      E-Wallet sesuai nominal{' '}
                      <strong className="text-[#113628]">
                        {formatRupiah(totals.total)}
                      </strong>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => handleDownloadQris()}
                      className="min-h-[44px] px-5 rounded-full bg-[#113628] hover:bg-[#1a523c] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#5CC489]" />
                      <span>Unduh Gambar QRIS</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* 4. Order Summary Box */}
              <div className="p-4 rounded-3xl bg-[#E8F5EE] space-y-2 text-xs">
                <div className="flex justify-between text-[#13221B]">
                  <span>Subtotal Produk ({totalQty} item)</span>
                  <span className="font-bold tabular-nums">
                    {formatRupiah(totals.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#13221B]">
                  <span>Estimasi Ongkir ({courier})</span>
                  <span className="font-bold tabular-nums">
                    {totals.finalShipping === 0
                      ? 'GRATIS'
                      : formatRupiah(totals.finalShipping)}
                  </span>
                </div>
                {totals.discountAmount > 0 && (
                  <div className="flex justify-between text-[#2E8B57] font-semibold">
                    <span>Diskon Kupon ({activeCoupon?.code})</span>
                    <span className="tabular-nums">
                      - {formatRupiah(totals.discountAmount)}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-[#113628]/15 flex justify-between items-center text-sm">
                  <span className="font-extrabold text-[#113628]">
                    Total Pembayaran
                  </span>
                  <span className="text-base font-extrabold text-[#113628] tabular-nums">
                    {formatRupiah(totals.total)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer CTA */}
        {!completedOrder && cart.length > 0 && (
          <div className="p-4 bg-white border-t border-slate-200/80">
            <button
              type="submit"
              form="one-page-checkout-form"
              className="w-full min-h-[48px] rounded-full bg-[#113628] hover:bg-[#194d39] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform active:scale-98 cursor-pointer"
            >
              <span>Konfirmasi Pesanan · {formatRupiah(totals.total)}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
