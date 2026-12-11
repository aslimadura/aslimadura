import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  Copy,
  ImagePlus,
  Loader2,
  Lock,
  Package,
  Plus,
  Printer,
  QrCode,
  RotateCcw,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
  Trash2,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type {
  BenefitCategory,
  Coupon,
  HerbalArticle,
  HeroBanner,
  Order,
  OrderStatus,
  Product,
} from '../types';
import {
  calculateAffiliateCommission,
  calculateDiscountPercent,
  computeAdminKPIs,
  computeAffiliateMetrics,
  formatRupiah,
  generateProductSvgDataUri,
  generateQrisSvgDataUri,
  getProductAffiliateConfig,
} from '../utils/commerce';

type AdminTab =
  | 'overview'
  | 'products'
  | 'articles'
  | 'orders'
  | 'affiliates'
  | 'settings';

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    orders,
    coupons,
    heroBanners,
    articles,
    storeSettings,
    isAdminUnlocked,
    setIsAdminUnlocked,
    saveProduct,
    deleteProduct,
    updateOrderStatus,
    saveHeroBanner,
    saveCoupon,
    deleteCoupon,
    saveArticle,
    deleteArticle,
    updateStoreSettings,
    resetDemoData,
    openProductDetail,
    affiliates,
    affiliateCommissions,
    approveAffiliatePayout,
  } = useStore();

  const [pinInput, setPinInput] = useState('1234');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [printingOrder, setPrintingOrder] = useState<Order | null>(null);

  // Quick Filter & Search State for Admin Convenience
  const [productSearch, setProductSearch] = useState('');
  const [productCatFilter, setProductCatFilter] = useState<string>('ALL');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('ALL');

  // Product Form State (Mobile-First Practical Tabbed Editor)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productEditorTab, setProductEditorTab] = useState<'utama' | 'lanjutan'>(
    'utama'
  );
  const [aiGenerating, setAiGenerating] = useState(false);

  // Blog "Tahukah Kamu" Article Form State
  const [editingArticle, setEditingArticle] = useState<HerbalArticle | null>(
    null
  );

  // New Coupon Form State
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPercent, setNewCouponPercent] = useState(10);
  const [newCouponMin, setNewCouponMin] = useState(50000);
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // Store Settings & QRIS Form State
  const [settingsForm, setSettingsForm] = useState(storeSettings);

  // Selected Hero Banner Slide to Edit
  const [selectedBannerIdx, setSelectedBannerIdx] = useState<number>(0);
  const [bannerForm, setBannerForm] = useState<HeroBanner>(
    heroBanners[0] ?? {
      id: 'hero-1',
      headlineLine1: 'Sehat Alami.',
      headlineLine2: 'Bugar Setiap Hari.',
      subtitle: 'Racikan Rimpang Murni Warisan Keraton Madura',
      ctaText: 'Belanja Sekarang',
      targetCategory: 'Populer',
      badgeText: '100% Asli Madura',
      featuredProductId: products[0]?.id ?? 'jamu-empot-super',
    }
  );

  const filteredAdminProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (productCatFilter !== 'ALL' && p.category !== productCatFilter) {
        return false;
      }
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.bpomNumber.toLowerCase().includes(q)
      );
    });
  }, [products, productSearch, productCatFilter]);

  const filteredAdminOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      if (orderStatusFilter !== 'ALL' && o.status !== orderStatusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerCity.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q)
      );
    });
  }, [orders, orderSearch, orderStatusFilter]);

  const openProductEditor = (prod: Product) => {
    const aff = getProductAffiliateConfig(
      prod,
      storeSettings.affiliateCommissionPercent ?? 10
    );
    setEditingProduct({
      ...prod,
      affiliateEnabled: aff.enabled,
      affiliateCommissionRate:
        prod.affiliateCommissionRate ??
        (aff.enabled
          ? aff.ratePercent
          : (storeSettings.affiliateCommissionPercent ?? 10)),
    });
    setProductEditorTab('utama');
  };

  const handleDuplicateProduct = (source: Product) => {
    const ts = Date.now();
    const cloned: Product = {
      ...source,
      id: `${source.id}-copy-${ts}`,
      slug: `${source.slug}-${ts}`,
      name: `${source.name} (Salinan)`,
    };
    saveProduct(cloned);
    openProductEditor(cloned);
  };

  const handleApplyProductPreset = (
    presetType: 'jamu' | 'oleholeh' | 'souvenir'
  ) => {
    if (!editingProduct) return;
    if (presetType === 'jamu') {
      setEditingProduct({
        ...editingProduct,
        category: 'Stamina',
        subcategory: 'Racikan Rimpang Keraton Madura',
        bpomNumber: 'POM TR 233019881',
        halalNumber: 'ID3511000182999',
        benefits: [
          'Membantu memelihara stamina dan daya tahan tubuh harian secara alami',
          'Membantu meredakan pegal linu dan menyegarkan metabolisme tubuh',
          'Diolah higienis berstandar CPOTB tanpa Bahan Kimia Obat (Non-BKO)',
        ],
        dosage: [
          'Minum 2 kali sehari @ 2 kapsul pagi dan malam setelah makan.',
          'Konsumsi bersama air putih hangat untuk penyerapan optimal.',
        ],
        factSheet: [
          { label: 'Asal Produk', value: 'Pusat Produk Asli Madura · Pamekasan' },
          { label: 'Izin Edar', value: 'POM TR 233019881 · Halal MUI' },
          { label: 'Kemasan Mitra', value: 'Tersedia Eceran, Mitra 10 Pcs & Distributor 30 Pcs' },
        ],
      });
    } else if (presetType === 'oleholeh') {
      setEditingProduct({
        ...editingProduct,
        category: 'Oleh-Oleh',
        subcategory: 'Kuliner & Camilan Khas Pamekasan Madura',
        bpomNumber: 'P-IRT 2063528010442-28',
        halalNumber: 'ID3511000194421',
        benefits: [
          'Rasa gurih autentik khas pesisir Madura tanpa bahan pengawet buatan',
          'Dikemas kedap udara (vacuum sealed) tahan kirim ke seluruh Indonesia',
          'Cocok untuk buah tangan keluarga, camilan harian, dan hampers oleh-oleh',
        ],
        dosage: [
          'Siap disantap langsung atau disajikan bersama hidangan keluarga.',
          'Simpan di wadah tertutup rapat setelah kemasan dibuka agar tetap renyah.',
        ],
        factSheet: [
          { label: 'Asal Produksi', value: 'Kabupaten Pamekasan, Provinsi Jawa Timur' },
          { label: 'Sertifikasi Pangan', value: 'P-IRT Resmi & Halal Indonesia' },
          { label: 'Daya Tahan Simpan', value: '6 Bulan dalam kemasan kedap udara' },
        ],
      });
    } else {
      setEditingProduct({
        ...editingProduct,
        category: 'Souvenir',
        subcategory: 'Kriya Batik Tulis & Hampers VIP Pamekasan',
        bpomNumber: 'SNI Kriya Batik Tulis Madura',
        halalNumber: 'Kriya Asli Pamekasan',
        benefits: [
          'Motif eksklusif warisan perajin Batik Tulis Kabupaten Pamekasan Madura',
          'Pewarnaan tajam berkualitas tinggi di atas kain katun primisima halus',
          'Dikemas dalam Box Hampers VIP eksklusif lengkap kartu ucapan',
        ],
        dosage: [
          'Cuci lembut dengan tangan menggunakan sabun khusus batik (lerak) pada pencucian pertama.',
          'Jemur di tempat teduh dan setrika dengan suhu sedang.',
        ],
        factSheet: [
          { label: 'Sentra Kriya', value: 'Kabupaten Pamekasan, Provinsi Jawa Timur' },
          { label: 'Material Utama', value: 'Katun Primisima Halus / Box Eksklusif' },
          { label: 'Kegunaan', value: 'Cendera Mata Korporat, Kado VIP & Koleksi Budaya' },
        ],
      });
    }
  };

  const kpis = useMemo(
    () => computeAdminKPIs(orders, products),
    [orders, products]
  );

  const affiliateMetrics = useMemo(
    () => computeAffiliateMetrics(affiliates, affiliateCommissions),
    [affiliates, affiliateCommissions]
  );

  const handleSelectBannerSlide = (idx: number) => {
    setSelectedBannerIdx(idx);
    if (heroBanners[idx]) {
      setBannerForm(heroBanners[idx]);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === storeSettings.adminPin) {
      setIsAdminUnlocked(true);
      setPinError('');
    } else {
      setPinError(`PIN salah. Gunakan PIN demo: ${storeSettings.adminPin}`);
    }
  };

  const handleStartAddProduct = () => {
    const template: Product = {
      id: `jamu-${Date.now()}`,
      slug: `racikan-madura-${Date.now()}`,
      name: 'Racikan Rempah Keraton Baru',
      subcategory: 'Kesehatan & Kebugaran Alami',
      category: 'Stamina',
      isPopular: true,
      isBestSeller: false,
      price: 55000,
      originalPrice: 68000,
      stock: 25,
      rating: 4.9,
      reviewCount: 18,
      bpomNumber: 'POM TR 233001122',
      halalNumber: 'ID3511000182999',
      shortDescription:
        'Racikan rimpang Kunyit, Temulawak, dan Jahe Merah asli Madura untuk membantu memelihara stamina harian.',
      description:
        'Diracik secara higienis dari rimpang pilihan petani Sumenep Madura untuk membantu memelihara kebugaran, meredakan rasa letih, dan menjaga daya tahan tubuh secara alami.',
      benefits: [
        'Membantu memelihara stamina dan kesegaran tubuh secara alami',
        'Membantu menghangatkan tubuh dan meredakan pegal ringan',
        'Diolah higienis tanpa bahan pengawet sintetis dengan standar CPOTB',
      ],
      composition: [
        {
          name: 'Jahe Merah Madura',
          latinName: 'Zingiber officinale var. rubrum',
          percentage: '50%',
          functionSummary: 'Menghangatkan tubuh dan memelihara stamina',
        },
        {
          name: 'Temulawak Tua',
          latinName: 'Curcuma xanthorrhiza',
          percentage: '50%',
          functionSummary: 'Menjaga kebugaran metabolisme dan fungsi hati',
        },
      ],
      dosage: [
        'Minum 2 kali sehari @ 2 kapsul setelah makan pagi dan malam.',
        'Perbanyak konsumsi air putih hangat.',
      ],
      factSheet: [
        { label: 'Manfaat Utama', value: 'Membantu memelihara stamina harian' },
        {
          label: 'Bahan Aktif',
          value: 'Zingiber officinale var. rubrum, Curcuma xanthorrhiza',
        },
        {
          label: 'Izin Edar & Halal',
          value: 'POM TR 233001122 · Halal MUI ID3511000182999',
        },
        {
          label: 'Paket Kemitraan',
          value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
        },
      ],
      variants: products[0]?.variants ?? [
        {
          id: 'v-kapsul',
          name: 'Kapsul',
          priceDelta: 0,
          formStyle: 'jar',
          accentHex: '#2E8B57',
        },
        {
          id: 'v-serbuk',
          name: 'Serbuk Seduh',
          priceDelta: -5000,
          formStyle: 'pouch',
          accentHex: '#C89B3C',
        },
        {
          id: 'v-cair',
          name: 'Cair Siap Minum',
          priceDelta: 5000,
          formStyle: 'bottle',
          accentHex: '#113628',
        },
      ],
      sizes: [
        { id: 's-30', label: 'Isi 30', priceMultiplier: 1 },
        { id: 's-60', label: 'Isi 60', priceMultiplier: 1.75 },
        { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
        {
          id: 's-mitra',
          label: 'Paket Mitra (10 Pcs)',
          priceMultiplier: 7.5,
        },
        {
          id: 's-distributor',
          label: 'Paket Distributor (30 Pcs)',
          priceMultiplier: 19.5,
        },
      ],
      reviews: products[0]?.reviews ?? [],
      visualConfig: {
        primaryColor: '#113628',
        accentColor: '#5CC489',
        capColor: '#C89B3C',
        formType: 'bottle',
        badgeLabel: 'Racikan Baru',
      },
      affiliateEnabled: true,
      affiliateCommissionRate: storeSettings.affiliateCommissionPercent ?? 10,
    };
    setEditingProduct(template);
    setProductEditorTab('utama');
  };

  const handleStartAddArticle = () => {
    const now = new Date();
    const months = [
      'Januari',
      'Februari',
      'Maret',
      'April',
      'Mei',
      'Juni',
      'Juli',
      'Agustus',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];
    const formattedDate = `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    const newArt: HerbalArticle = {
      id: `art-${Date.now()}`,
      slug: `tahukah-kamu-jamu-madura-${Date.now()}`,
      title:
        'Tahukah Kamu: Rahasia Rimpang Tanah Kapur Madura untuk Kebugaran Keluarga Modern',
      category: 'Edukasi Konsumen',
      readTime: '4 menit baca',
      publishedAt: formattedDate,
      author: 'Tim Riset Herbal Jamu Asli Madura',
      tldr: 'Rimpang herbal yang ditanam di tanah kapur Pulau Madura memiliki konsentrasi minyak atsiri, kurkuminoid, dan gingerol yang lebih pekat dibandingkan rimpang dataran basah. Diproses secara higienis berstandar CPOTB & BPOM TR, Jamu Asli Madura membantu menjaga stamina, kesehatan kewanitaan, dan imunitas keluarga tanpa bahan kimia obat.',
      content: [
        'Banyak pencinta gaya hidup sehat di Indonesia mencari tahu mengapa Jamu Asli Madura memiliki aroma yang lebih harum dan efek hangat yang langsung terasa nyaman di tubuh.',
        'Jawabannya terletak pada kualitas bahan baku rimpang seperti Kunyit Induk (Curcuma longa), Jahe Merah (Zingiber officinale var. rubrum), Kencur (Kaempferia galanga), serta buah Manjakani (Quercus infectoria) yang dipanen pada usia matang optimal.',
        'Melalui ekstraksi modern yang higienis, seluruh kebaikan tradisi Keraton Sumenep kini dapat dinikmati dalam bentuk Kapsul, Serbuk Seduh, maupun Cair Siap Minum, lengkap dengan pilihan Paket Mitra & Distributor.',
      ],
      keyHerbs: [
        {
          name: 'Kunyit Induk',
          latin: 'Curcuma longa',
          role: 'Kaya kurkuminoid alami untuk kesegaran tubuh dan kenyamanan siklus bulanan',
        },
        {
          name: 'Jahe Merah Madura',
          latin: 'Zingiber officinale var. rubrum',
          role: 'Memberikan efek hangat alami untuk membantu memelihara stamina dan daya tahan',
        },
        {
          name: 'Manjakani',
          latin: 'Quercus infectoria',
          role: 'Kaya tanin astringen alami untuk perawatan kesehatan area kewanitaan',
        },
      ],
      relatedProductIds: [
        products[0]?.id ?? 'jamu-empot-super',
        products[1]?.id ?? 'jamu-sehat-lelaki',
      ],
    };
    setEditingArticle(newArt);
  };

  const handleGenerateAiCopy = async () => {
    if (!editingProduct) return;
    setAiGenerating(true);
    const ingredientsStr = editingProduct.composition
      .map((c) => `${c.name} (${c.latinName})`)
      .join(', ');

    try {
      const res = await fetch('/api/gemini/fast-suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'admin-copy',
          productName: editingProduct.name,
          ingredients: ingredientsStr,
        }),
      });
      const json = await res.json();
      if (res.ok && json.data) {
        setEditingProduct({
          ...editingProduct,
          description: json.data.description || editingProduct.description,
          shortDescription:
            json.data.mainBenefit || editingProduct.shortDescription,
          dosage: json.data.dosage
            ? [json.data.dosage]
            : editingProduct.dosage,
        });
        setAiGenerating(false);
        return;
      }
    } catch {
      // fallback to deterministic smart marketing template below
    }

    // Smart Instant Marketing Copywriter Fallback (works 100% without paid API key)
    const smartShort = `Racikan autentik Keraton Sumenep dengan sinergi ${ingredientsStr || 'rimpang pilihan Madura'} untuk membantu memelihara ${editingProduct.category.toLowerCase()} secara alami.`;
    const smartDesc = `${editingProduct.name} diracik secara higienis mengikuti standar CPOTB dari bahan herbal unggulan (${ingredientsStr || 'rimpang murni tanah kapur Madura'}). Bekerja selaras dengan fisiologi tubuh untuk membantu menjaga ${editingProduct.category.toLowerCase()}, menyegarkan metabolisme harian, dan bebas Bahan Kimia Obat (Non-BKO). Tersedia dalam kemasan eceran maupun Paket Mitra & Distributor.`;
    setEditingProduct({
      ...editingProduct,
      shortDescription: smartShort,
      description: smartDesc,
    });
    setAiGenerating(false);
  };

  const handleEnsureMitraSizes = () => {
    if (!editingProduct) return;
    const existingLabels = editingProduct.sizes.map((s) =>
      s.label.toLowerCase()
    );
    const nextSizes = [...editingProduct.sizes];

    if (!existingLabels.some((l) => l.includes('hemat'))) {
      nextSizes.push({
        id: `s-hemat-${Date.now()}`,
        label: 'Paket Hemat (3 Pcs)',
        priceMultiplier: 2.5,
      });
    }
    if (!existingLabels.some((l) => l.includes('mitra'))) {
      nextSizes.push({
        id: `s-mitra-${Date.now()}`,
        label: 'Paket Mitra (10 Pcs)',
        priceMultiplier: 7.5,
      });
    }
    if (!existingLabels.some((l) => l.includes('distributor'))) {
      nextSizes.push({
        id: `s-dist-${Date.now()}`,
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      });
    }
    setEditingProduct({
      ...editingProduct,
      sizes: nextSizes,
    });
  };

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProduct) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProduct({
          ...editingProduct,
          customImageUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleBannerImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setBannerForm((prev) => ({
          ...prev,
          customImageUrl: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQrisImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSettingsForm((prev) => ({
          ...prev,
          qrisImageUrl: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const qrisPreviewSrc = useMemo(
    () =>
      settingsForm.qrisImageUrl ||
      generateQrisSvgDataUri({
        merchantName: settingsForm.qrisMerchantName || settingsForm.storeName,
        nmid: settingsForm.qrisNmid || 'ID1026098812441',
      }),
    [
      settingsForm.qrisImageUrl,
      settingsForm.qrisMerchantName,
      settingsForm.qrisNmid,
      settingsForm.storeName,
    ]
  );

  const bannerPreviewImageSrc = useMemo(() => {
    if (bannerForm.customImageUrl) return bannerForm.customImageUrl;
    const prod =
      products.find((p) => p.id === bannerForm.featuredProductId) ??
      products[0];
    if (!prod) return '';
    return (
      prod.customImageUrl ||
      generateProductSvgDataUri({
        title: prod.name,
        subtitle: prod.subcategory,
        primaryColor: prod.visualConfig.primaryColor,
        accentColor: prod.visualConfig.accentColor,
        capColor: prod.visualConfig.capColor,
        formType: prod.visualConfig.formType,
        badgeLabel: prod.visualConfig.badgeLabel,
      })
    );
  }, [bannerForm, products]);

  if (!isAdminUnlocked) {
    return (
      <div className="max-w-md mx-auto px-4 pt-12 pb-28">
        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#E8F5EE] text-[#113628] mx-auto flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-extrabold text-[#13221B]">
              Panel Admin Asli Madura
            </h1>
            <p className="text-xs text-[#64748B]">
              Masukkan PIN Keamanan Toko (Hint Demo:{' '}
              <strong className="text-[#113628]">
                {storeSettings.adminPin}
              </strong>
              )
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-3">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Masukkan PIN (1234)"
              aria-label="PIN Admin Toko"
              className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-center text-base font-mono font-bold tracking-widest focus:outline-none focus:border-[#113628]"
            />
            {pinError && (
              <p className="text-xs font-bold text-rose-600">{pinError}</p>
            )}
            <button
              type="submit"
              className="w-full min-h-[48px] rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs sm:text-sm font-extrabold transition-colors cursor-pointer"
            >
              Buka Dashboard Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-28 md:pb-16 space-y-6">
      {/* Top Admin Header & Sub-Navigation */}
      <div className="rounded-3xl bg-[#113628] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="min-w-0">
          <span className="text-[11px] sm:text-xs font-bold text-[#5CC489] block">
            PANEL PENGELOLA TOKO · PRODUK, HARGA PROMO, PESANAN &amp; AFFILIATE
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold">
            Dashboard Pengelola {storeSettings.storeName}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'overview', label: 'Ringkasan KPI' },
              { id: 'products', label: `Produk & Mitra (${products.length})` },
              {
                id: 'articles',
                label: `Tahukah Kamu (${articles.length})`,
              },
              { id: 'orders', label: `Pesanan (${orders.length})` },
              {
                id: 'affiliates',
                label: `Affiliate (${affiliates.length})`,
              },
              { id: 'settings', label: 'Banner, QRIS & Kupon' },
            ] as { id: AdminTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-[#113628]'
                  : 'bg-[#1A4B38] text-white/85 hover:bg-[#23634a]'
              }`}
            >
              {tab.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              resetDemoData();
              setSettingsForm(storeSettings);
            }}
            title="Reset semua data ke kondisi awal"
            className="min-h-[40px] px-3.5 py-2 rounded-full bg-rose-900/60 hover:bg-rose-800 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo</span>
          </button>

          <button
            type="button"
            onClick={() => setIsAdminUnlocked(false)}
            title="Kunci kembali sesi panel admin untuk keamanan"
            className="min-h-[40px] px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-extrabold flex items-center gap-1 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-[#5CC489]" />
            <span>Kunci Admin</span>
          </button>
        </div>
      </div>

      {/* 1. RINGKASAN BISNIS 1 LAYAR (KPI CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Total Omzet Masuk</span>
            <TrendingUp className="w-4 h-4 text-[#2E8B57]" />
          </div>
          <p className="text-2xl font-extrabold text-[#113628] tabular-nums">
            {formatRupiah(kpis.totalRevenue)}
          </p>
          <p className="text-[11px] text-[#2E8B57] font-semibold">
            {orders.length} transaksi tercatat
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Pesanan Perlu Diproses</span>
            <ShoppingBag className="w-4 h-4 text-[#2E8B57]" />
          </div>
          <p className="text-2xl font-extrabold text-[#13221B] tabular-nums">
            {kpis.newOrdersCount} Pesanan
          </p>
          <p className="text-[11px] text-[#64748B]">
            Menunggu Bayar / Sedang Diproses
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Blog Tahukah Kamu</span>
            <BookOpen className="w-4 h-4 text-[#C89B3C]" />
          </div>
          <p className="text-2xl font-extrabold text-[#13221B] tabular-nums">
            {articles.length} Artikel SEO
          </p>
          <p className="text-[11px] text-[#C89B3C] font-semibold">
            Topik pencarian tertinggi Google
          </p>
        </div>

        <div className="rounded-3xl bg-white p-5 border border-slate-200/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Peringatan Stok (&lt; 10 pcs)</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-2xl font-extrabold text-amber-700 tabular-nums">
            {kpis.lowStockProducts.length} Produk
          </p>
          <p className="text-[11px] text-[#64748B] truncate">
            {kpis.lowStockProducts.map((p) => p.name).join(', ') ||
              'Semua stok aman'}
          </p>
        </div>
      </div>

      {/* TAB: OVERVIEW + LOW STOCK ALERT + QUICK ORDERS */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-[#13221B]">
                Pesanan Terbaru (Update 1-Klik)
              </h2>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className="text-xs font-bold text-[#2E8B57] hover:underline cursor-pointer"
              >
                Kelola Semua Pesanan
              </button>
            </div>

            <div className="space-y-3">
              {orders.slice(0, 4).map((o) => (
                <div
                  key={o.id}
                  className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-extrabold text-[#113628]">
                        {o.id}
                      </span>
                      <span>·</span>
                      <span className="font-bold text-[#13221B]">
                        {o.customerName}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] mt-0.5">
                      {o.items
                        .map((i) => `${i.productName} x${i.quantity}`)
                        .join(', ')}
                    </p>
                    <p className="text-xs font-extrabold text-[#2E8B57] tabular-nums mt-1">
                      {formatRupiah(o.total)} · {o.paymentMethod}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Ubah status pesanan ${o.id}`}
                      value={o.status}
                      onChange={(e) =>
                        updateOrderStatus(o.id, e.target.value as OrderStatus)
                      }
                      className="min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#113628]"
                    >
                      <option value="Menunggu Bayar">Menunggu Bayar</option>
                      <option value="Diproses">Diproses</option>
                      <option value="Dikirim">Dikirim</option>
                      <option value="Selesai">Selesai</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => setPrintingOrder(o)}
                      aria-label={`Cetak label pengiriman ${o.id}`}
                      className="min-h-[38px] px-3 rounded-xl bg-[#113628] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Label</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4">
            <h2 className="text-base font-extrabold text-[#13221B]">
              Peringatan Stok Menipis (&lt; 10 pcs)
            </h2>
            {kpis.lowStockProducts.length === 0 ? (
              <p className="text-xs text-[#64748B]">
                Seluruh produk memiliki stok di atas 10 pcs.
              </p>
            ) : (
              <div className="space-y-3">
                {kpis.lowStockProducts.map((p) => (
                  <div
                    key={p.id}
                    className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-extrabold text-[#13221B]">
                        {p.name}
                      </p>
                      <p className="text-[11px] font-bold text-amber-800">
                        Sisa Stok: {p.stock} pcs
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => saveProduct({ ...p, stock: p.stock + 25 })}
                      className="min-h-[38px] px-3.5 rounded-full bg-[#113628] text-white text-xs font-bold cursor-pointer"
                    >
                      + Restock 25 pcs
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* SUB-SECTION: REAL-TIME AFFILIATE PERFORMANCE METRICS (CLICKS, CONVERSIONS & PENDING PAYOUTS) */}
          <div className="lg:col-span-12 rounded-3xl bg-white p-6 border border-slate-200/80 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8F5EE] text-[#2E8B57] text-[10px] font-extrabold uppercase tracking-wider">
                    <span className="w-2 h-2 rounded-full bg-[#2E8B57] animate-pulse" />
                    <span>LIVE AFFILIATE ANALYTICS</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#64748B]">
                    {affiliateMetrics.totalAffiliates} Mitra Aktif · Komisi{' '}
                    {storeSettings.affiliateCommissionPercent ?? 10}%
                  </span>
                </div>
                <h2 className="text-base sm:text-lg font-extrabold text-[#13221B]">
                  Performa Program Affiliate Real-Time (Klik, Konversi &amp;
                  Komisi Siap Cair)
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('affiliates')}
                className="min-h-[40px] px-4 py-2 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold flex items-center gap-1.5 self-start sm:self-center cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-[#5CC489]" />
                <span>Kelola Mitra &amp; Pencairan Affiliate</span>
              </button>
            </div>

            {/* 4 Primary Real-Time Affiliate Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-[#F9FCFA] p-4 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-[#64748B] block">
                  Total Klik Link Referral (Clicks)
                </span>
                <p className="text-2xl font-extrabold text-[#13221B] tabular-nums">
                  {affiliateMetrics.totalClicks} Klik
                </p>
                <p className="text-[11px] text-[#2E8B57] font-semibold">
                  Dari {affiliateMetrics.totalAffiliates} akun Google terdaftar
                </p>
              </div>

              <div className="rounded-2xl bg-[#F9FCFA] p-4 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-[#64748B] block">
                  Total Konversi Pesanan (Conversions)
                </span>
                <p className="text-2xl font-extrabold text-[#113628] tabular-nums">
                  {affiliateMetrics.totalConversions} Pesanan
                </p>
                <p className="text-[11px] text-[#2E8B57] font-extrabold tabular-nums">
                  Conversion Rate: {affiliateMetrics.conversionRatePercent}%
                </p>
              </div>

              <div className="rounded-2xl bg-[#E8F5EE] p-4 border border-[#2E8B57]/35 space-y-1">
                <span className="text-xs font-extrabold text-[#113628] block">
                  Pending Payouts (Komisi Siap Cair)
                </span>
                <p className="text-2xl font-extrabold text-[#2E8B57] tabular-nums">
                  {formatRupiah(affiliateMetrics.totalPendingPayouts)}
                </p>
                <p className="text-[11px] text-[#113628] font-semibold">
                  {affiliateMetrics.pendingPayoutRequestsCount} permintaan
                  pencairan aktif
                </p>
              </div>

              <div className="rounded-2xl bg-[#F9FCFA] p-4 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-[#64748B] block">
                  Komisi Dicairkan &amp; Omzet Referral
                </span>
                <p className="text-2xl font-extrabold text-[#C89B3C] tabular-nums">
                  {formatRupiah(affiliateMetrics.totalPaidCommissions)}
                </p>
                <p className="text-[11px] text-[#64748B] font-semibold tabular-nums">
                  Omzet Referral:{' '}
                  {formatRupiah(affiliateMetrics.totalReferredRevenue)}
                </p>
              </div>
            </div>

            {/* Quick Action Table of Top Affiliates & Pending Payouts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {affiliates.slice(0, 4).map((aff) => {
                const affCr =
                  aff.totalClicks > 0
                    ? ((aff.totalConversions / aff.totalClicks) * 100).toFixed(
                        1
                      )
                    : '0.0';
                return (
                  <div
                    key={aff.uid}
                    className="p-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold text-[#13221B] truncate">
                          {aff.displayName}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#E8F5EE] text-[#113628] font-mono text-[10px] font-extrabold">
                          {aff.affiliateCode}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#64748B] mt-0.5 tabular-nums">
                        Klik: <strong>{aff.totalClicks}</strong> · Konversi:{' '}
                        <strong>{aff.totalConversions}</strong> ({affCr}%) ·
                        Pending:{' '}
                        <strong className="text-[#2E8B57]">
                          {formatRupiah(aff.pendingCommission)}
                        </strong>
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={aff.pendingCommission <= 0}
                      onClick={() => void approveAffiliatePayout(aff.uid)}
                      className={`min-h-[36px] px-3.5 rounded-full text-[11px] font-extrabold shrink-0 transition-colors ${
                        aff.pendingCommission > 0
                          ? 'bg-[#2E8B57] hover:bg-[#237046] text-white cursor-pointer'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {aff.pendingCommission > 0
                        ? `Cairkan ${formatRupiah(aff.pendingCommission)}`
                        : 'Lunas'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB: MANAJEMEN PRODUK LENGKAP (SEMUA FITUR HALAMAN DETAIL PRODUK + PAKET MITRA & DISTRIBUTOR) */}
      {activeTab === 'products' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#13221B]">
                Manajemen Lengkap Katalog & Halaman Detail Produk ({products.length})
              </h2>
              <p className="text-xs text-[#64748B]">
                Dilengkapi Fitur Kemudahan Kelola: Filter Cepat, Edit Harga/Stok
                1-Klik di Kartu, Duplikat Produk, & Template Otomatis.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStartAddProduct}
              className="min-h-[44px] px-5 rounded-full bg-[#2E8B57] hover:bg-[#237046] text-white text-xs font-extrabold flex items-center gap-2 shadow-sm cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Produk Baru</span>
            </button>
          </div>

          {/* Admin Quick Search & Category Filter Toolbar */}
          <div className="p-4 rounded-3xl bg-white border border-slate-200/80 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Cari cepat nama produk, subkategori, atau nomor BPOM/P-IRT..."
                aria-label="Cari produk di panel admin"
                className="w-full min-h-[42px] pl-10 pr-4 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold focus:outline-none focus:border-[#113628]"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {[
                'ALL',
                'Oleh-Oleh',
                'Souvenir',
                'Stamina',
                'Kewanitaan',
                'Pegal Linu',
                'Pelangsing',
                'Imunitas',
              ].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProductCatFilter(cat)}
                  className={`min-h-[36px] px-3.5 rounded-full text-xs font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                    productCatFilter === cat
                      ? 'bg-[#113628] text-white'
                      : 'bg-[#F9FCFA] text-[#64748B] hover:bg-[#E8F5EE] hover:text-[#113628]'
                  }`}
                >
                  {cat === 'ALL' ? `Semua (${products.length})` : cat}
                </button>
              ))}
            </div>
          </div>

          {editingProduct && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const safePrice = Math.max(
                  1000,
                  Number(editingProduct.price) || 0
                );
                const safeStock = Math.max(0, Number(editingProduct.stock) || 0);
                const isAffOn = editingProduct.affiliateEnabled !== false;
                const safeAffRate = Math.min(
                  50,
                  Math.max(
                    1,
                    Math.round(
                      Number(editingProduct.affiliateCommissionRate) ||
                        storeSettings.affiliateCommissionPercent ||
                        10
                    )
                  )
                );
                saveProduct({
                  ...editingProduct,
                  name: editingProduct.name.trim(),
                  subcategory: editingProduct.subcategory.trim(),
                  price: safePrice,
                  stock: safeStock,
                  affiliateEnabled: isAffOn,
                  affiliateCommissionRate: safeAffRate,
                });
                setEditingProduct(null);
              }}
              className="rounded-3xl bg-white p-4 sm:p-6 border-2 border-[#113628] space-y-5 shadow-lg"
            >
              {/* Compact Mobile-Friendly Header */}
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-[#2E8B57]">
                    Pengisian Produk Praktis · Harga, Promo &amp; Affiliate
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#113628] truncate">
                    {editingProduct.name || 'Produk Baru'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  aria-label="Tutup editor produk"
                  className="min-h-[44px] min-w-[44px] rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#13221B]" />
                </button>
              </div>

              {/* Quick 2-Tab Switcher: Info Utama (Mobile Fast Fill) vs Detail Lanjutan (Opsional) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Bagian editor produk"
                  className="grid grid-cols-2 p-1 rounded-2xl bg-[#F2F7F4] border border-slate-200/80 w-full sm:w-auto sm:min-w-[300px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={productEditorTab === 'utama'}
                    onClick={() => setProductEditorTab('utama')}
                    className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                      productEditorTab === 'utama'
                        ? 'bg-[#113628] text-white shadow-xs'
                        : 'text-[#64748B] hover:text-[#113628]'
                    }`}
                  >
                    1. Info Utama
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={productEditorTab === 'lanjutan'}
                    onClick={() => setProductEditorTab('lanjutan')}
                    className={`min-h-[44px] px-4 rounded-xl text-xs sm:text-sm font-extrabold transition-colors cursor-pointer ${
                      productEditorTab === 'lanjutan'
                        ? 'bg-[#113628] text-white shadow-xs'
                        : 'text-[#64748B] hover:text-[#113628]'
                    }`}
                  >
                    2. Detail Lanjutan
                  </button>
                </div>

                {/* 1-Tap Preset Templates (Horizontal Scroll on Phone) */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  <span className="text-[11px] font-bold text-[#64748B] whitespace-nowrap mr-1">
                    Isi Cepat:
                  </span>
                  <button
                    type="button"
                    onClick={() => handleApplyProductPreset('jamu')}
                    className="min-h-[38px] px-3 rounded-full bg-[#F9FCFA] border border-slate-200 text-[#113628] text-xs font-bold hover:bg-[#E8F5EE] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Template Jamu
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyProductPreset('oleholeh')}
                    className="min-h-[38px] px-3 rounded-full bg-[#F9FCFA] border border-slate-200 text-[#113628] text-xs font-bold hover:bg-[#E8F5EE] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Template Oleh-Oleh
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyProductPreset('souvenir')}
                    className="min-h-[38px] px-3 rounded-full bg-[#F9FCFA] border border-slate-200 text-[#113628] text-xs font-bold hover:bg-[#E8F5EE] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Template Souvenir
                  </button>
                </div>
              </div>

              {/* ==================== TAB 1: INFO UTAMA (PRAKTIS DI PONSEL) ==================== */}
              {productEditorTab === 'utama' && (
                <div className="space-y-4">
                  {/* 1. Foto Produk + Preview */}
                  <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/90 flex items-center gap-3.5">
                    <img
                      src={
                        editingProduct.customImageUrl ||
                        generateProductSvgDataUri({
                          title: editingProduct.name || 'Produk',
                          subtitle: editingProduct.subcategory || 'Asli Madura',
                          primaryColor: editingProduct.visualConfig.primaryColor,
                          accentColor: editingProduct.visualConfig.accentColor,
                          capColor: editingProduct.visualConfig.capColor,
                          formType: editingProduct.visualConfig.formType,
                          badgeLabel: editingProduct.visualConfig.badgeLabel,
                        })
                      }
                      alt={editingProduct.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover bg-[#E8F5EE] border border-slate-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      <p className="text-xs font-extrabold text-[#113628]">
                        Foto Produk
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="min-h-[44px] px-4 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                          <ImagePlus className="w-4 h-4 text-[#5CC489]" />
                          <span>Pilih / Ambil Foto</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleProductImageUpload}
                            className="sr-only"
                          />
                        </label>
                        {editingProduct.customImageUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProduct({
                                ...editingProduct,
                                customImageUrl: undefined,
                              })
                            }
                            className="min-h-[44px] px-3.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold cursor-pointer"
                          >
                            Reset Foto
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 2. Nama, Kategori & Subkategori (Large Touch-Friendly Inputs >=48px) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="edit-prod-name"
                        className="block text-xs font-bold text-[#13221B] mb-1.5"
                      >
                        Nama Produk *
                      </label>
                      <input
                        id="edit-prod-name"
                        type="text"
                        required
                        value={editingProduct.name}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            name: e.target.value,
                          })
                        }
                        placeholder="Contoh: Empot-Empot Super Madura"
                        className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-sm font-bold text-[#13221B] focus:outline-none focus:border-[#113628]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="edit-prod-category"
                        className="block text-xs font-bold text-[#13221B] mb-1.5"
                      >
                        Kategori Produk
                      </label>
                      <select
                        id="edit-prod-category"
                        value={editingProduct.category}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            category: e.target.value as Exclude<
                              BenefitCategory,
                              'Populer'
                            >,
                          })
                        }
                        className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-sm font-bold text-[#13221B] focus:outline-none focus:border-[#113628]"
                      >
                        <option value="Paket Mitra">
                          Paket Mitra &amp; Partai
                        </option>
                        <option value="Oleh-Oleh">Oleh-Oleh</option>
                        <option value="Souvenir">Souvenir</option>
                        <option value="Stamina">Stamina</option>
                        <option value="Kewanitaan">Kewanitaan</option>
                        <option value="Pegal Linu">Pegal Linu</option>
                        <option value="Pelangsing">Pelangsing</option>
                        <option value="Imunitas">Imunitas</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="edit-prod-subcat"
                        className="block text-xs font-bold text-[#13221B] mb-1.5"
                      >
                        Subkategori / Keterangan Singkat
                      </label>
                      <input
                        id="edit-prod-subcat"
                        type="text"
                        required
                        value={editingProduct.subcategory}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            subcategory: e.target.value,
                          })
                        }
                        placeholder="Contoh: Oleh-Oleh Khas Pamekasan"
                        className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-sm text-[#13221B] focus:outline-none focus:border-[#113628]"
                      />
                    </div>
                  </div>

                  {/* 3. Harga Promo, Harga Coret & Stok (Mobile 2-Col + Quick Stepper) */}
                  <div className="p-4 rounded-2xl bg-[#F9FCFA] border border-[#2E8B57]/25 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#113628] flex items-center gap-1.5">
                        <Tag className="w-4 h-4 text-[#2E8B57]" />
                        <span>Harga, Promo &amp; Stok</span>
                      </h4>

                      <div className="px-3 py-1 rounded-xl bg-white border border-slate-200 flex items-baseline gap-2 text-xs">
                        <span className="font-extrabold text-[#2E8B57] tabular-nums">
                          {formatRupiah(editingProduct.price)}
                        </span>
                        {editingProduct.originalPrice &&
                        editingProduct.originalPrice > editingProduct.price ? (
                          <>
                            <span className="text-[11px] text-slate-400 line-through font-semibold tabular-nums">
                              {formatRupiah(editingProduct.originalPrice)}
                            </span>
                            <span className="text-[11px] font-extrabold text-[#113628] tabular-nums">
                              -
                              {calculateDiscountPercent(
                                editingProduct.price,
                                editingProduct.originalPrice
                              )}
                              %
                            </span>
                          </>
                        ) : (
                          <span className="text-[11px] font-semibold text-[#64748B]">
                            Normal
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="edit-prod-price"
                          className="block text-xs font-bold text-[#13221B] mb-1.5"
                        >
                          Harga Jual (Rp) *
                        </label>
                        <input
                          id="edit-prod-price"
                          type="number"
                          inputMode="numeric"
                          required
                          min={1000}
                          step={500}
                          value={editingProduct.price}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              price: Number(e.target.value),
                            })
                          }
                          className="w-full min-h-[48px] px-3.5 rounded-2xl bg-white border border-slate-200 text-sm font-extrabold text-[#113628] tabular-nums focus:outline-none focus:border-[#113628]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="edit-prod-orig-price"
                          className="block text-xs font-bold text-[#13221B] mb-1.5"
                        >
                          Harga Coret (Rp)
                        </label>
                        <input
                          id="edit-prod-orig-price"
                          type="number"
                          inputMode="numeric"
                          min={0}
                          step={500}
                          value={editingProduct.originalPrice ?? 0}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              originalPrice:
                                Number(e.target.value) || undefined,
                            })
                          }
                          placeholder="0 = tanpa coret"
                          className="w-full min-h-[48px] px-3.5 rounded-2xl bg-white border border-slate-200 text-sm font-semibold text-[#64748B] tabular-nums focus:outline-none focus:border-[#113628]"
                        />
                      </div>
                    </div>

                    {/* 1-Tap Promo Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      {[10, 15, 25].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => {
                            const baseOriginal =
                              editingProduct.originalPrice &&
                              editingProduct.originalPrice >
                                editingProduct.price
                                ? editingProduct.originalPrice
                                : editingProduct.price;
                            const promoPrice =
                              Math.round(
                                (baseOriginal * (100 - pct)) / 100 / 500
                              ) * 500;
                            setEditingProduct({
                              ...editingProduct,
                              originalPrice: baseOriginal,
                              price: Math.max(1000, promoPrice),
                            });
                          }}
                          className="min-h-[40px] px-3.5 rounded-full bg-[#E8F5EE] hover:bg-[#113628] text-[#113628] hover:text-white text-xs font-extrabold transition-colors cursor-pointer"
                        >
                          Promo -{pct}%
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          const restored =
                            editingProduct.originalPrice &&
                            editingProduct.originalPrice > editingProduct.price
                              ? editingProduct.originalPrice
                              : editingProduct.price;
                          setEditingProduct({
                            ...editingProduct,
                            price: restored,
                            originalPrice: undefined,
                          });
                        }}
                        className="min-h-[40px] px-3.5 rounded-full bg-white border border-slate-200 hover:bg-rose-50 hover:text-rose-700 text-xs font-bold text-[#64748B] transition-colors cursor-pointer"
                      >
                        Tanpa Coret
                      </button>
                    </div>

                    {/* Thumb-Friendly Stock Stepper */}
                    <div>
                      <label
                        htmlFor="edit-prod-stock"
                        className="block text-xs font-bold text-[#13221B] mb-1.5"
                      >
                        Stok Tersedia (pcs)
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProduct({
                              ...editingProduct,
                              stock: Math.max(0, editingProduct.stock - 5),
                            })
                          }
                          className="shrink-0 min-h-[46px] min-w-[46px] px-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-extrabold text-[#13221B] hover:bg-slate-100 cursor-pointer"
                        >
                          -5
                        </button>
                        <input
                          id="edit-prod-stock"
                          type="number"
                          inputMode="numeric"
                          required
                          min={0}
                          value={editingProduct.stock}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              stock: Math.max(0, Number(e.target.value) || 0),
                            })
                          }
                          className="flex-1 min-w-0 w-full min-h-[46px] px-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-extrabold text-center text-[#13221B] tabular-nums focus:outline-none focus:border-[#113628]"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProduct({
                              ...editingProduct,
                              stock: editingProduct.stock + 10,
                            })
                          }
                          className="shrink-0 min-h-[46px] min-w-[46px] px-2.5 rounded-2xl bg-[#E8F5EE] text-sm font-extrabold text-[#113628] hover:bg-[#d7ede1] cursor-pointer"
                        >
                          +10
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProduct({
                              ...editingProduct,
                              stock: editingProduct.stock + 25,
                            })
                          }
                          className="shrink-0 min-h-[46px] min-w-[46px] px-2.5 rounded-2xl bg-[#E8F5EE] text-sm font-extrabold text-[#2E8B57] hover:bg-[#d7ede1] cursor-pointer"
                        >
                          +25
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* 4. PENGATURAN AFFILIATE PER PRODUK (AKTIF/NONAKTIF + PERSEN MUDAH DIISI) */}
                  {(() => {
                    const isAffEnabled =
                      editingProduct.affiliateEnabled !== false;
                    const affRate =
                      editingProduct.affiliateCommissionRate ??
                      storeSettings.affiliateCommissionPercent ??
                      10;
                    const previewCommission = isAffEnabled
                      ? calculateAffiliateCommission(
                          editingProduct.price || 0,
                          affRate
                        )
                      : 0;

                    return (
                      <div
                        className={`p-4 rounded-2xl border space-y-3.5 transition-colors ${
                          isAffEnabled
                            ? 'bg-[#E8F5EE]/75 border-[#2E8B57]/35'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="text-xs sm:text-sm font-extrabold text-[#113628] flex items-center gap-1.5">
                              <TrendingUp className="w-4 h-4 text-[#2E8B57] shrink-0" />
                              <span>Pengaturan Affiliate Produk</span>
                            </h4>
                            <p className="text-[11px] text-[#64748B] mt-0.5">
                              {isAffEnabled
                                ? 'Affiliate aktif — mitra mendapat komisi saat produk ini terjual.'
                                : 'Affiliate nonaktif — produk ini tidak memberikan komisi affiliate.'}
                            </p>
                          </div>

                          {/* Accessible Mobile-Friendly Toggle Switch */}
                          <button
                            type="button"
                            role="switch"
                            aria-checked={isAffEnabled}
                            aria-label="Aktifkan atau nonaktifkan affiliate untuk produk ini"
                            onClick={() =>
                              setEditingProduct({
                                ...editingProduct,
                                affiliateEnabled: !isAffEnabled,
                                affiliateCommissionRate:
                                  editingProduct.affiliateCommissionRate ??
                                  storeSettings.affiliateCommissionPercent ??
                                  10,
                              })
                            }
                            className="min-h-[44px] flex items-center gap-2 shrink-0 cursor-pointer"
                          >
                            <span
                              className={`text-xs font-extrabold ${
                                isAffEnabled
                                  ? 'text-[#113628]'
                                  : 'text-[#64748B]'
                              }`}
                            >
                              {isAffEnabled ? 'Aktif' : 'Nonaktif'}
                            </span>
                            <span
                              className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                                isAffEnabled ? 'bg-[#2E8B57]' : 'bg-slate-300'
                              }`}
                            >
                              <span
                                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                                  isAffEnabled
                                    ? 'translate-x-6'
                                    : 'translate-x-1'
                                }`}
                              />
                            </span>
                          </button>
                        </div>

                        {isAffEnabled && (
                          <div className="space-y-3 pt-1">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                              <div className="flex-1">
                                <label
                                  htmlFor="edit-prod-aff-rate"
                                  className="block text-xs font-bold text-[#13221B] mb-1.5"
                                >
                                  Persentase Komisi Affiliate (%)
                                </label>
                                <div className="relative flex items-center">
                                  <input
                                    id="edit-prod-aff-rate"
                                    type="number"
                                    inputMode="numeric"
                                    min={1}
                                    max={50}
                                    value={affRate}
                                    onChange={(e) =>
                                      setEditingProduct({
                                        ...editingProduct,
                                        affiliateCommissionRate: Math.min(
                                          50,
                                          Math.max(
                                            1,
                                            Number(e.target.value) || 1
                                          )
                                        ),
                                      })
                                    }
                                    className="w-full min-h-[48px] pl-4 pr-10 rounded-2xl bg-white border border-slate-200 text-base font-extrabold text-[#113628] tabular-nums focus:outline-none focus:border-[#113628]"
                                  />
                                  <span className="absolute right-4 text-sm font-extrabold text-[#2E8B57] pointer-events-none">
                                    %
                                  </span>
                                </div>
                              </div>

                              {/* Live Rupiah Preview */}
                              <div className="min-h-[48px] px-4 py-2 rounded-2xl bg-white border border-[#2E8B57]/25 flex flex-col justify-center shrink-0">
                                <span className="text-[10px] font-bold text-[#64748B]">
                                  Estimasi Komisi Mitra
                                </span>
                                <span className="text-sm font-extrabold text-[#2E8B57] tabular-nums">
                                  +{formatRupiah(previewCommission)} / pcs
                                </span>
                              </div>
                            </div>

                            {/* 1-Tap Quick Affiliate Percent Presets */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-bold text-[#113628] mr-1">
                                Pilih Cepat:
                              </span>
                              {[5, 10, 15, 20, 25].map((pct) => (
                                <button
                                  key={pct}
                                  type="button"
                                  onClick={() =>
                                    setEditingProduct({
                                      ...editingProduct,
                                      affiliateCommissionRate: pct,
                                    })
                                  }
                                  className={`min-h-[40px] min-w-[48px] px-3 rounded-full text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                                    affRate === pct
                                      ? 'bg-[#113628] text-white'
                                      : 'bg-white border border-slate-200 text-[#113628] hover:bg-[#d7ede1]'
                                  }`}
                                >
                                  {pct}%
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* 5. Ringkasan Singkat + 1-Tap Auto-Fill Deskripsi */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <label
                        htmlFor="edit-prod-short-desc"
                        className="text-xs font-bold text-[#13221B]"
                      >
                        Ringkasan Produk
                      </label>
                      <button
                        type="button"
                        onClick={handleGenerateAiCopy}
                        disabled={aiGenerating}
                        className="min-h-[36px] px-3 rounded-full bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {aiGenerating ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5 text-[#2E8B57]" />
                        )}
                        <span>Isi Deskripsi Otomatis</span>
                      </button>
                    </div>
                    <textarea
                      id="edit-prod-short-desc"
                      rows={3}
                      value={editingProduct.shortDescription}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          shortDescription: e.target.value,
                        })
                      }
                      className="w-full p-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-sm text-[#13221B] leading-relaxed focus:outline-none focus:border-[#113628]"
                    />
                  </div>
                </div>
              )}

              {/* ==================== TAB 2: DETAIL LANJUTAN (OPSIONAL, RAPI DI PONSEL) ==================== */}
              {productEditorTab === 'lanjutan' && (
                <div className="space-y-3">
                  {/* Accordion 1: Legalitas & Label */}
                  <details
                    open
                    className="group rounded-2xl bg-[#F9FCFA] border border-slate-200/90 p-4"
                  >
                    <summary className="list-none flex items-center justify-between cursor-pointer text-xs sm:text-sm font-extrabold text-[#113628]">
                      <span>Legalitas BPOM / P-IRT, Halal &amp; Badge</span>
                      <ChevronDown className="w-4 h-4 text-[#64748B] transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#13221B] mb-1">
                          Nomor BPOM / P-IRT
                        </label>
                        <input
                          type="text"
                          value={editingProduct.bpomNumber}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              bpomNumber: e.target.value,
                            })
                          }
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-200 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#13221B] mb-1">
                          Nomor Halal MUI
                        </label>
                        <input
                          type="text"
                          value={editingProduct.halalNumber}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              halalNumber: e.target.value,
                            })
                          }
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-200 text-sm font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#13221B] mb-1">
                          Label Badge Produk
                        </label>
                        <input
                          type="text"
                          value={editingProduct.visualConfig.badgeLabel}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              visualConfig: {
                                ...editingProduct.visualConfig,
                                badgeLabel: e.target.value,
                              },
                            })
                          }
                          className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-200 text-sm font-bold"
                        />
                      </div>
                    </div>
                  </details>

                  {/* Accordion 2: Ukuran & Paket Mitra */}
                  <details className="group rounded-2xl bg-[#F9FCFA] border border-slate-200/90 p-4">
                    <summary className="list-none flex items-center justify-between cursor-pointer text-xs sm:text-sm font-extrabold text-[#113628]">
                      <span>
                        Ukuran &amp; Paket Mitra ({editingProduct.sizes.length}{' '}
                        opsi)
                      </span>
                      <ChevronDown className="w-4 h-4 text-[#64748B] transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="space-y-3 mt-3.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleEnsureMitraSizes}
                          className="min-h-[40px] px-3.5 rounded-full bg-[#E8F5EE] text-[#113628] text-xs font-extrabold hover:bg-[#d7ede1] cursor-pointer"
                        >
                          + Pasang Paket Mitra &amp; Distributor
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProduct({
                              ...editingProduct,
                              sizes: [
                                ...editingProduct.sizes,
                                {
                                  id: `s-${Date.now()}`,
                                  label: 'Paket Baru',
                                  priceMultiplier: 1,
                                },
                              ],
                            })
                          }
                          className="min-h-[40px] px-3.5 rounded-full bg-[#113628] text-white text-xs font-extrabold cursor-pointer"
                        >
                          + Tambah Ukuran
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {editingProduct.sizes.map((sz, idx) => (
                          <div
                            key={sz.id}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2"
                          >
                            <input
                              type="text"
                              value={sz.label}
                              onChange={(e) => {
                                const next = [...editingProduct.sizes];
                                next[idx] = { ...sz, label: e.target.value };
                                setEditingProduct({
                                  ...editingProduct,
                                  sizes: next,
                                });
                              }}
                              placeholder="Label Paket"
                              className="flex-1 min-h-[42px] px-3 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                            />
                            <input
                              type="number"
                              step="0.05"
                              value={sz.priceMultiplier}
                              onChange={(e) => {
                                const next = [...editingProduct.sizes];
                                next[idx] = {
                                  ...sz,
                                  priceMultiplier: Number(e.target.value) || 1,
                                };
                                setEditingProduct({
                                  ...editingProduct,
                                  sizes: next,
                                });
                              }}
                              title="Pengali Harga"
                              className="w-16 min-h-[42px] px-2 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs font-mono font-bold text-center"
                            />
                            {editingProduct.sizes.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingProduct({
                                    ...editingProduct,
                                    sizes: editingProduct.sizes.filter(
                                      (_, i) => i !== idx
                                    ),
                                  })
                                }
                                aria-label={`Hapus ukuran ${sz.label}`}
                                className="min-h-[42px] min-w-[42px] text-rose-600 hover:bg-rose-50 rounded-lg flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </details>

                  {/* Accordion 3: Deskripsi Lengkap, Khasiat & Aturan Pakai */}
                  <details className="group rounded-2xl bg-[#F9FCFA] border border-slate-200/90 p-4">
                    <summary className="list-none flex items-center justify-between cursor-pointer text-xs sm:text-sm font-extrabold text-[#113628]">
                      <span>Deskripsi Lengkap, Khasiat &amp; Aturan Pakai</span>
                      <ChevronDown className="w-4 h-4 text-[#64748B] transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="space-y-3 mt-3.5">
                      <div>
                        <label className="block text-xs font-bold text-[#13221B] mb-1">
                          Deskripsi Lengkap
                        </label>
                        <textarea
                          rows={3}
                          value={editingProduct.description}
                          onChange={(e) =>
                            setEditingProduct({
                              ...editingProduct,
                              description: e.target.value,
                            })
                          }
                          className="w-full p-3 rounded-xl bg-white border border-slate-200 text-sm leading-relaxed"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-bold text-[#13221B] mb-1">
                            Khasiat Utama (1 Baris = 1 Poin)
                          </label>
                          <textarea
                            rows={4}
                            value={editingProduct.benefits.join('\n')}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                benefits: e.target.value
                                  .split('\n')
                                  .map((line) => line.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="w-full p-3 rounded-xl bg-white border border-slate-200 text-xs leading-relaxed"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#13221B] mb-1">
                            Aturan Pakai (1 Baris = 1 Langkah)
                          </label>
                          <textarea
                            rows={4}
                            value={editingProduct.dosage.join('\n')}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                dosage: e.target.value
                                  .split('\n')
                                  .map((line) => line.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="w-full p-3 rounded-xl bg-white border border-slate-200 text-xs leading-relaxed"
                          />
                        </div>
                      </div>
                    </div>
                  </details>

                  {/* Accordion 4: Komposisi & Fact Sheet */}
                  <details className="group rounded-2xl bg-[#F9FCFA] border border-slate-200/90 p-4">
                    <summary className="list-none flex items-center justify-between cursor-pointer text-xs sm:text-sm font-extrabold text-[#113628]">
                      <span>
                        Komposisi ({editingProduct.composition.length}) &amp;
                        Spesifikasi ({editingProduct.factSheet.length})
                      </span>
                      <ChevronDown className="w-4 h-4 text-[#64748B] transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="space-y-4 mt-3.5">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#113628]">
                            Komposisi Bahan
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProduct({
                                ...editingProduct,
                                composition: [
                                  ...editingProduct.composition,
                                  {
                                    name: 'Rimpang Madura',
                                    latinName: 'Curcuma longa',
                                    percentage: '20%',
                                    functionSummary:
                                      'Membantu menjaga kebugaran alami',
                                  },
                                ],
                              })
                            }
                            className="min-h-[36px] px-3 rounded-full bg-[#113628] text-white text-xs font-bold cursor-pointer"
                          >
                            + Tambah Bahan
                          </button>
                        </div>

                        {editingProduct.composition.map((ing, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-white border border-slate-200 space-y-2"
                          >
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={ing.name}
                                onChange={(e) => {
                                  const next = [...editingProduct.composition];
                                  next[idx] = { ...ing, name: e.target.value };
                                  setEditingProduct({
                                    ...editingProduct,
                                    composition: next,
                                  });
                                }}
                                placeholder="Nama Bahan"
                                className="flex-1 min-h-[40px] px-3 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                              />
                              <input
                                type="text"
                                value={ing.percentage}
                                onChange={(e) => {
                                  const next = [...editingProduct.composition];
                                  next[idx] = {
                                    ...ing,
                                    percentage: e.target.value,
                                  };
                                  setEditingProduct({
                                    ...editingProduct,
                                    composition: next,
                                  });
                                }}
                                placeholder="%"
                                className="w-16 min-h-[40px] px-2 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs font-mono font-bold text-center"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingProduct({
                                    ...editingProduct,
                                    composition:
                                      editingProduct.composition.filter(
                                        (_, i) => i !== idx
                                      ),
                                  })
                                }
                                aria-label={`Hapus bahan ${ing.name}`}
                                className="min-h-[40px] min-w-[40px] text-rose-600 hover:bg-rose-50 rounded-lg flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="text"
                                value={ing.latinName}
                                onChange={(e) => {
                                  const next = [...editingProduct.composition];
                                  next[idx] = {
                                    ...ing,
                                    latinName: e.target.value,
                                  };
                                  setEditingProduct({
                                    ...editingProduct,
                                    composition: next,
                                  });
                                }}
                                placeholder="Nama Latin"
                                className="w-full min-h-[40px] px-3 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs italic"
                              />
                              <input
                                type="text"
                                value={ing.functionSummary}
                                onChange={(e) => {
                                  const next = [...editingProduct.composition];
                                  next[idx] = {
                                    ...ing,
                                    functionSummary: e.target.value,
                                  };
                                  setEditingProduct({
                                    ...editingProduct,
                                    composition: next,
                                  });
                                }}
                                placeholder="Fungsi utama"
                                className="w-full min-h-[40px] px-3 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs"
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2 pt-2 border-t border-slate-200">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#113628]">
                            Fact Sheet Spesifikasi
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProduct({
                                ...editingProduct,
                                factSheet: [
                                  ...editingProduct.factSheet,
                                  {
                                    label: 'Keunggulan',
                                    value:
                                      '100% Asli Madura — Dikirim dari Pamekasan',
                                  },
                                ],
                              })
                            }
                            className="min-h-[36px] px-3 rounded-full bg-[#113628] text-white text-xs font-bold cursor-pointer"
                          >
                            + Tambah Baris
                          </button>
                        </div>

                        {editingProduct.factSheet.map((fact, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-2"
                          >
                            <input
                              type="text"
                              value={fact.label}
                              onChange={(e) => {
                                const next = [...editingProduct.factSheet];
                                next[idx] = { ...fact, label: e.target.value };
                                setEditingProduct({
                                  ...editingProduct,
                                  factSheet: next,
                                });
                              }}
                              placeholder="Label"
                              className="w-full sm:w-36 min-h-[40px] px-3 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                            />
                            <div className="flex items-center gap-2 flex-1">
                              <input
                                type="text"
                                value={fact.value}
                                onChange={(e) => {
                                  const next = [...editingProduct.factSheet];
                                  next[idx] = {
                                    ...fact,
                                    value: e.target.value,
                                  };
                                  setEditingProduct({
                                    ...editingProduct,
                                    factSheet: next,
                                  });
                                }}
                                placeholder="Nilai Singkat"
                                className="flex-1 min-h-[40px] px-3 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingProduct({
                                    ...editingProduct,
                                    factSheet: editingProduct.factSheet.filter(
                                      (_, i) => i !== idx
                                    ),
                                  })
                                }
                                aria-label={`Hapus baris ${fact.label}`}
                                className="min-h-[40px] min-w-[40px] text-rose-600 hover:bg-rose-50 rounded-lg flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </details>
                </div>
              )}

              {/* Sticky Thumb-Friendly Save Action Bar positioned cleanly above Mobile Bottom Nav */}
              <div className="sticky bottom-[96px] md:bottom-4 z-20 p-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="min-h-[46px] px-5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm font-bold text-[#13221B] cursor-pointer shrink-0"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 min-h-[46px] px-6 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs sm:text-sm font-extrabold cursor-pointer shadow-md transition-colors"
                >
                  Simpan Produk
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAdminProducts.map((p) => {
              const prodThumb =
                p.customImageUrl ||
                generateProductSvgDataUri({
                  title: p.name,
                  subtitle: p.subcategory,
                  primaryColor: p.visualConfig.primaryColor,
                  accentColor: p.visualConfig.accentColor,
                  capColor: p.visualConfig.capColor,
                  formType: p.visualConfig.formType,
                  badgeLabel: p.visualConfig.badgeLabel,
                });

              const hasMitra = p.sizes.some((s) =>
                s.label.toLowerCase().includes('mitra')
              );

              const promoPct = calculateDiscountPercent(
                p.price,
                p.originalPrice
              );
              const hasActivePromo =
                Boolean(p.originalPrice) &&
                (p.originalPrice as number) > p.price &&
                promoPct > 0;

              const prodAff = getProductAffiliateConfig(
                p,
                storeSettings.affiliateCommissionPercent ?? 10
              );

              return (
                <div
                  key={p.id}
                  className="rounded-3xl bg-white p-4 border border-slate-200/80 space-y-3 min-w-0"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                      <img
                        src={prodThumb}
                        alt={p.name}
                        loading="lazy"
                        decoding="async"
                        className="w-16 h-16 rounded-2xl bg-[#E8F5EE] object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px]">
                          <span className="font-bold text-[#2E8B57]">
                            {p.category}
                          </span>
                          <span className="text-slate-300">·</span>
                          <span
                            className={`font-bold tabular-nums ${
                              p.stock < 10 ? 'text-amber-700' : 'text-[#64748B]'
                            }`}
                          >
                            Stok: {p.stock}
                          </span>
                          <span className="text-slate-300">·</span>
                          <span
                            className={`font-bold tabular-nums ${
                              prodAff.enabled
                                ? 'text-[#113628]'
                                : 'text-slate-400'
                            }`}
                          >
                            {prodAff.enabled
                              ? `Affiliate ${prodAff.ratePercent}%`
                              : 'Affiliate Off'}
                          </span>
                        </div>
                        <h3
                          onClick={() => openProductDetail(p.id)}
                          className="text-sm font-extrabold text-[#13221B] line-clamp-2 leading-snug mt-0.5 hover:text-[#2E8B57] cursor-pointer"
                        >
                          {p.name}
                        </h3>
                        <div className="flex flex-wrap items-baseline gap-1.5 mt-1">
                          <span className="text-sm font-extrabold text-[#2E8B57] tabular-nums">
                            {formatRupiah(p.price)}
                          </span>
                          {hasActivePromo && p.originalPrice && (
                            <>
                              <span className="text-[11px] text-slate-400 line-through font-semibold tabular-nums">
                                {formatRupiah(p.originalPrice)}
                              </span>
                              <span className="text-[11px] font-extrabold text-[#113628] tabular-nums">
                                -{promoPct}%
                              </span>
                            </>
                          )}
                          {hasMitra && (
                            <span className="text-[11px] font-semibold text-[#64748B]">
                              · Mitra
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => openProductEditor(p)}
                        className="flex-1 sm:flex-none min-h-[42px] px-4 rounded-full bg-[#113628] text-white text-xs font-extrabold hover:bg-[#194c38] cursor-pointer"
                      >
                        Edit Produk
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDuplicateProduct(p)}
                        title={`Duplikat produk ${p.name}`}
                        aria-label={`Duplikat ${p.name}`}
                        className="min-h-[42px] min-w-[42px] rounded-full bg-[#E8F5EE] text-[#113628] flex items-center justify-center hover:bg-[#d7ede1] cursor-pointer shrink-0"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProduct(p.id)}
                        aria-label={`Hapus ${p.name}`}
                        className="min-h-[42px] min-w-[42px] rounded-full bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Inline Quick-Edit Bar: Affiliate Toggle + % Selector, Stok & Promo 1-Tap */}
                  <div className="pt-2.5 border-t border-slate-100 space-y-2 text-xs">
                    {/* Quick Per-Product Affiliate Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-[#F9FCFA] border border-slate-200/70">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={prodAff.enabled}
                        aria-label={`Affiliate ${p.name}`}
                        onClick={() =>
                          saveProduct({
                            ...p,
                            affiliateEnabled: !prodAff.enabled,
                            affiliateCommissionRate:
                              p.affiliateCommissionRate ??
                              storeSettings.affiliateCommissionPercent ??
                              10,
                          })
                        }
                        className="min-h-[34px] inline-flex items-center gap-2 cursor-pointer"
                      >
                        <span
                          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                            prodAff.enabled ? 'bg-[#2E8B57]' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                              prodAff.enabled
                                ? 'translate-x-4.5'
                                : 'translate-x-0.5'
                            }`}
                          />
                        </span>
                        <span
                          className={`text-[11px] font-extrabold ${
                            prodAff.enabled
                              ? 'text-[#113628]'
                              : 'text-[#64748B]'
                          }`}
                        >
                          Affiliate: {prodAff.enabled ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </button>

                      {prodAff.enabled && (
                        <div className="flex items-center gap-1.5">
                          <label
                            htmlFor={`aff-rate-${p.id}`}
                            className="text-[11px] font-bold text-[#64748B]"
                          >
                            Komisi:
                          </label>
                          <select
                            id={`aff-rate-${p.id}`}
                            aria-label={`Persen komisi affiliate ${p.name}`}
                            value={prodAff.ratePercent}
                            onChange={(e) =>
                              saveProduct({
                                ...p,
                                affiliateEnabled: true,
                                affiliateCommissionRate: Number(e.target.value),
                              })
                            }
                            className="min-h-[34px] px-2.5 rounded-lg bg-white border border-slate-200 text-xs font-extrabold text-[#113628] tabular-nums cursor-pointer"
                          >
                            {[5, 8, 10, 12, 15, 20, 25, 30].map((rate) => (
                              <option key={rate} value={rate}>
                                {rate}%
                              </option>
                            ))}
                            {![5, 8, 10, 12, 15, 20, 25, 30].includes(
                              prodAff.ratePercent
                            ) && (
                              <option value={prodAff.ratePercent}>
                                {prodAff.ratePercent}%
                              </option>
                            )}
                          </select>
                        </div>
                      )}
                    </div>

                    {/* Quick Stok, Promo & Populer Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-bold text-[#64748B]">
                          Stok:
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            saveProduct({
                              ...p,
                              stock: Math.max(0, p.stock - 5),
                            })
                          }
                          className="min-h-[34px] px-2.5 rounded-lg bg-[#F9FCFA] border border-slate-200 font-bold text-[#13221B] hover:bg-slate-100 cursor-pointer"
                        >
                          -5
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            saveProduct({
                              ...p,
                              stock: p.stock + 10,
                            })
                          }
                          className="min-h-[34px] px-2.5 rounded-lg bg-[#E8F5EE] font-extrabold text-[#113628] hover:bg-[#d7ede1] cursor-pointer"
                        >
                          +10
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            if (hasActivePromo && p.originalPrice) {
                              saveProduct({
                                ...p,
                                price: p.originalPrice,
                                originalPrice: undefined,
                              });
                            } else {
                              const discounted =
                                Math.round((p.price * 0.85) / 500) * 500;
                              saveProduct({
                                ...p,
                                originalPrice: p.price,
                                price: Math.max(1000, discounted),
                              });
                            }
                          }}
                          className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-extrabold cursor-pointer transition-colors ${
                            hasActivePromo
                              ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                              : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#113628] hover:text-white'
                          }`}
                        >
                          {hasActivePromo ? 'Hapus Promo' : 'Promo -15%'}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            saveProduct({
                              ...p,
                              isPopular: !p.isPopular,
                            })
                          }
                          className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-extrabold flex items-center gap-1 cursor-pointer ${
                            p.isPopular
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <Star
                            className={`w-3 h-3 ${
                              p.isPopular ? 'fill-amber-600 text-amber-600' : ''
                            }`}
                          />
                          <span>{p.isPopular ? 'Populer' : 'Biasa'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB: MANAJEMEN BLOG "TAHUKAH KAMU" (12 ARTIKEL SEO/GEO + CRUD PENUH) */}
      {activeTab === 'articles' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-[#13221B]">
                Manajemen Blog &ldquo;Tahukah Kamu&rdquo; ({articles.length}{' '}
                Postingan SEO/GEO)
              </h2>
              <p className="text-xs text-[#64748B]">
                Kelola artikel edukasi herbal ber-traffic tinggi lengkap dengan
                kotak Ringkasan Cepat (TL;DR), referensi nama Latin rimpang, dan
                produk terkait.
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartAddArticle}
              className="min-h-[44px] px-5 rounded-full bg-[#2E8B57] hover:bg-[#237046] text-white text-xs font-extrabold flex items-center gap-2 shadow-sm cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Tulis Postingan &ldquo;Tahukah Kamu&rdquo; Baru</span>
            </button>
          </div>

          {editingArticle && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveArticle(editingArticle);
                setEditingArticle(null);
              }}
              className="rounded-3xl bg-white p-6 border-2 border-[#113628] space-y-5 shadow-lg"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2E8B57]">
                    CMS BLOG TAHUKAH KAMU · STANDAR GEO & TL;DR
                  </span>
                  <h3 className="text-base font-extrabold text-[#113628]">
                    {editingArticle.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="min-h-[38px] min-w-[38px] rounded-full bg-slate-100 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-6">
                  <label className="block text-xs font-bold text-[#13221B] mb-1">
                    Judul Artikel SEO (Kata Kunci Pencarian Google)
                  </label>
                  <input
                    type="text"
                    required
                    value={editingArticle.title}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        title: e.target.value,
                        slug: e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')
                          .replace(/(^-|-$)/g, ''),
                      })
                    }
                    className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#13221B] mb-1">
                    Kategori Topik
                  </label>
                  <input
                    type="text"
                    required
                    value={editingArticle.category}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        category: e.target.value,
                      })
                    }
                    className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#13221B] mb-1">
                    Estimasi Baca
                  </label>
                  <input
                    type="text"
                    value={editingArticle.readTime}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        readTime: e.target.value,
                      })
                    }
                    className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#13221B] mb-1">
                    Penulis
                  </label>
                  <input
                    type="text"
                    value={editingArticle.author}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        author: e.target.value,
                      })
                    }
                    className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs"
                  />
                </div>
              </div>

              {/* Mandatory GEO TL;DR Box Editor */}
              <div className="p-4 rounded-2xl bg-[#E8F5EE] border border-[#2E8B57]/30 space-y-1.5">
                <label className="block text-xs font-extrabold text-[#113628]">
                  Kotak &ldquo;Ringkasan Cepat (TL;DR)&rdquo; — Wajib 2-3
                  Kalimat Padat untuk Mesin Pencari AI (GEO)
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingArticle.tldr}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      tldr: e.target.value,
                    })
                  }
                  className="w-full p-3 rounded-xl bg-white border border-slate-200 text-xs leading-relaxed font-medium"
                />
              </div>

              {/* Article Content Paragraphs */}
              <div>
                <label className="block text-xs font-bold text-[#13221B] mb-1">
                  Isi Artikel Lengkap (Pisahkan Setiap Paragraf dengan Baris
                  Baru / Enter)
                </label>
                <textarea
                  rows={5}
                  required
                  value={editingArticle.content.join('\n\n')}
                  onChange={(e) =>
                    setEditingArticle({
                      ...editingArticle,
                      content: e.target.value
                        .split(/\n+/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full p-3.5 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs leading-relaxed"
                />
              </div>

              {/* Key Herbs Latin Table Editor */}
              <div className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/90 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-extrabold text-[#113628]">
                    Referensi Ilmiah Rimpang di Artikel Ini
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingArticle({
                        ...editingArticle,
                        keyHerbs: [
                          ...editingArticle.keyHerbs,
                          {
                            name: 'Kencur Madura',
                            latin: 'Kaempferia galanga',
                            role: 'Membantu menyegarkan kebugaran tubuh',
                          },
                        ],
                      })
                    }
                    className="px-3 py-1 rounded-full bg-[#113628] text-white text-[11px] font-extrabold cursor-pointer"
                  >
                    + Tambah Rimpang
                  </button>
                </div>

                <div className="space-y-2">
                  {editingArticle.keyHerbs.map((herb, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2 rounded-xl bg-white border border-slate-200 items-center"
                    >
                      <input
                        type="text"
                        value={herb.name}
                        onChange={(e) => {
                          const next = [...editingArticle.keyHerbs];
                          next[idx] = { ...herb, name: e.target.value };
                          setEditingArticle({
                            ...editingArticle,
                            keyHerbs: next,
                          });
                        }}
                        placeholder="Nama Rimpang"
                        className="sm:col-span-3 min-h-[34px] px-2.5 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={herb.latin}
                        onChange={(e) => {
                          const next = [...editingArticle.keyHerbs];
                          next[idx] = { ...herb, latin: e.target.value };
                          setEditingArticle({
                            ...editingArticle,
                            keyHerbs: next,
                          });
                        }}
                        placeholder="Nama Ilmiah Latin"
                        className="sm:col-span-3 min-h-[34px] px-2.5 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs italic"
                      />
                      <input
                        type="text"
                        value={herb.role}
                        onChange={(e) => {
                          const next = [...editingArticle.keyHerbs];
                          next[idx] = { ...herb, role: e.target.value };
                          setEditingArticle({
                            ...editingArticle,
                            keyHerbs: next,
                          });
                        }}
                        placeholder="Peran & Khasiat Utama"
                        className="sm:col-span-5 min-h-[34px] px-2.5 rounded-lg bg-[#F9FCFA] border border-slate-200 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditingArticle({
                            ...editingArticle,
                            keyHerbs: editingArticle.keyHerbs.filter(
                              (_, i) => i !== idx
                            ),
                          })
                        }
                        className="sm:col-span-1 p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Products Checkboxes */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#13221B]">
                  Produk Jamu Terkait yang Ditampilkan di Bawah Artikel:
                </label>
                <div className="flex flex-wrap gap-2">
                  {products.map((p) => {
                    const isChecked =
                      editingArticle.relatedProductIds.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          const nextIds = isChecked
                            ? editingArticle.relatedProductIds.filter(
                                (id) => id !== p.id
                              )
                            : [...editingArticle.relatedProductIds, p.id];
                          setEditingArticle({
                            ...editingArticle,
                            relatedProductIds: nextIds,
                          });
                        }}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                          isChecked
                            ? 'bg-[#113628] text-white border-[#113628]'
                            : 'bg-[#F9FCFA] text-[#13221B] border-slate-200 hover:bg-[#E8F5EE]'
                        }`}
                      >
                        {isChecked ? '✓ ' : '+ '}
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingArticle(null)}
                  className="min-h-[44px] px-5 rounded-full bg-slate-100 text-xs font-bold text-[#13221B] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="min-h-[44px] px-6 rounded-full bg-[#113628] text-white text-xs font-extrabold cursor-pointer shadow-md"
                >
                  Terbitkan / Simpan Postingan Tahukah Kamu
                </button>
              </div>
            </form>
          )}

          {/* List of 12 SEO Articles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {articles.map((art, index) => (
              <div
                key={art.id}
                className="rounded-3xl bg-white p-5 border border-slate-200/80 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#64748B]">
                    <span className="font-extrabold text-[#2E8B57]">
                      #{index + 1} · {art.category}
                    </span>
                    <span>
                      {art.publishedAt} · {art.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#13221B] leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[#64748B] line-clamp-2">
                    <strong>TL;DR:</strong> {art.tldr}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-semibold text-[#64748B]">
                    {art.keyHerbs.length} rimpang ·{' '}
                    {art.relatedProductIds.length} produk terkait
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingArticle(art)}
                      className="min-h-[36px] px-4 rounded-full bg-[#E8F5EE] text-[#113628] text-xs font-extrabold hover:bg-[#d7ede1] cursor-pointer"
                    >
                      Edit Artikel
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteArticle(art.id)}
                      aria-label={`Hapus artikel ${art.title}`}
                      className="min-h-[36px] min-w-[36px] rounded-full bg-rose-50 text-rose-600 flex items-center justify-center hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: MANAJEMEN PESANAN 1-KLIK & CETAK LABEL */}
      {activeTab === 'orders' && (
        <div className="rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <h2 className="text-lg font-extrabold text-[#13221B]">
              Manajemen Pesanan & Resi Pengiriman ({orders.length})
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Cari ID pesanan / nama / kota..."
                  className="min-h-[38px] pl-8 pr-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-semibold"
                />
              </div>

              {(['ALL', 'Menunggu Bayar', 'Diproses', 'Dikirim', 'Selesai'] as const).map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setOrderStatusFilter(st)}
                    className={`min-h-[36px] px-3 rounded-full text-xs font-extrabold cursor-pointer ${
                      orderStatusFilter === st
                        ? 'bg-[#113628] text-white'
                        : 'bg-[#F9FCFA] text-[#64748B] hover:bg-[#E8F5EE]'
                    }`}
                  >
                    {st === 'ALL' ? 'Semua' : st}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-4">
            {filteredAdminOrders.map((o) => (
              <div
                key={o.id}
                className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-extrabold text-[#113628]">
                      {o.id}
                    </span>
                    <span>·</span>
                    <span className="text-[#64748B]">{o.createdAt}</span>
                    <span>·</span>
                    <span className="font-bold text-[#2E8B57]">{o.status}</span>
                  </div>
                  <p className="text-xs font-extrabold text-[#13221B]">
                    {o.customerName} ({o.customerPhone}) — {o.customerAddress},{' '}
                    {o.customerCity}
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Produk:{' '}
                    {o.items
                      .map(
                        (i) =>
                          `${i.productName} (${i.variantName} - ${i.sizeLabel}) x${i.quantity}`
                      )
                      .join(', ')}
                  </p>
                  <p className="text-xs font-extrabold text-[#113628] tabular-nums">
                    Total: {formatRupiah(o.total)} ({o.paymentMethod} ·{' '}
                    {o.courier})
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={o.trackingNumber ?? ''}
                    onChange={(e) =>
                      updateOrderStatus(o.id, o.status, e.target.value)
                    }
                    placeholder="Input Nomor Resi..."
                    aria-label={`Nomor resi untuk pesanan ${o.id}`}
                    className="min-h-[40px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-mono"
                  />

                  <select
                    aria-label={`Status pesanan ${o.id}`}
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(
                        o.id,
                        e.target.value as OrderStatus,
                        o.trackingNumber
                      )
                    }
                    className="min-h-[40px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#113628]"
                  >
                    <option value="Menunggu Bayar">Menunggu Bayar</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Dikirim">Dikirim</option>
                    <option value="Selesai">Selesai</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => setPrintingOrder(o)}
                    className="min-h-[40px] px-4 rounded-xl bg-[#113628] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#5CC489]" />
                    <span>Cetak Label</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: PENGATURAN TOKO, SEMUA GAMBAR HERO BANNER, CUSTOM QRIS & KUPON PROMO */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (7 cols): Pengaturan Toko, Unggah Gambar Semua Slide Hero Banner & Custom QRIS */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateStoreSettings(settingsForm);
              if (bannerForm) saveHeroBanner(bannerForm);
            }}
            className="lg:col-span-7 rounded-3xl bg-white p-6 border border-slate-200/80 space-y-5"
          >
            <div className="flex items-center gap-2">
              <Settings className="w-4 h-4 text-[#2E8B57]" />
              <h2 className="text-base font-extrabold text-[#13221B]">
                Pengaturan Toko, Gambar Hero Banner & QRIS Pembayaran
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#13221B] mb-1">
                  Nama Brand Toko
                </label>
                <input
                  type="text"
                  value={settingsForm.storeName}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      storeName: e.target.value,
                    })
                  }
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#13221B] mb-1">
                  Nomor WhatsApp Admin (628...)
                </label>
                <input
                  type="text"
                  value={settingsForm.whatsappNumber}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      whatsappNumber: e.target.value,
                    })
                  }
                  className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#13221B] mb-1">
                Pengumuman Promo Atas
              </label>
              <input
                type="text"
                value={settingsForm.promoAnnouncement}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    promoAnnouncement: e.target.value,
                  })
                }
                className="w-full min-h-[42px] px-3 rounded-xl bg-[#F9FCFA] border border-slate-200 text-xs"
              />
            </div>

            {/* Kustomisasi Semua Slide Hero Banner & Unggah Gambar Full Kanan */}
            {bannerForm && (
              <div className="p-4 rounded-2xl bg-[#E8F5EE] space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-[#113628] flex items-center gap-1.5">
                    <ImagePlus className="w-4 h-4 text-[#2E8B57]" />
                    <span>Kustomisasi & Unggah Gambar Hero Banner Full Kanan</span>
                  </p>
                  <div className="flex items-center gap-1.5">
                    {heroBanners.map((b, idx) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => handleSelectBannerSlide(idx)}
                        className={`px-3 py-1 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer ${
                          selectedBannerIdx === idx
                            ? 'bg-[#113628] text-white'
                            : 'bg-white text-[#113628] hover:bg-[#d7ede1]'
                        }`}
                      >
                        Slide {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                      Headline Baris 1
                    </label>
                    <input
                      type="text"
                      value={bannerForm.headlineLine1}
                      onChange={(e) =>
                        setBannerForm({
                          ...bannerForm,
                          headlineLine1: e.target.value,
                        })
                      }
                      className="w-full min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                      Headline Baris 2
                    </label>
                    <input
                      type="text"
                      value={bannerForm.headlineLine2}
                      onChange={(e) =>
                        setBannerForm({
                          ...bannerForm,
                          headlineLine2: e.target.value,
                        })
                      }
                      className="w-full min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                      Subjudul Hero Banner
                    </label>
                    <input
                      type="text"
                      value={bannerForm.subtitle}
                      onChange={(e) =>
                        setBannerForm({
                          ...bannerForm,
                          subtitle: e.target.value,
                        })
                      }
                      className="w-full min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                      Produk Unggulan Slide Ini
                    </label>
                    <select
                      value={bannerForm.featuredProductId}
                      onChange={(e) =>
                        setBannerForm({
                          ...bannerForm,
                          featuredProductId: e.target.value,
                        })
                      }
                      className="w-full min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Upload Custom Hero Banner Right Image */}
                <div className="p-3 rounded-xl bg-white border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={bannerPreviewImageSrc}
                      alt="Preview Banner"
                      className="w-16 h-14 rounded-xl bg-[#E8F5EE] object-cover shrink-0 border border-slate-200"
                    />
                    <div className="space-y-1">
                      <label className="block text-[11px] font-extrabold text-[#113628]">
                        Unggah Gambar Produk Full Kanan Banner (Slide{' '}
                        {selectedBannerIdx + 1})
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleBannerImageUpload}
                        className="text-xs text-[#64748B] file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-[11px] file:font-bold file:bg-[#E8F5EE] file:text-[#113628]"
                      />
                    </div>
                  </div>
                  {bannerForm.customImageUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setBannerForm({
                          ...bannerForm,
                          customImageUrl: undefined,
                        })
                      }
                      className="px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Reset Gambar Default
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Kustomisasi Gambar QRIS Pembayaran Keranjang & Checkout */}
            <div className="p-4 rounded-2xl bg-[#F9FCFA] border border-[#2E8B57]/30 space-y-3.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-extrabold text-[#113628] flex items-center gap-1.5">
                  <QrCode className="w-4 h-4 text-[#2E8B57]" />
                  <span>
                    Kustomisasi Gambar QRIS Pembayaran (Tampil di Keranjang &
                    Pesanan)
                  </span>
                </p>
                {settingsForm.qrisImageUrl && (
                  <button
                    type="button"
                    onClick={() =>
                      setSettingsForm({
                        ...settingsForm,
                        qrisImageUrl: undefined,
                      })
                    }
                    className="px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-[11px] font-bold cursor-pointer"
                  >
                    Gunakan QRIS Standar
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                    Nama Merchant QRIS
                  </label>
                  <input
                    type="text"
                    value={settingsForm.qrisMerchantName}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        qrisMerchantName: e.target.value,
                      })
                    }
                    placeholder="JAMU ASLI MADURA KERATON"
                    className="w-full min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#13221B] mb-1">
                    Nomor NMID QRIS
                  </label>
                  <input
                    type="text"
                    value={settingsForm.qrisNmid}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        qrisNmid: e.target.value,
                      })
                    }
                    placeholder="ID1026098812441"
                    className="w-full min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 p-3 rounded-xl bg-white border border-slate-200">
                <img
                  src={qrisPreviewSrc}
                  alt="Preview QRIS Toko"
                  className="w-28 h-auto rounded-xl border border-slate-200 p-1 shrink-0"
                />
                <div className="space-y-1.5">
                  <label className="block text-xs font-extrabold text-[#113628]">
                    Unggah Gambar Kode QRIS Custom Toko Anda (PNG/JPG)
                  </label>
                  <p className="text-[11px] text-[#64748B]">
                    Gambar QRIS yang Anda unggah di sini otomatis ditampilkan
                    pada laci Keranjang Checkout, halaman Konfirmasi Pesanan,
                    dan halaman Lacak Pesanan pembeli.
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleQrisImageUpload}
                    className="w-full text-xs text-[#64748B] file:mr-2 file:py-1.5 file:px-3.5 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#E8F5EE] file:text-[#113628]"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs sm:text-sm font-extrabold shadow-md transition-colors cursor-pointer"
            >
              Simpan Pengaturan Toko, Banner & QRIS
            </button>
          </form>

          {/* Right Column (5 cols): Kelola Kupon Diskon */}
          <div className="lg:col-span-5 rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#2E8B57]" />
              <h2 className="text-base font-extrabold text-[#13221B]">
                Manajemen Kupon Promo
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newCouponCode.trim()) return;
                const c: Coupon = {
                  code: newCouponCode.toUpperCase().trim(),
                  discountPercent: newCouponPercent,
                  freeShipping: newCouponPercent === 0,
                  minPurchase: newCouponMin,
                  description:
                    newCouponDesc || `Diskon ${newCouponPercent}% Jamu Madura`,
                  active: true,
                };
                saveCoupon(c);
                setNewCouponCode('');
                setNewCouponDesc('');
              }}
              className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 space-y-3"
            >
              <p className="text-xs font-bold text-[#13221B]">
                Tambah Kupon Baru
              </p>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={newCouponCode}
                  onChange={(e) =>
                    setNewCouponCode(e.target.value.toUpperCase())
                  }
                  placeholder="KODE (mis: MADURA20)"
                  className="min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-bold uppercase"
                />
                <input
                  type="number"
                  min={0}
                  max={90}
                  value={newCouponPercent}
                  onChange={(e) => setNewCouponPercent(Number(e.target.value))}
                  placeholder="Diskon %"
                  className="min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs"
                />
                <input
                  type="number"
                  value={newCouponMin}
                  onChange={(e) => setNewCouponMin(Number(e.target.value))}
                  placeholder="Min Belanja"
                  className="min-h-[38px] px-3 rounded-xl bg-white border border-slate-200 text-xs"
                />
              </div>
              <button
                type="submit"
                className="w-full min-h-[40px] rounded-full bg-[#2E8B57] text-white text-xs font-extrabold cursor-pointer"
              >
                + Tambah Kupon Promo
              </button>
            </form>

            <div className="space-y-2.5">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className="p-3.5 rounded-2xl bg-[#E8F5EE] flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-mono font-extrabold text-[#113628]">
                      {c.code}{' '}
                      <span className="font-sans font-semibold text-[#2E8B57]">
                        (
                        {c.freeShipping
                          ? 'Gratis Ongkir'
                          : `Diskon ${c.discountPercent}%`}
                        )
                      </span>
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      {c.description} · Min. {formatRupiah(c.minPurchase)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteCoupon(c.code)}
                    aria-label={`Hapus kupon ${c.code}`}
                    className="min-h-[36px] min-w-[36px] rounded-full bg-white text-rose-600 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: AFFILIATE & KOMISI GOOGLE OTOMATIS */}
      {activeTab === 'affiliates' && (
        <div className="space-y-6">
          {/* Real-Time Affiliate Performance Metrics Sub-Section */}
          <div className="rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#2E8B57] uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-[#2E8B57] animate-pulse" />
                  <span>METRIK PERFORMA AFFILIATE REAL-TIME</span>
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#13221B]">
                  Ringkasan Clicks, Conversions &amp; Pending Payouts
                </h3>
              </div>
              <span className="text-xs font-bold text-[#64748B] tabular-nums">
                Total Omzet Referral:{' '}
                <strong className="text-[#113628]">
                  {formatRupiah(affiliateMetrics.totalReferredRevenue)}
                </strong>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-[#F9FCFA] p-4 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-[#64748B] block">
                  Total Clicks (Klik Link)
                </span>
                <p className="text-2xl font-extrabold text-[#13221B] tabular-nums">
                  {affiliateMetrics.totalClicks} Klik
                </p>
                <p className="text-[11px] text-[#2E8B57] font-semibold">
                  {affiliateMetrics.totalAffiliates} mitra aktif membagikan link
                </p>
              </div>

              <div className="rounded-2xl bg-[#F9FCFA] p-4 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-[#64748B] block">
                  Total Conversions (Konversi)
                </span>
                <p className="text-2xl font-extrabold text-[#113628] tabular-nums">
                  {affiliateMetrics.totalConversions} Order
                </p>
                <p className="text-[11px] text-[#2E8B57] font-extrabold tabular-nums">
                  Rasio Konversi: {affiliateMetrics.conversionRatePercent}%
                </p>
              </div>

              <div className="rounded-2xl bg-[#E8F5EE] p-4 border border-[#2E8B57]/35 space-y-1">
                <span className="text-xs font-extrabold text-[#113628] block">
                  Pending Payouts (Siap Cair)
                </span>
                <p className="text-2xl font-extrabold text-[#2E8B57] tabular-nums">
                  {formatRupiah(affiliateMetrics.totalPendingPayouts)}
                </p>
                <p className="text-[11px] text-[#113628] font-semibold">
                  {affiliateMetrics.pendingPayoutRequestsCount} mitra mengajukan
                  pencairan
                </p>
              </div>

              <div className="rounded-2xl bg-[#F9FCFA] p-4 border border-slate-200/80 space-y-1">
                <span className="text-xs font-semibold text-[#64748B] block">
                  Total Komisi Sudah Dicairkan
                </span>
                <p className="text-2xl font-extrabold text-[#C89B3C] tabular-nums">
                  {formatRupiah(affiliateMetrics.totalPaidCommissions)}
                </p>
                <p className="text-[11px] text-[#64748B] font-semibold">
                  Riwayat pencairan terverifikasi
                </p>
              </div>
            </div>
          </div>

          {/* Global Commission Rate Config Card */}
          <div className="rounded-3xl bg-white p-6 border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-extrabold text-[#2E8B57] uppercase tracking-wider">
                PENGATURAN SISTEM AFFILIATE GOOGLE OTOMATIS
              </span>
              <h2 className="text-lg font-extrabold text-[#13221B]">
                Kelola Mitra Affiliate, Persentase Komisi & Pencairan Saldo
              </h2>
              <p className="text-xs text-[#64748B]">
                Setiap pengguna yang login dengan Akun Google otomatis terdaftar
                dan mendapatkan kode referral unik. Anda dapat mengatur komisi
                global dan mencairkan saldo dalam 1 klik.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateStoreSettings(settingsForm);
              }}
              className="flex items-center gap-2.5 bg-[#F9FCFA] p-3 rounded-2xl border border-slate-200 shrink-0"
            >
              <label className="text-xs font-extrabold text-[#13221B] whitespace-nowrap">
                Komisi Default (%):
              </label>
              <input
                type="number"
                min={1}
                max={50}
                value={settingsForm.affiliateCommissionPercent ?? 10}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    affiliateCommissionPercent: Number(e.target.value) || 10,
                  })
                }
                className="w-20 min-h-[40px] px-3 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-center text-[#113628]"
              />
              <button
                type="submit"
                className="min-h-[40px] px-4 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold cursor-pointer"
              >
                Simpan Komisi
              </button>
            </form>
          </div>

          {/* Registered Google Affiliates List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#13221B]">
                  Daftar Mitra Affiliate Akun Google ({affiliates.length})
                </h3>
              </div>

              <div className="space-y-3">
                {affiliates.map((aff) => (
                  <div
                    key={aff.uid}
                    className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-extrabold text-[#13221B]">
                          {aff.displayName}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#E8F5EE] text-[#113628] font-mono text-xs font-extrabold">
                          {aff.affiliateCode}
                        </span>
                        {aff.payoutRequested && (
                          <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                            Minta Pencairan
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#64748B]">
                        {aff.email} · Komisi {aff.commissionRatePercent}%
                      </p>
                      <p className="text-xs text-[#13221B] font-semibold">
                        Rekening Pencairan:{' '}
                        <strong className="text-[#113628]">
                          {aff.bankName} — {aff.bankAccountNumber || 'Belum diisi'}{' '}
                          (a.n. {aff.bankAccountName})
                        </strong>
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                        <span className="text-[#64748B]">
                          Klik: <strong>{aff.totalClicks}</strong>
                        </span>
                        <span className="text-[#64748B]">
                          Order: <strong>{aff.totalConversions}</strong>
                        </span>
                        <span className="text-[#2E8B57] font-extrabold">
                          Siap Cair: {formatRupiah(aff.pendingCommission)}
                        </span>
                        <span className="text-[#C89B3C] font-bold">
                          Sudah Cair: {formatRupiah(aff.paidCommission)}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <button
                        type="button"
                        disabled={aff.pendingCommission <= 0}
                        onClick={() => void approveAffiliatePayout(aff.uid)}
                        className={`min-h-[42px] px-4 rounded-full text-xs font-extrabold transition-colors ${
                          aff.pendingCommission > 0
                            ? 'bg-[#2E8B57] hover:bg-[#237046] text-white cursor-pointer shadow-xs'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {aff.pendingCommission > 0
                          ? `Cairkan ${formatRupiah(aff.pendingCommission)}`
                          : 'Saldo Rp 0'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Commission Ledger / Recent Referred Orders */}
            <div className="lg:col-span-5 rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4">
              <h3 className="text-base font-extrabold text-[#13221B]">
                Log Komisi Pesanan Referral ({affiliateCommissions.length})
              </h3>
              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                {affiliateCommissions.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-extrabold text-[#113628]">
                          {rec.orderId}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#E8F5EE] text-[#113628] font-mono text-[10px] font-extrabold">
                          {rec.affiliateCode}
                        </span>
                      </div>
                      <p className="font-semibold text-[#13221B] mt-0.5">
                        Pembeli: {rec.customerName}
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        {rec.createdAt} · Total {formatRupiah(rec.orderTotal)}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-extrabold text-[#2E8B57] tabular-nums">
                        +{formatRupiah(rec.commissionAmount)}
                      </p>
                      <span
                        className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          rec.status === 'Cair'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {rec.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Printable Shipping Label Modal */}
      {printingOrder && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Cetak Label Pengiriman"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <div
              id="printable-shipping-label"
              className="p-5 border-2 border-[#113628] rounded-2xl space-y-3 text-xs text-[#13221B]"
            >
              <div className="flex items-center justify-between border-b-2 border-[#113628] pb-2">
                <div>
                  <p className="text-sm font-extrabold text-[#113628]">
                    {storeSettings.storeName.toUpperCase()}
                  </p>
                  <p className="text-[10px] text-[#64748B]">
                    Pusat Produk Asli Madura · Kabupaten Pamekasan, Provinsi Jawa Timur
                  </p>
                </div>
                <span className="font-mono font-extrabold text-sm">
                  {printingOrder.id}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-[#E8F5EE] p-2.5 rounded-xl">
                <div>
                  <span className="text-[10px] text-[#64748B] block">
                    Kurir Pengiriman:
                  </span>
                  <strong className="text-xs">{printingOrder.courier}</strong>
                </div>
                <div>
                  <span className="text-[10px] text-[#64748B] block">
                    Nomor Resi:
                  </span>
                  <strong className="font-mono text-xs">
                    {printingOrder.trackingNumber || 'JTM-PROSES'}
                  </strong>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-[10px] font-bold text-[#64748B] uppercase">
                  Kepada Penerima:
                </p>
                <p className="text-sm font-extrabold">
                  {printingOrder.customerName} ({printingOrder.customerPhone})
                </p>
                <p className="text-xs leading-snug">
                  {printingOrder.customerAddress}, {printingOrder.customerCity}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-2 space-y-1">
                <p className="text-[10px] font-bold text-[#64748B] uppercase">
                  Isi Paket Herbal:
                </p>
                {printingOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between font-semibold">
                    <span>
                      {item.productName} ({item.variantName} · {item.sizeLabel})
                    </span>
                    <span>x{item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setPrintingOrder(null)}
                className="min-h-[42px] px-4 rounded-full bg-slate-100 text-xs font-bold text-[#13221B]"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[42px] px-5 rounded-full bg-[#113628] text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#5CC489]" />
                <span>Cetak Sekarang (Print)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
