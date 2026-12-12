import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatRupiah,
  calculateUnitPrice,
  calculateShippingCost,
  calculateCartTotals,
  filterAndSortProducts,
  computeAdminKPIs,
  generateProductSvgDataUri,
  generateQrisSvgDataUri,
  generateAffiliateCode,
  calculateAffiliateCommission,
  buildAffiliateShareUrl,
  computeAffiliateMetrics,
  normalizeWhatsAppNumber,
  buildAdminWhatsAppUrl,
  ADMIN_WHATSAPP_NUMBER,
} from './commerce';
import {
  INITIAL_PRODUCTS,
  INITIAL_COUPONS,
  INITIAL_ORDERS,
  INITIAL_ARTICLES,
  INITIAL_STORE_SETTINGS,
} from '../data/seedData';

test('INITIAL_STORE_SETTINGS uses the rebranded Asli Madura title and official Admin WhatsApp 081939293357', () => {
  assert.equal(INITIAL_STORE_SETTINGS.storeName, 'Asli Madura');
  assert.equal(INITIAL_STORE_SETTINGS.whatsappNumber, '6281939293357');
  assert.equal(ADMIN_WHATSAPP_NUMBER, '6281939293357');
  assert.equal(normalizeWhatsAppNumber('081939293357'), '6281939293357');
  assert.equal(normalizeWhatsAppNumber('+62 819-3929-3357'), '6281939293357');
  assert.equal(normalizeWhatsAppNumber(''), '6281939293357');
  const waUrl = buildAdminWhatsAppUrl('081939293357', 'Halo Admin');
  assert.ok(waUrl.startsWith('https://wa.me/6281939293357?text='));
});

test('formatRupiah formats numbers in standard Indonesian Rupiah format', () => {
  assert.equal(formatRupiah(45000), 'Rp 45.000');
  assert.equal(formatRupiah(125500), 'Rp 125.500');
  assert.equal(formatRupiah(0), 'Rp 0');
});

test('calculateUnitPrice computes variant and size pricing rounded to Rp 500 including Paket Mitra & Distributor', () => {
  assert.equal(calculateUnitPrice(45000, 0, 1), 45000);
  assert.equal(calculateUnitPrice(45000, 5000, 1.5), 75000);
  // Paket Mitra (10 Pcs - 7.5x) & Paket Distributor (30 Pcs - 19.5x)
  assert.equal(calculateUnitPrice(65000, 0, 7.5), 487500);
  assert.equal(calculateUnitPrice(65000, 0, 19.5), 1267500);
});

test('calculateShippingCost differentiates local Madura/Jatim from national shipping', () => {
  const localCost = calculateShippingCost('Lokal Madura/Jatim', 'Bangkalan, Madura', 2);
  const nationalCost = calculateShippingCost('JNE Reguler', 'Jakarta Selatan', 2);
  assert.equal(localCost, 8000);
  assert.equal(nationalCost, 22000);
});

test('calculateCartTotals applies SEHAT10 and GRATISONGKIR coupons accurately', () => {
  const sampleItems = [
    {
      cartItemId: 'item-1',
      productId: 'jamu-empot-super',
      variantName: 'Kapsul' as const,
      sizeLabel: 'Isi 30',
      unitPrice: 65000,
      quantity: 2,
    },
  ];
  const sehat10 = INITIAL_COUPONS.find((c) => c.code === 'SEHAT10')!;
  const result = calculateCartTotals(sampleItems, 12000, sehat10);
  assert.equal(result.subtotal, 130000);
  assert.equal(result.discountAmount, 13000);
  assert.equal(result.finalShipping, 12000);
  assert.equal(result.total, 129000);
  assert.equal(result.couponApplied, true);

  const freeShip = INITIAL_COUPONS.find((c) => c.code === 'GRATISONGKIR')!;
  const resultFree = calculateCartTotals(sampleItems, 12000, freeShip);
  assert.equal(resultFree.finalShipping, 0);
  assert.equal(resultFree.total, 130000);
});

test('filterAndSortProducts filters by benefit category including Oleh-Oleh & Souvenir and search query', () => {
  const kewanitaan = filterAndSortProducts(INITIAL_PRODUCTS, {
    category: 'Kewanitaan',
    searchQuery: '',
    maxPrice: 250000,
    sortBy: 'popular',
  });
  assert.ok(kewanitaan.length >= 2);
  assert.ok(kewanitaan.every((p) => p.category === 'Kewanitaan'));

  const olehOleh = filterAndSortProducts(INITIAL_PRODUCTS, {
    category: 'Oleh-Oleh',
    searchQuery: '',
    maxPrice: 250000,
    sortBy: 'popular',
  });
  assert.ok(olehOleh.length >= 2);
  assert.ok(olehOleh.every((p) => p.category === 'Oleh-Oleh'));

  const souvenir = filterAndSortProducts(INITIAL_PRODUCTS, {
    category: 'Souvenir',
    searchQuery: '',
    maxPrice: 250000,
    sortBy: 'popular',
  });
  assert.ok(souvenir.length >= 2);
  assert.ok(souvenir.every((p) => p.category === 'Souvenir'));

  const manjakaniSearch = filterAndSortProducts(INITIAL_PRODUCTS, {
    category: 'Populer',
    searchQuery: 'Quercus infectoria',
    maxPrice: 250000,
    sortBy: 'popular',
  });
  assert.ok(manjakaniSearch.length >= 1);
});

test('computeAdminKPIs calculates total revenue and identifies low stock products', () => {
  const kpis = computeAdminKPIs(INITIAL_ORDERS, INITIAL_PRODUCTS);
  assert.ok(kpis.totalRevenue > 0);
  assert.ok(Array.isArray(kpis.lowStockProducts));
});

test('generateQrisSvgDataUri and generateProductSvgDataUri return valid SVG data URIs including hampers and batik', () => {
  const qrisUri = generateQrisSvgDataUri({
    merchantName: 'Asli Madura Keraton',
    nmid: 'ID1026098812441',
  });
  assert.ok(qrisUri.startsWith('data:image/svg+xml;utf8,'));
  assert.ok(decodeURIComponent(qrisUri).includes('ID1026098812441'));

  const prodUri = generateProductSvgDataUri({
    title: 'Royal Hampers',
    subtitle: 'Souvenir',
    primaryColor: '#113628',
    accentColor: '#5CC489',
    capColor: '#C89B3C',
    formType: 'hampers',
    badgeLabel: 'VIP Gift',
  });
  assert.ok(prodUri.startsWith('data:image/svg+xml;utf8,'));

  const batikUri = generateProductSvgDataUri({
    title: 'Batik Gentongan',
    subtitle: 'Souvenir',
    primaryColor: '#1E293B',
    accentColor: '#F59E0B',
    capColor: '#C89B3C',
    formType: 'batik',
    badgeLabel: 'Batik Tulis',
  });
  assert.ok(batikUri.startsWith('data:image/svg+xml;utf8,'));
});

test('all INITIAL_PRODUCTS include Paket Mitra & Distributor, hyper-realistic customImageUrl, and Aufa Imiliyana Oleh-Oleh/Souvenir items', () => {
  assert.equal(INITIAL_ARTICLES.length, 12);
  for (const art of INITIAL_ARTICLES) {
    assert.ok(art.tldr.length > 40);
    assert.ok(art.content.length >= 2);
  }
  const requiredProductIds = [
    'oleh-kripik-tette',
    'oleh-petis-udang',
    'oleh-petis-tuna',
    'oleh-otok-madura',
    'oleh-rengginang-lorjuk',
    'souvenir-batik-sekar-jagad',
    'souvenir-batik-pamekasan',
    'souvenir-royal-hampers',
    'souvenir-batik-gentongan',
  ];
  for (const reqId of requiredProductIds) {
    assert.ok(
      INITIAL_PRODUCTS.some((p) => p.id === reqId),
      `Missing required product ${reqId}`
    );
  }
  for (const prod of INITIAL_PRODUCTS) {
    assert.ok(prod.sizes.some((s) => s.label.includes('Paket Mitra')));
    assert.ok(prod.sizes.some((s) => s.label.includes('Paket Distributor')));
    assert.ok(
      prod.customImageUrl && prod.customImageUrl.startsWith('/src/assets/images/'),
      `Product ${prod.id} must have a hyper-realistic customImageUrl`
    );
  }
});

test('generateAffiliateCode, calculateAffiliateCommission, and buildAffiliateShareUrl work deterministically', () => {
  const code = generateAffiliateCode('Aufa Imiliyana', 'uid-google-94a');
  assert.equal(code, 'MADURA-AUF94A');

  const commission = calculateAffiliateCommission(250000, 10);
  assert.equal(commission, 25000);

  const shareStore = buildAffiliateShareUrl('https://aslimadura.id/', code);
  assert.equal(shareStore, 'https://aslimadura.id/?ref=MADURA-AUF94A');

  const shareProduct = buildAffiliateShareUrl(
    'https://aslimadura.id',
    code,
    'jamu-empot-empot-super-madura'
  );
  assert.equal(
    shareProduct,
    'https://aslimadura.id/?ref=MADURA-AUF94A&product=jamu-empot-empot-super-madura'
  );
});

test('computeAffiliateMetrics aggregates clicks, conversions, conversion rate, and pending payouts accurately', () => {
  const metrics = computeAffiliateMetrics(
    [
      {
        uid: 'u1',
        displayName: 'Aufa Imiliyana',
        email: 'aufa@gmail.com',
        photoURL: '',
        affiliateCode: 'MADURA-AUF001',
        commissionRatePercent: 10,
        totalClicks: 50,
        totalConversions: 10,
        pendingCommission: 145000,
        paidCommission: 420000,
        bankName: 'BCA',
        bankAccountNumber: '123',
        bankAccountName: 'Aufa',
        payoutRequested: true,
        createdAt: '2026-11-20',
        updatedAt: '2026-11-23',
      },
      {
        uid: 'u2',
        displayName: 'Rina Sumenep',
        email: 'rina@gmail.com',
        photoURL: '',
        affiliateCode: 'MADURA-RIN002',
        commissionRatePercent: 10,
        totalClicks: 30,
        totalConversions: 6,
        pendingCommission: 80000,
        paidCommission: 195000,
        bankName: 'DANA',
        bankAccountNumber: '456',
        bankAccountName: 'Rina',
        payoutRequested: false,
        createdAt: '2026-11-21',
        updatedAt: '2026-11-23',
      },
    ],
    [
      {
        id: 'COM-1',
        orderId: 'JAM-1',
        affiliateCode: 'MADURA-AUF001',
        affiliateUid: 'u1',
        customerName: 'Ibu Nadia',
        orderTotal: 245000,
        commissionAmount: 24500,
        status: 'Pending',
        createdAt: '2026-11-22',
      },
      {
        id: 'COM-2',
        orderId: 'JAM-2',
        affiliateCode: 'MADURA-RIN002',
        affiliateUid: 'u2',
        customerName: 'Bapak Hendra',
        orderTotal: 310000,
        commissionAmount: 31000,
        status: 'Cair',
        createdAt: '2026-11-21',
      },
    ]
  );

  assert.equal(metrics.totalAffiliates, 2);
  assert.equal(metrics.totalClicks, 80);
  assert.equal(metrics.totalConversions, 16);
  assert.equal(metrics.conversionRatePercent, 20);
  assert.equal(metrics.totalPendingPayouts, 225000);
  assert.equal(metrics.totalPaidCommissions, 615000);
  assert.equal(metrics.pendingPayoutRequestsCount, 1);
  assert.equal(metrics.totalReferredRevenue, 555000);
});

test('getShippingQuotes calculates multi-courier rates from Kecamatan Pamekasan 69315 including J&T, J&T Cargo, JNE, SiCepat, AnterAja, and Pos Indonesia', async () => {
  const { SHIPPING_ORIGIN, getShippingQuotes, calculateDiscountPercent } =
    await import('./commerce');

  assert.equal(
    SHIPPING_ORIGIN,
    'Kecamatan Pamekasan, Kabupaten Pamekasan, Jawa Timur, 69315'
  );

  const jakarta1Kg = getShippingQuotes({
    destination: 'Jakarta Selatan',
    weightKg: 1,
  });
  assert.equal(jakarta1Kg.length, 9);
  assert.ok(jakarta1Kg.some((q) => q.courier === 'J&T Express'));
  assert.ok(jakarta1Kg.some((q) => q.courier === 'J&T Cargo (Kargo)'));
  assert.ok(jakarta1Kg.some((q) => q.courier === 'JNE Reguler'));
  assert.ok(jakarta1Kg.some((q) => q.courier === 'JNE YES'));
  assert.ok(jakarta1Kg.some((q) => q.courier === 'JNE Trucking (JTR)'));
  assert.ok(jakarta1Kg.some((q) => q.courier === 'SiCepat BEST'));
  assert.ok(jakarta1Kg.some((q) => q.courier === 'AnterAja Reguler'));
  assert.ok(jakarta1Kg.some((q) => q.courier === 'Pos Indonesia'));

  const jntReg10Kg = getShippingQuotes({
    destination: 'Jakarta Selatan',
    weightKg: 10,
  });
  const jntExpress = jntReg10Kg.find((q) => q.courier === 'J&T Express')!;
  const jntCargo = jntReg10Kg.find((q) => q.courier === 'J&T Cargo (Kargo)')!;
  const jneJtr = jntReg10Kg.find((q) => q.courier === 'JNE Trucking (JTR)')!;

  assert.equal(jntCargo.billableWeightKg, 10);
  assert.ok(
    jntCargo.cost < jntExpress.cost,
    'J&T Cargo should be much cheaper than J&T Express for 10kg shipments'
  );
  assert.ok(
    jneJtr.cost < jntExpress.cost,
    'JNE Trucking (JTR) should be cheaper than regular J&T Express for 10kg shipments'
  );

  // Promo discount percentage math
  assert.equal(calculateDiscountPercent(65000, 85000), 24);
  assert.equal(calculateDiscountPercent(50000, 50000), 0);
  assert.equal(calculateDiscountPercent(50000, undefined), 0);
});

test('searchShippingCities searches complete Indonesian Kota & Kabupaten directory and resolves accurate shipping zones', async () => {
  const {
    INDONESIAN_CITIES_AND_REGENCIES,
    searchShippingCities,
    resolveShippingZone,
    getShippingQuotes,
  } = await import('./commerce');

  assert.ok(
    INDONESIAN_CITIES_AND_REGENCIES.length >= 120,
    'Directory should cover at least 120 Indonesian cities and regencies'
  );

  const bandungMatches = searchShippingCities('Bandung');
  assert.ok(bandungMatches.some((c) => c.name === 'Kota Bandung'));
  assert.ok(bandungMatches.some((c) => c.name === 'Kabupaten Bandung'));

  const lumajangMatches = searchShippingCities('Lumajang');
  assert.equal(lumajangMatches[0]?.name, 'Kabupaten Lumajang');
  assert.equal(resolveShippingZone(lumajangMatches[0].label), 'jatim');

  const makassarQuotes = getShippingQuotes({
    destination: 'Kota Makassar, Sulawesi Selatan',
    weightKg: 1,
  });
  const sbyQuotes = getShippingQuotes({
    destination: 'Kota Surabaya, Jawa Timur',
    weightKg: 1,
  });
  const jntMakassar = makassarQuotes.find((q) => q.courier === 'J&T Express')!;
  const jntSby = sbyQuotes.find((q) => q.courier === 'J&T Express')!;
  assert.ok(
    jntMakassar.cost > jntSby.cost,
    'Makassar shipping rate must be higher than Surabaya from Pamekasan'
  );
});

test('catalog includes 3 Paket Mitra/Partai Jamu and 3 Paket Mitra/Partai Oleh-Oleh & Souvenir products filterable under Paket Mitra', () => {
  const wholesaleJamu = INITIAL_PRODUCTS.filter(
    (p) => p.category === 'Paket Mitra' && p.wholesaleGroup === 'jamu'
  );
  const wholesaleOlehOlehSouvenir = INITIAL_PRODUCTS.filter(
    (p) =>
      p.category === 'Paket Mitra' && p.wholesaleGroup === 'oleholeh-souvenir'
  );

  assert.equal(wholesaleJamu.length, 3);
  assert.equal(wholesaleOlehOlehSouvenir.length, 3);

  const filtered = filterAndSortProducts(INITIAL_PRODUCTS, {
    category: 'Paket Mitra',
    searchQuery: '',
    maxPrice: 3000000,
    sortBy: 'popular',
  });
  assert.equal(filtered.length, 6);
  for (const prod of filtered) {
    assert.ok(prod.originalPrice && prod.originalPrice > prod.price);
    assert.ok(prod.customImageUrl?.startsWith('/src/assets/images/'));
  }
});

test('getProductAffiliateConfig and calculateOrderAffiliateCommission respect per-product toggle and custom percentage', async () => {
  const { getProductAffiliateConfig, calculateOrderAffiliateCommission } =
    await import('./commerce');

  // Legacy product without explicit fields defaults to enabled + fallback rate
  assert.deepEqual(getProductAffiliateConfig({}, 10), {
    enabled: true,
    ratePercent: 10,
  });

  // Explicitly disabled product returns enabled: false & ratePercent: 0
  assert.deepEqual(
    getProductAffiliateConfig(
      { affiliateEnabled: false, affiliateCommissionRate: 20 },
      10
    ),
    { enabled: false, ratePercent: 0 }
  );

  // Enabled product with custom 15% rate
  assert.deepEqual(
    getProductAffiliateConfig(
      { affiliateEnabled: true, affiliateCommissionRate: 15 },
      10
    ),
    { enabled: true, ratePercent: 15 }
  );

  // Mixed cart: Product A (15%, ON, Rp 100.000 x 2 = Rp 200.000 -> Rp 30.000) + Product B (OFF -> Rp 0) + Product C (default 10%, Rp 50.000 x 1 -> Rp 5.000)
  const totalCommission = calculateOrderAffiliateCommission(
    [
      { productId: 'prod-a', unitPrice: 100000, quantity: 2 },
      { productId: 'prod-b', unitPrice: 80000, quantity: 1 },
      { productId: 'prod-c', unitPrice: 50000, quantity: 1 },
    ],
    [
      { id: 'prod-a', affiliateEnabled: true, affiliateCommissionRate: 15 },
      { id: 'prod-b', affiliateEnabled: false, affiliateCommissionRate: 20 },
      { id: 'prod-c' },
    ],
    10
  );
  assert.equal(totalCommission, 35000);
});

test('empty shipping destination safely returns default suggestions and positive courier quotes without throwing', async () => {
  const { searchShippingCities, getShippingQuotes, calculateShippingCost } =
    await import('./commerce');

  const suggestions = searchShippingCities('', 15);
  assert.ok(suggestions.length > 0);

  const quotes = getShippingQuotes({ destination: '', weightKg: 1 });
  assert.ok(quotes.length >= 6);
  assert.ok(quotes.every((q) => Number.isFinite(q.cost) && q.cost > 0));

  const cost = calculateShippingCost('J&T Express', '', 1);
  assert.ok(Number.isFinite(cost) && cost > 0);
});

test('every product in INITIAL_PRODUCTS has 55-86 unique organic reviews and thousands of high ratings', async () => {
  const { INITIAL_PRODUCTS } = await import('../data/seedData');

  assert.ok(INITIAL_PRODUCTS.length >= 22);
  for (const product of INITIAL_PRODUCTS) {
    assert.ok(
      product.reviews.length >= 55 && product.reviews.length <= 86,
      `${product.id} expected 55-86 reviews, got ${product.reviews.length}`
    );
    assert.ok(
      product.reviewCount >= 1000,
      `${product.id} expected thousands of ratings (>= 1000), got ${product.reviewCount}`
    );
    assert.ok(
      product.rating >= 4.9,
      `${product.id} expected rating >= 4.9, got ${product.rating}`
    );
    const uniqueComments = new Set(
      product.reviews.map((r) => r.comment.trim())
    );
    assert.equal(
      uniqueComments.size,
      product.reviews.length,
      `${product.id} has duplicate review comments`
    );
  }
});


