import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Heart,
  Package,
  RefreshCw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import type { BenefitCategory, OrderStatus } from '../types';
import {
  downloadQrisImage,
  filterAndSortProducts,
  formatRupiah,
  generateQrisSvgDataUri,
} from '../utils/commerce';

const CATEGORIES: BenefitCategory[] = [
  'Populer',
  'Paket Mitra',
  'Oleh-Oleh',
  'Souvenir',
  'Stamina',
  'Kewanitaan',
  'Pegal Linu',
  'Pelangsing',
  'Imunitas',
];

export const SearchCatalogPage: React.FC = () => {
  const {
    products,
    articles,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    wishlistIds,
    openProductDetail,
    addToCart,
    toggleWishlist,
    showToast,
  } = useStore();

  const [maxPrice, setMaxPrice] = useState<number>(2500000);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'rating-desc'>(
    'popular'
  );
  const [activeCariTab, setActiveCariTab] = useState<'produk' | 'tahukah-kamu'>(
    'produk'
  );
  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    articles[0]?.id ?? 'art-1'
  );
  const [selectedTopicCategory, setSelectedTopicCategory] =
    useState<string>('Semua Topik');

  // Instant 60fps catalog filtering via useMemo
  const results = useMemo(
    () =>
      filterAndSortProducts(products, {
        category: selectedCategory,
        searchQuery,
        maxPrice,
        sortBy,
      }),
    [products, selectedCategory, searchQuery, maxPrice, sortBy]
  );

  const articleCategories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['Semua Topik', ...unique];
  }, [articles]);

  const matchingArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchCat =
        selectedTopicCategory === 'Semua Topik' ||
        art.category === selectedTopicCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [
        art.title,
        art.category,
        art.tldr,
        ...art.content,
        ...art.keyHerbs.map((h) => `${h.name} ${h.latin} ${h.role}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, searchQuery, selectedTopicCategory]);

  const activeArticle =
    matchingArticles.find((a) => a.id === selectedArticleId) ??
    matchingArticles[0] ??
    articles[0];

  const handleOpenArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setActiveCariTab('tahukah-kamu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareArticle = async () => {
    if (!activeArticle) return;
    const shareUrl = `${window.location.origin}/?view=journal&article=${activeArticle.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(
        `Tautan artikel "${activeArticle.title}" berhasil disalin!`,
        'info'
      );
    } catch {
      showToast('Artikel siap dibagikan!', 'info');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-28 md:pb-16 space-y-6">
      <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[#13221B]">
              Cari Tahu
            </h1>
            <p className="text-xs text-[#64748B]">
              Temukan jamu keraton, paket mitra &amp; partai, oleh-oleh khas,
              souvenir Batik Madura, serta artikel edukasi pilihan
            </p>
          </div>

          {/* Segmented Switcher: Produk | Tahukah Kamu */}
          <div
            role="tablist"
            aria-label="Pilih tab pencarian"
            className="inline-flex items-center p-1 rounded-full bg-[#E8F5EE] border border-[#2E8B57]/20 self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCariTab === 'produk'}
              onClick={() => setActiveCariTab('produk')}
              className={`min-h-[38px] px-4 rounded-full text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                activeCariTab === 'produk'
                  ? 'bg-[#113628] text-white shadow-xs'
                  : 'text-[#113628] hover:bg-white/60'
              }`}
            >
              Produk ({results.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCariTab === 'tahukah-kamu'}
              onClick={() => setActiveCariTab('tahukah-kamu')}
              className={`min-h-[38px] px-4 rounded-full text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                activeCariTab === 'tahukah-kamu'
                  ? 'bg-[#113628] text-white shadow-xs'
                  : 'text-[#113628] hover:bg-white/60'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Tahukah Kamu ({matchingArticles.length})</span>
            </button>
          </div>
        </div>

        {/* Instant Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeCariTab === 'produk'
                ? 'Cari Empot-Empot, Kripik Tette, Petis Tuna, Batik Pamekasan, atau nama rimpang...'
                : 'Cari artikel Tahukah Kamu (misal: empot-empot, nyeri haid, waktu minum jamu, batik)...'
            }
            aria-label="Cari produk dan artikel Tahukah Kamu Asli Madura"
            className="w-full min-h-[48px] pl-11 pr-10 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#113628]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Bersihkan kata kunci"
              className="absolute right-3 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {activeCariTab === 'produk' ? (
          /* Category Pills + Sort + Max Price Filter */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pt-1">
            <div className="lg:col-span-6 flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#113628] text-white'
                      : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d5ebdf]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="lg:col-span-3 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#113628] shrink-0" />
              <label
                htmlFor="price-range-slider"
                className="text-xs font-bold text-[#13221B] whitespace-nowrap"
              >
                Maks: {formatRupiah(maxPrice)}
              </label>
              <input
                id="price-range-slider"
                type="range"
                min={50000}
                max={2500000}
                step={25000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#113628] cursor-pointer"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                aria-label="Urutkan produk"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as 'popular' | 'price-asc' | 'rating-desc'
                  )
                }
                className="w-full min-h-[42px] px-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-xs font-bold text-[#13221B]"
              >
                <option value="popular">Urutkan: Terlaris &amp; Populer</option>
                <option value="price-asc">Urutkan: Harga Termurah</option>
                <option value="rating-desc">Urutkan: Rating Tertinggi</option>
              </select>
            </div>
          </div>
        ) : (
          /* Tahukah Kamu Topic Categories Filter */
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 pt-1">
            {articleCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedTopicCategory(cat)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedTopicCategory === cat
                    ? 'bg-[#113628] text-white'
                    : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d5ebdf]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {activeCariTab === 'produk' ? (
        <>
          {results.length === 0 ? (
            <div className="rounded-3xl bg-white p-12 text-center border border-slate-200/80 space-y-3">
              <p className="text-base font-extrabold text-[#13221B]">
                Tidak ditemukan produk untuk filter tersebut
              </p>
              <p className="text-xs text-[#64748B]">
                Coba atur ulang batas harga maksimal atau pilih kategori Populer.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Populer');
                  setSearchQuery('');
                  setMaxPrice(2500000);
                }}
                className="min-h-[44px] px-5 rounded-full bg-[#113628] text-white text-xs font-bold cursor-pointer"
              >
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6">
              {results.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  isWishlisted={wishlistIds.includes(prod.id)}
                  onSelect={openProductDetail}
                  onAddToCart={(p) => addToCart(p)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          )}

          {/* Tahukah Kamu Section Directly Inside Cari Menu */}
          <section
            aria-labelledby="cari-tahukah-kamu-heading"
            className="pt-2 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#2E8B57]">
                  TAHUKAH KAMU · EDUKASI &amp; REFERENSI
                </p>
                <h2
                  id="cari-tahukah-kamu-heading"
                  className="text-lg sm:text-xl font-extrabold text-[#13221B]"
                >
                  Tahukah Kamu? ({matchingArticles.length} Artikel Pilihan)
                </h2>
                <p className="text-xs text-[#64748B]">
                  Panduan ilmiah &amp; praktis seputar Jamu Keraton, Oleh-Oleh,
                  dan Budaya Asli Madura
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveCariTab('tahukah-kamu')}
                className="min-h-[44px] px-4 rounded-full bg-[#E8F5EE] hover:bg-[#d5ebdf] text-[#113628] text-xs font-extrabold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#2E8B57]" />
                <span>Baca Semua Artikel</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {matchingArticles.length === 0 ? (
              <div className="rounded-3xl bg-white p-6 text-center border border-slate-200/80 text-xs text-[#64748B]">
                Belum ada artikel Tahukah Kamu yang cocok dengan kata kunci "
                {searchQuery}".
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {matchingArticles.slice(0, 6).map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => handleOpenArticle(art.id)}
                    className="text-left p-5 rounded-3xl bg-white border border-slate-200/80 hover:border-[#2E8B57]/50 hover:shadow-md transition-all space-y-2.5 flex flex-col justify-between cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-extrabold text-[#2E8B57]">
                          {art.category}
                        </span>
                        <span className="text-[#64748B]">{art.readTime}</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-[#13221B] leading-snug line-clamp-2">
                        {art.title}
                      </h3>
                      <p className="text-xs text-[#64748B] line-clamp-3 leading-relaxed">
                        {art.tldr}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#113628] pt-1">
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#2E8B57]" />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </>
      ) : (
        /* Full Interactive Tahukah Kamu Reader Inside Menu Cari */
        <div className="space-y-5">
          {matchingArticles.length === 0 ? (
            <div className="rounded-3xl bg-white p-10 text-center border border-slate-200/80 space-y-3">
              <p className="text-base font-extrabold text-[#13221B]">
                Tidak ada artikel Tahukah Kamu yang cocok
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTopicCategory('Semua Topik');
                }}
                className="min-h-[44px] px-5 rounded-full bg-[#113628] text-white text-xs font-bold cursor-pointer"
              >
                Tampilkan Semua Artikel
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Article List */}
              <div className="lg:col-span-5 space-y-2.5 max-h-[720px] overflow-y-auto pr-1">
                {matchingArticles.map((art, index) => {
                  const isSelected = activeArticle?.id === art.id;
                  return (
                    <button
                      key={art.id}
                      type="button"
                      onClick={() => setSelectedArticleId(art.id)}
                      className={`w-full text-left p-4 rounded-3xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#113628] text-white border-[#113628] shadow-md'
                          : 'bg-white text-[#13221B] border-slate-200/80 hover:bg-[#E8F5EE]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`font-extrabold ${
                            isSelected ? 'text-[#5CC489]' : 'text-[#2E8B57]'
                          }`}
                        >
                          #{index + 1} · {art.category}
                        </span>
                        <span
                          className={
                            isSelected ? 'text-white/75' : 'text-[#64748B]'
                          }
                        >
                          {art.readTime}
                        </span>
                      </div>
                      <h2 className="text-xs sm:text-sm font-extrabold mt-1.5 leading-snug">
                        {art.title}
                      </h2>
                      <p
                        className={`text-[11px] mt-1 line-clamp-2 ${
                          isSelected ? 'text-white/80' : 'text-[#64748B]'
                        }`}
                      >
                        {art.tldr}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Full Article Reader with GEO TL;DR Box */}
              {activeArticle && (
                <article className="lg:col-span-7 rounded-3xl bg-white p-5 sm:p-8 border border-slate-200/80 space-y-5 self-start">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                        <span className="font-extrabold text-[#2E8B57]">
                          {activeArticle.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeArticle.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeArticle.readTime}</span>
                      </div>

                      <button
                        type="button"
                        onClick={handleShareArticle}
                        className="min-h-[36px] px-3.5 rounded-full bg-[#E8F5EE] text-[#113628] text-[11px] font-extrabold hover:bg-[#d7ede1] cursor-pointer"
                      >
                        Salin Tautan Artikel
                      </button>
                    </div>

                    <h2 className="text-lg sm:text-2xl font-extrabold text-[#13221B] leading-tight">
                      {activeArticle.title}
                    </h2>
                  </div>

                  {/* Mandatory GEO Ringkasan Cepat (TL;DR) */}
                  <div className="p-4 sm:p-5 rounded-3xl bg-[#E8F5EE] border border-[#2E8B57]/25 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-extrabold text-[#113628]">
                      <Sparkles className="w-4 h-4 text-[#2E8B57]" />
                      <span>Ringkasan Cepat (TL;DR)</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#13221B] leading-relaxed font-medium">
                      {activeArticle.tldr}
                    </p>
                  </div>

                  <div className="space-y-4 text-sm text-[#13221B] leading-relaxed">
                    {activeArticle.content.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  {activeArticle.keyHerbs.length > 0 && (
                    <div className="pt-3 space-y-2.5">
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#113628] flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-[#2E8B57]" />
                        <span>Profil Rimpang &amp; Bahan Herbal Utama</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {activeArticle.keyHerbs.map((herb, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200/80"
                          >
                            <p className="text-xs font-extrabold text-[#13221B]">
                              {herb.name}
                            </p>
                            <p className="text-[11px] italic text-[#C89B3C] font-semibold">
                              {herb.latin}
                            </p>
                            <p className="text-xs text-[#64748B] mt-1">
                              {herb.role}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeArticle.relatedProductIds.length > 0 && (
                    <div className="pt-4 border-t border-slate-200/70 space-y-3">
                      <h3 className="text-xs font-extrabold text-[#13221B]">
                        Produk Asli Madura Terkait Topik Ini:
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeArticle.relatedProductIds.map((pid) => {
                          const prod = products.find((p) => p.id === pid);
                          if (!prod) return null;
                          return (
                            <div
                              key={prod.id}
                              className="p-3.5 rounded-2xl bg-[#E8F5EE] flex items-center justify-between gap-3"
                            >
                              <button
                                type="button"
                                onClick={() => openProductDetail(prod.id)}
                                className="text-left min-w-0 flex-1 cursor-pointer"
                              >
                                <p className="text-xs font-extrabold text-[#113628] truncate hover:underline">
                                  {prod.name}
                                </p>
                                <p className="text-[11px] text-[#2E8B57] font-bold tabular-nums">
                                  {formatRupiah(prod.price)}
                                </p>
                              </button>
                              <button
                                type="button"
                                onClick={() => addToCart(prod)}
                                className="min-h-[38px] px-3.5 rounded-full bg-[#113628] text-white text-[11px] font-extrabold shrink-0 cursor-pointer"
                              >
                                + Keranjang
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </article>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const WishlistPage: React.FC = () => {
  const {
    products,
    wishlistIds,
    openProductDetail,
    addToCart,
    toggleWishlist,
    navigateTo,
  } = useStore();

  const wishlistedProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-28 md:pb-16 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-[#13221B]">
            Daftar Favorit Saya
          </h1>
          <p className="text-xs text-[#64748B]">
            Simpanan produk Jamu, Oleh-Oleh & Souvenir Asli Madura pilihan Anda ({wishlistedProducts.length} produk)
          </p>
        </div>
      </div>

      {wishlistedProducts.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center border border-slate-200/80 space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#E8F5EE] text-[#113628] mx-auto flex items-center justify-center">
            <Heart className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="text-base font-extrabold text-[#13221B]">
              Belum Ada Produk di Daftar Favorit
            </h2>
            <p className="text-xs text-[#64748B]">
              Ketuk ikon hati di sudut kiri atas kartu produk untuk menyimpannya
              ke halaman ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="min-h-[44px] px-6 rounded-full bg-[#113628] text-white text-xs font-bold cursor-pointer"
          >
            Jelajahi Katalog Jamu
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlistedProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              isWishlisted={true}
              onSelect={openProductDetail}
              onAddToCart={(p) => addToCart(p)}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ORDER_STEPS: OrderStatus[] = [
  'Menunggu Bayar',
  'Diproses',
  'Dikirim',
  'Selesai',
];

export const OrdersTrackingPage: React.FC = () => {
  const { orders, reorderItems, navigateTo, storeSettings, showToast } =
    useStore();
  const [searchOrderId, setSearchOrderId] = useState('');
  const [openQrisOrderId, setOpenQrisOrderId] = useState<string>('');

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

  const filteredOrders = useMemo(() => {
    const q = searchOrderId.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        (o.trackingNumber ?? '').toLowerCase().includes(q)
    );
  }, [orders, searchOrderId]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-28 md:pb-16 space-y-6">
      <div className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-[#13221B]">
            Lacak Pesanan & Riwayat Belanja
          </h1>
          <p className="text-xs text-[#64748B]">
            Pantau tahapan pengiriman produk dari Kecamatan Pamekasan, Madura
            (69315), scan QRIS pembayaran, dan pesan ulang dengan 1 klik
          </p>
        </div>

        <input
          type="search"
          value={searchOrderId}
          onChange={(e) => setSearchOrderId(e.target.value)}
          placeholder="Cari ID Pesanan / No. Resi..."
          aria-label="Cari ID Pesanan atau nomor resi"
          className="min-h-[42px] px-4 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-xs font-medium"
        />
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-3xl bg-white p-12 text-center border border-slate-200/80 space-y-3">
          <Package className="w-10 h-10 text-[#113628] mx-auto" />
          <p className="text-base font-bold text-[#13221B]">
            Tidak ada pesanan yang cocok
          </p>
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="min-h-[44px] px-6 rounded-full bg-[#113628] text-white text-xs font-bold cursor-pointer"
          >
            Belanja Sekarang
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const currentStepIdx = ORDER_STEPS.indexOf(order.status);
            const showQris =
              openQrisOrderId === order.id ||
              order.status === 'Menunggu Bayar' ||
              order.paymentMethod === 'QRIS Instan';

            return (
              <article
                key={order.id}
                className="rounded-3xl bg-white p-5 sm:p-6 border border-slate-200/80 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-extrabold text-[#113628]">
                        {order.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#64748B]">{order.createdAt}</span>
                    </div>
                    <p className="text-xs font-bold text-[#13221B] mt-0.5">
                      Penerima: {order.customerName} ({order.customerCity})
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-[#2E8B57]">
                      {order.status}
                    </span>
                    <p className="text-sm font-extrabold text-[#113628] tabular-nums">
                      {formatRupiah(order.total)}
                    </p>
                  </div>
                </div>

                {/* Visual 4-Stage Progress Stepper */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {ORDER_STEPS.map((step, idx) => {
                    const isPassed = idx <= currentStepIdx;
                    return (
                      <div key={step} className="space-y-1.5">
                        <div
                          className={`h-2 rounded-full transition-colors ${
                            isPassed ? 'bg-[#2E8B57]' : 'bg-slate-200'
                          }`}
                        />
                        <div className="flex items-center gap-1 text-[11px] font-bold">
                          {idx === 0 && <Clock className="w-3 h-3 shrink-0" />}
                          {idx === 1 && <Package className="w-3 h-3 shrink-0" />}
                          {idx === 2 && <Truck className="w-3 h-3 shrink-0" />}
                          {idx === 3 && (
                            <CheckCircle2 className="w-3 h-3 shrink-0" />
                          )}
                          <span
                            className={`truncate ${
                              isPassed ? 'text-[#113628]' : 'text-[#64748B]'
                            }`}
                          >
                            {step}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Items, Resi Info & QRIS Payment Card */}
                <div className="p-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="space-y-1">
                    {order.items.map((item, i) => (
                      <p key={i} className="font-semibold text-[#13221B]">
                        {item.productName}{' '}
                        <span className="text-[#64748B] font-normal">
                          ({item.variantName} · {item.sizeLabel}) x
                          {item.quantity}
                        </span>
                      </p>
                    ))}
                    <p className="text-[11px] text-[#64748B] pt-1">
                      Kurir: <strong>{order.courier}</strong> · Metode:{' '}
                      <strong>{order.paymentMethod}</strong>
                      {order.trackingNumber && (
                        <>
                          {' '}
                          · No. Resi:{' '}
                          <strong className="font-mono text-[#113628]">
                            {order.trackingNumber}
                          </strong>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenQrisOrderId(
                          openQrisOrderId === order.id ? '' : order.id
                        )
                      }
                      className="min-h-[42px] px-4 rounded-full bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-xs font-extrabold transition-colors cursor-pointer"
                    >
                      {showQris ? 'Sembunyikan QRIS' : 'Lihat QRIS Toko'}
                    </button>

                    <button
                      type="button"
                      onClick={() => reorderItems(order)}
                      className="min-h-[42px] px-5 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-[#5CC489]" />
                      <span>Beli Lagi</span>
                    </button>
                  </div>
                </div>

                {showQris && (
                  <div className="p-5 rounded-3xl bg-[#F9FCFA] border border-[#2E8B57]/25 flex flex-col sm:flex-row items-center gap-5">
                    <div className="w-60 sm:w-64 max-w-full shrink-0 rounded-2xl bg-white border border-slate-200 p-3 shadow-sm">
                      <img
                        src={qrisImageSrc}
                        alt={`QRIS ${storeSettings.storeName}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-contain rounded-xl"
                      />
                    </div>
                    <div className="space-y-2.5 text-xs text-center sm:text-left flex-1">
                      <p className="text-sm font-extrabold text-[#113628]">
                        QRIS Resmi{' '}
                        {storeSettings.qrisMerchantName ||
                          storeSettings.storeName}
                      </p>
                      <p className="text-[11px] font-mono text-[#2E8B57] font-bold">
                        NMID: {storeSettings.qrisNmid || 'ID1026098812441'}
                      </p>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        Scan atau unduh gambar QRIS untuk menyelesaikan
                        pembayaran pesanan{' '}
                        <strong className="text-[#13221B]">{order.id}</strong>{' '}
                        sebesar{' '}
                        <strong className="text-[#113628]">
                          {formatRupiah(order.total)}
                        </strong>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={async () => {
                          await downloadQrisImage(
                            qrisImageSrc,
                            `QRIS-${order.id}.png`
                          );
                          showToast(
                            `Gambar QRIS untuk pesanan ${order.id} berhasil diunduh.`,
                            'success'
                          );
                        }}
                        className="min-h-[44px] px-4 rounded-full bg-[#113628] hover:bg-[#1a523c] text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-[#5CC489]" />
                        <span>Unduh Gambar QRIS</span>
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const JournalPage: React.FC = () => {
  const { articles, products, openProductDetail, navigateTo, addToCart, showToast } =
    useStore();
  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    articles[0]?.id ?? 'art-1'
  );
  const [blogSearch, setBlogSearch] = useState<string>('');
  const [selectedBlogCategory, setSelectedBlogCategory] =
    useState<string>('Semua Topik');

  const blogCategories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['Semua Topik', ...unique];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = blogSearch.trim().toLowerCase();
    return articles.filter((art) => {
      const matchCat =
        selectedBlogCategory === 'Semua Topik' ||
        art.category === selectedBlogCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [
        art.title,
        art.category,
        art.tldr,
        ...art.content,
        ...art.keyHerbs.map((h) => `${h.name} ${h.latin} ${h.role}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, blogSearch, selectedBlogCategory]);

  const activeArticle =
    filteredArticles.find((a) => a.id === selectedArticleId) ??
    filteredArticles[0] ??
    articles[0];

  const handleShareArticle = async () => {
    if (!activeArticle) return;
    const shareUrl = `${window.location.origin}/?view=journal&article=${activeArticle.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(`Tautan artikel "${activeArticle.title}" berhasil disalin!`, 'info');
    } catch {
      showToast('Artikel siap dibagikan!', 'info');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-28 md:pb-16 space-y-6">
      {/* Tahukah Kamu Blog Header */}
      <div className="rounded-[28px] bg-gradient-to-br from-[#113628] via-[#174835] to-[#2E8B57] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-md">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#C89B3C]">
            TAHUKAH KAMU · BLOG EDUKASI JAMU, OLEH-OLEH & BUDAYA ASLI MADURA
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Tahukah Kamu: {articles.length} Rahasia Jamu, Oleh-Oleh & Souvenir Asli Madura
          </h1>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            Kumpulan topik paling banyak dicari di Google seputar khasiat
            Manjakani, Jahe Merah, Galian Singset, Oleh-Oleh Rengginang Lorjuk &
            Petis Tuna, Souvenir Batik Tulis Gentongan, hingga peluang usaha
            Mitra & Distributor. Setiap artikel dilengkapi kotak{' '}
            <strong>Ringkasan Cepat (TL;DR)</strong>.
          </p>
        </div>
      </div>

      {/* Blog Search & Category Filter Bar */}
      <div className="rounded-3xl bg-white p-4 sm:p-5 border border-slate-200/80 space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={blogSearch}
              onChange={(e) => setBlogSearch(e.target.value)}
              placeholder="Cari topik di Tahukah Kamu (misal: empot-empot, nyeri haid, BKO, waktu minum jamu, mitra)..."
              aria-label="Cari artikel Tahukah Kamu"
              className="w-full min-h-[44px] pl-11 pr-9 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#113628]"
            />
            {blogSearch && (
              <button
                type="button"
                onClick={() => setBlogSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <span className="text-xs font-extrabold text-[#2E8B57] shrink-0">
            Menampilkan {filteredArticles.length} dari {articles.length} postingan
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {blogCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedBlogCategory(cat)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedBlogCategory === cat
                  ? 'bg-[#113628] text-white'
                  : 'bg-[#E8F5EE] text-[#113628] hover:bg-[#d5ebdf]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left List of 12 High-Traffic Articles */}
        <div className="lg:col-span-5 space-y-2.5 max-h-[760px] overflow-y-auto pr-1">
          {filteredArticles.map((art, index) => {
            const isSelected = activeArticle?.id === art.id;
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => setSelectedArticleId(art.id)}
                className={`w-full text-left p-4 rounded-3xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#113628] text-white border-[#113628] shadow-md'
                    : 'bg-white text-[#13221B] border-slate-200/80 hover:bg-[#E8F5EE]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-extrabold ${
                        isSelected ? 'text-[#5CC489]' : 'text-[#2E8B57]'
                      }`}
                    >
                      #{index + 1} · {art.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={isSelected ? 'text-white/75' : 'text-[#64748B]'}
                    >
                      {art.readTime}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-[#2E8B57] text-white'
                        : 'bg-[#E8F5EE] text-[#113628]'
                    }`}
                  >
                    Top Search
                  </span>
                </div>
                <h2 className="text-xs sm:text-sm font-extrabold mt-1.5 leading-snug">
                  {art.title}
                </h2>
                <p
                  className={`text-[11px] mt-1 line-clamp-2 ${
                    isSelected ? 'text-white/80' : 'text-[#64748B]'
                  }`}
                >
                  {art.tldr}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Full Article Reader */}
        {activeArticle && (
          <article className="lg:col-span-7 rounded-3xl bg-white p-6 sm:p-8 border border-slate-200/80 space-y-5 self-start">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-extrabold text-[#2E8B57]">
                    {activeArticle.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.publishedAt}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeArticle.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>Oleh {activeArticle.author}</span>
                </div>

                <button
                  type="button"
                  onClick={handleShareArticle}
                  className="px-3 py-1 rounded-full bg-[#E8F5EE] text-[#113628] text-[11px] font-extrabold hover:bg-[#d7ede1] cursor-pointer"
                >
                  Salin Tautan Artikel
                </button>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#13221B] leading-tight">
                {activeArticle.title}
              </h2>
            </div>

            {/* Mandatory GEO "Ringkasan Cepat (TL;DR)" Box at the very start of the article */}
            <div className="p-4 sm:p-5 rounded-3xl bg-[#E8F5EE] border border-[#2E8B57]/25 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#113628]">
                <Sparkles className="w-4 h-4 text-[#2E8B57]" />
                <span>Ringkasan Cepat (TL;DR)</span>
              </div>
              <p className="text-xs sm:text-sm text-[#13221B] leading-relaxed font-medium">
                {activeArticle.tldr}
              </p>
            </div>

            {/* Article Paragraphs */}
            <div className="space-y-4 text-sm text-[#13221B] leading-relaxed">
              {activeArticle.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Scientific Herb Reference Table */}
            {activeArticle.keyHerbs.length > 0 && (
              <div className="pt-3 space-y-2.5">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#113628] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#2E8B57]" />
                  <span>Profil Rimpang & Bahan Herbal Utama</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeArticle.keyHerbs.map((herb, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[#F9FCFA] border border-slate-200/80"
                    >
                      <p className="text-xs font-extrabold text-[#13221B]">
                        {herb.name}
                      </p>
                      <p className="text-[11px] italic text-[#C89B3C] font-semibold">
                        {herb.latin}
                      </p>
                      <p className="text-xs text-[#64748B] mt-1">{herb.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related Products with 1-Click Detail & Add to Cart */}
            <div className="pt-4 border-t border-slate-200/70 space-y-3">
              <h3 className="text-xs font-extrabold text-[#13221B]">
                Produk Jamu Asli Madura Terkait Topik Ini:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeArticle.relatedProductIds.map((pid) => {
                  const prod = products.find((p) => p.id === pid);
                  if (!prod) return null;
                  return (
                    <div
                      key={prod.id}
                      className="p-3.5 rounded-2xl bg-[#E8F5EE] flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => openProductDetail(prod.id)}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <p className="text-xs font-extrabold text-[#113628] truncate hover:underline">
                          {prod.name}
                        </p>
                        <p className="text-[11px] text-[#2E8B57] font-bold tabular-nums">
                          {formatRupiah(prod.price)} · Tersedia Paket Mitra
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(prod)}
                        className="px-3 py-1.5 rounded-full bg-[#113628] text-white text-[11px] font-extrabold shrink-0 cursor-pointer"
                      >
                        + Beli
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
};

