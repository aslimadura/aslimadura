import type {
  AffiliateCommissionRecord,
  AffiliateProfile,
  BenefitCategory,
  CartItem,
  Coupon,
  CourierService,
  Order,
  OrderItem,
  Product,
  ShippingQuote,
  VesselFormStyle,
} from '../types';

export const SHIPPING_ORIGIN =
  'Kecamatan Pamekasan, Kabupaten Pamekasan, Jawa Timur, 69315';

export const ADMIN_WHATSAPP_NUMBER = '6281939293357';
export const ADMIN_WHATSAPP_DISPLAY = '081939293357';

/**
 * Normalizes any Indonesian phone number (e.g. "081939293357", "+62 819-3929-3357")
 * into clean WhatsApp E.164 digits ("6281939293357") for wa.me links.
 */
export function normalizeWhatsAppNumber(raw?: string): string {
  const digits = (raw || '').replace(/\D/g, '');
  if (!digits) return ADMIN_WHATSAPP_NUMBER;
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('8')) {
    return `62${digits}`;
  }
  return digits;
}

export function buildAdminWhatsAppUrl(
  rawPhone: string | undefined,
  message: string
): string {
  const phone = normalizeWhatsAppNumber(rawPhone);
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const SHIPPING_DESTINATIONS: {
  label: string;
  city: string;
  region: string;
}[] = [
  { label: 'Pamekasan / Madura', city: 'Pamekasan, Madura', region: 'Pulau Madura' },
  { label: 'Bangkalan / Sampang / Sumenep', city: 'Sumenep, Madura', region: 'Pulau Madura' },
  { label: 'Surabaya / Sidoarjo / Gresik', city: 'Surabaya, Jawa Timur', region: 'Jawa Timur' },
  { label: 'Malang / Kediri / Jember', city: 'Malang, Jawa Timur', region: 'Jawa Timur' },
  { label: 'Semarang / Yogyakarta / Solo', city: 'Yogyakarta, DIY', region: 'Jawa Tengah & DIY' },
  { label: 'Jakarta / Bodetabek', city: 'Jakarta Selatan, DKI Jakarta', region: 'Jabodetabek' },
  { label: 'Bandung / Jawa Barat', city: 'Bandung, Jawa Barat', region: 'Jawa Barat' },
  { label: 'Denpasar / Bali / Lombok', city: 'Denpasar, Bali', region: 'Bali & NTB' },
  { label: 'Medan / Palembang / Sumatera', city: 'Medan, Sumatera Utara', region: 'Sumatera' },
  { label: 'Balikpapan / Banjarmasin / Kalimantan', city: 'Balikpapan, Kalimantan Timur', region: 'Kalimantan' },
  { label: 'Makassar / Manado / Sulawesi', city: 'Makassar, Sulawesi Selatan', region: 'Sulawesi' },
  { label: 'Jayapura / Ambon / Papua & Maluku', city: 'Jayapura, Papua', region: 'Papua & Maluku' },
];

export type ShippingZoneId =
  | 'madura'
  | 'jatim'
  | 'jateng_diy'
  | 'jabar_jabodetabek'
  | 'bali_ntb'
  | 'sumatera'
  | 'kalimantan'
  | 'sulawesi'
  | 'papua_maluku';

export interface ShippingCityOption {
  id: string;
  name: string;
  province: string;
  label: string;
  zone: ShippingZoneId;
  postalHint?: string;
}

const RAW_INDONESIAN_CITIES: [string, string, ShippingZoneId, string?][] = [
  // Pulau Madura (Asal Pamekasan 69315)
  ['Kabupaten Pamekasan', 'Jawa Timur (Madura)', 'madura', '69315'],
  ['Kabupaten Sumenep', 'Jawa Timur (Madura)', 'madura', '69411'],
  ['Kabupaten Sampang', 'Jawa Timur (Madura)', 'madura', '69211'],
  ['Kabupaten Bangkalan', 'Jawa Timur (Madura)', 'madura', '69111'],

  // Jawa Timur
  ['Kota Surabaya', 'Jawa Timur', 'jatim', '60111'],
  ['Kabupaten Sidoarjo', 'Jawa Timur', 'jatim', '61211'],
  ['Kabupaten Gresik', 'Jawa Timur', 'jatim', '61111'],
  ['Kota Malang', 'Jawa Timur', 'jatim', '65111'],
  ['Kabupaten Malang', 'Jawa Timur', 'jatim', '65163'],
  ['Kota Batu', 'Jawa Timur', 'jatim', '65311'],
  ['Kota Kediri', 'Jawa Timur', 'jatim', '64111'],
  ['Kabupaten Kediri', 'Jawa Timur', 'jatim', '64182'],
  ['Kabupaten Jember', 'Jawa Timur', 'jatim', '68111'],
  ['Kabupaten Banyuwangi', 'Jawa Timur', 'jatim', '68411'],
  ['Kota Mojokerto', 'Jawa Timur', 'jatim', '61311'],
  ['Kabupaten Mojokerto', 'Jawa Timur', 'jatim', '61382'],
  ['Kota Pasuruan', 'Jawa Timur', 'jatim', '67111'],
  ['Kabupaten Pasuruan', 'Jawa Timur', 'jatim', '67153'],
  ['Kota Probolinggo', 'Jawa Timur', 'jatim', '67211'],
  ['Kabupaten Probolinggo', 'Jawa Timur', 'jatim', '67282'],
  ['Kota Blitar', 'Jawa Timur', 'jatim', '66111'],
  ['Kabupaten Blitar', 'Jawa Timur', 'jatim', '66171'],
  ['Kota Madiun', 'Jawa Timur', 'jatim', '63111'],
  ['Kabupaten Madiun', 'Jawa Timur', 'jatim', '63153'],
  ['Kabupaten Lumajang', 'Jawa Timur', 'jatim', '67311'],
  ['Kabupaten Tulungagung', 'Jawa Timur', 'jatim', '66211'],
  ['Kabupaten Jombang', 'Jawa Timur', 'jatim', '61411'],
  ['Kabupaten Nganjuk', 'Jawa Timur', 'jatim', '64411'],
  ['Kabupaten Lamongan', 'Jawa Timur', 'jatim', '62211'],
  ['Kabupaten Tuban', 'Jawa Timur', 'jatim', '62311'],
  ['Kabupaten Bojonegoro', 'Jawa Timur', 'jatim', '62111'],
  ['Kabupaten Ponorogo', 'Jawa Timur', 'jatim', '63411'],
  ['Kabupaten Pacitan', 'Jawa Timur', 'jatim', '63511'],
  ['Kabupaten Trenggalek', 'Jawa Timur', 'jatim', '66311'],
  ['Kabupaten Ngawi', 'Jawa Timur', 'jatim', '63211'],
  ['Kabupaten Magetan', 'Jawa Timur', 'jatim', '63311'],
  ['Kabupaten Bondowoso', 'Jawa Timur', 'jatim', '68211'],
  ['Kabupaten Situbondo', 'Jawa Timur', 'jatim', '68311'],

  // Jawa Tengah & DI Yogyakarta
  ['Kota Semarang', 'Jawa Tengah', 'jateng_diy', '50111'],
  ['Kabupaten Semarang', 'Jawa Tengah', 'jateng_diy', '50511'],
  ['Kota Yogyakarta', 'DI Yogyakarta', 'jateng_diy', '55111'],
  ['Kabupaten Sleman', 'DI Yogyakarta', 'jateng_diy', '55511'],
  ['Kabupaten Bantul', 'DI Yogyakarta', 'jateng_diy', '55711'],
  ['Kabupaten Kulon Progo', 'DI Yogyakarta', 'jateng_diy', '55611'],
  ['Kabupaten Gunungkidul', 'DI Yogyakarta', 'jateng_diy', '55811'],
  ['Kota Surakarta (Solo)', 'Jawa Tengah', 'jateng_diy', '57111'],
  ['Kabupaten Sukoharjo', 'Jawa Tengah', 'jateng_diy', '57511'],
  ['Kabupaten Klaten', 'Jawa Tengah', 'jateng_diy', '57411'],
  ['Kabupaten Boyolali', 'Jawa Tengah', 'jateng_diy', '57311'],
  ['Kabupaten Karanganyar', 'Jawa Tengah', 'jateng_diy', '57711'],
  ['Kabupaten Sragen', 'Jawa Tengah', 'jateng_diy', '57211'],
  ['Kota Magelang', 'Jawa Tengah', 'jateng_diy', '56111'],
  ['Kabupaten Magelang', 'Jawa Tengah', 'jateng_diy', '56511'],
  ['Kota Salatiga', 'Jawa Tengah', 'jateng_diy', '50711'],
  ['Kabupaten Kudus', 'Jawa Tengah', 'jateng_diy', '59311'],
  ['Kabupaten Jepara', 'Jawa Tengah', 'jateng_diy', '59411'],
  ['Kabupaten Pati', 'Jawa Tengah', 'jateng_diy', '59111'],
  ['Kabupaten Demak', 'Jawa Tengah', 'jateng_diy', '59511'],
  ['Kabupaten Kendal', 'Jawa Tengah', 'jateng_diy', '51311'],
  ['Kota Pekalongan', 'Jawa Tengah', 'jateng_diy', '51111'],
  ['Kota Tegal', 'Jawa Tengah', 'jateng_diy', '52111'],
  ['Kabupaten Brebes', 'Jawa Tengah', 'jateng_diy', '52211'],
  ['Kabupaten Banyumas (Purwokerto)', 'Jawa Tengah', 'jateng_diy', '53111'],
  ['Kabupaten Cilacap', 'Jawa Tengah', 'jateng_diy', '53211'],
  ['Kabupaten Kebumen', 'Jawa Tengah', 'jateng_diy', '54311'],
  ['Kabupaten Purworejo', 'Jawa Tengah', 'jateng_diy', '54111'],
  ['Kabupaten Wonosobo', 'Jawa Tengah', 'jateng_diy', '56311'],

  // DKI Jakarta, Banten & Jawa Barat
  ['Kota Jakarta Pusat', 'DKI Jakarta', 'jabar_jabodetabek', '10110'],
  ['Kota Jakarta Selatan', 'DKI Jakarta', 'jabar_jabodetabek', '12110'],
  ['Kota Jakarta Barat', 'DKI Jakarta', 'jabar_jabodetabek', '11110'],
  ['Kota Jakarta Timur', 'DKI Jakarta', 'jabar_jabodetabek', '13110'],
  ['Kota Jakarta Utara', 'DKI Jakarta', 'jabar_jabodetabek', '14110'],
  ['Kota Bogor', 'Jawa Barat', 'jabar_jabodetabek', '16111'],
  ['Kabupaten Bogor', 'Jawa Barat', 'jabar_jabodetabek', '16911'],
  ['Kota Depok', 'Jawa Barat', 'jabar_jabodetabek', '16411'],
  ['Kota Tangerang', 'Banten', 'jabar_jabodetabek', '15111'],
  ['Kota Tangerang Selatan', 'Banten', 'jabar_jabodetabek', '15311'],
  ['Kabupaten Tangerang', 'Banten', 'jabar_jabodetabek', '15720'],
  ['Kota Serang', 'Banten', 'jabar_jabodetabek', '42111'],
  ['Kota Cilegon', 'Banten', 'jabar_jabodetabek', '42411'],
  ['Kota Bekasi', 'Jawa Barat', 'jabar_jabodetabek', '17111'],
  ['Kabupaten Bekasi', 'Jawa Barat', 'jabar_jabodetabek', '17530'],
  ['Kota Bandung', 'Jawa Barat', 'jabar_jabodetabek', '40111'],
  ['Kabupaten Bandung', 'Jawa Barat', 'jabar_jabodetabek', '40911'],
  ['Kabupaten Bandung Barat', 'Jawa Barat', 'jabar_jabodetabek', '40552'],
  ['Kota Cimahi', 'Jawa Barat', 'jabar_jabodetabek', '40511'],
  ['Kota Cirebon', 'Jawa Barat', 'jabar_jabodetabek', '45111'],
  ['Kabupaten Cirebon', 'Jawa Barat', 'jabar_jabodetabek', '45611'],
  ['Kota Tasikmalaya', 'Jawa Barat', 'jabar_jabodetabek', '46111'],
  ['Kabupaten Garut', 'Jawa Barat', 'jabar_jabodetabek', '44111'],
  ['Kota Sukabumi', 'Jawa Barat', 'jabar_jabodetabek', '43111'],
  ['Kabupaten Karawang', 'Jawa Barat', 'jabar_jabodetabek', '41311'],
  ['Kabupaten Purwakarta', 'Jawa Barat', 'jabar_jabodetabek', '41111'],
  ['Kabupaten Subang', 'Jawa Barat', 'jabar_jabodetabek', '41211'],
  ['Kabupaten Indramayu', 'Jawa Barat', 'jabar_jabodetabek', '45211'],
  ['Kabupaten Sumedang', 'Jawa Barat', 'jabar_jabodetabek', '45311'],
  ['Kabupaten Cianjur', 'Jawa Barat', 'jabar_jabodetabek', '43211'],

  // Bali, NTB & NTT
  ['Kota Denpasar', 'Bali', 'bali_ntb', '80111'],
  ['Kabupaten Badung', 'Bali', 'bali_ntb', '80351'],
  ['Kabupaten Gianyar', 'Bali', 'bali_ntb', '80511'],
  ['Kabupaten Tabanan', 'Bali', 'bali_ntb', '82111'],
  ['Kabupaten Buleleng (Singaraja)', 'Bali', 'bali_ntb', '81111'],
  ['Kota Mataram', 'Nusa Tenggara Barat', 'bali_ntb', '83111'],
  ['Kabupaten Lombok Barat', 'Nusa Tenggara Barat', 'bali_ntb', '83311'],
  ['Kabupaten Lombok Timur', 'Nusa Tenggara Barat', 'bali_ntb', '83611'],
  ['Kabupaten Sumbawa', 'Nusa Tenggara Barat', 'bali_ntb', '84311'],
  ['Kota Bima', 'Nusa Tenggara Barat', 'bali_ntb', '84111'],
  ['Kota Kupang', 'Nusa Tenggara Timur', 'bali_ntb', '85111'],
  ['Kabupaten Manggarai Barat (Labuan Bajo)', 'Nusa Tenggara Timur', 'bali_ntb', '86754'],

  // Sumatera
  ['Kota Banda Aceh', 'Aceh', 'sumatera', '23111'],
  ['Kota Medan', 'Sumatera Utara', 'sumatera', '20111'],
  ['Kabupaten Deli Serdang', 'Sumatera Utara', 'sumatera', '20511'],
  ['Kota Binjai', 'Sumatera Utara', 'sumatera', '20711'],
  ['Kota Pematangsiantar', 'Sumatera Utara', 'sumatera', '21111'],
  ['Kota Padang', 'Sumatera Barat', 'sumatera', '25111'],
  ['Kota Bukittinggi', 'Sumatera Barat', 'sumatera', '26111'],
  ['Kota Pekanbaru', 'Riau', 'sumatera', '28111'],
  ['Kota Dumai', 'Riau', 'sumatera', '28811'],
  ['Kota Batam', 'Kepulauan Riau', 'sumatera', '29411'],
  ['Kota Tanjungpinang', 'Kepulauan Riau', 'sumatera', '29111'],
  ['Kota Jambi', 'Jambi', 'sumatera', '36111'],
  ['Kota Palembang', 'Sumatera Selatan', 'sumatera', '30111'],
  ['Kota Lubuklinggau', 'Sumatera Selatan', 'sumatera', '31611'],
  ['Kota Bengkulu', 'Bengkulu', 'sumatera', '38111'],
  ['Kota Bandar Lampung', 'Lampung', 'sumatera', '35111'],
  ['Kota Metro', 'Lampung', 'sumatera', '34111'],
  ['Kota Pangkalpinang', 'Kepulauan Bangka Belitung', 'sumatera', '33111'],

  // Kalimantan
  ['Kota Pontianak', 'Kalimantan Barat', 'kalimantan', '78111'],
  ['Kota Singkawang', 'Kalimantan Barat', 'kalimantan', '79111'],
  ['Kota Palangkaraya', 'Kalimantan Tengah', 'kalimantan', '73111'],
  ['Kota Banjarmasin', 'Kalimantan Selatan', 'kalimantan', '70111'],
  ['Kota Banjarbaru', 'Kalimantan Selatan', 'kalimantan', '70711'],
  ['Kota Balikpapan', 'Kalimantan Timur', 'kalimantan', '76111'],
  ['Kota Samarinda', 'Kalimantan Timur', 'kalimantan', '75111'],
  ['Kota Bontang', 'Kalimantan Timur', 'kalimantan', '75311'],
  ['Kota Tarakan', 'Kalimantan Utara', 'kalimantan', '77111'],

  // Sulawesi
  ['Kota Makassar', 'Sulawesi Selatan', 'sulawesi', '90111'],
  ['Kabupaten Gowa', 'Sulawesi Selatan', 'sulawesi', '92111'],
  ['Kota Parepare', 'Sulawesi Selatan', 'sulawesi', '91111'],
  ['Kota Palopo', 'Sulawesi Selatan', 'sulawesi', '91911'],
  ['Kota Kendari', 'Sulawesi Tenggara', 'sulawesi', '93111'],
  ['Kota Baubau', 'Sulawesi Tenggara', 'sulawesi', '93711'],
  ['Kota Palu', 'Sulawesi Tengah', 'sulawesi', '94111'],
  ['Kabupaten Mamuju', 'Sulawesi Barat', 'sulawesi', '91511'],
  ['Kota Gorontalo', 'Gorontalo', 'sulawesi', '96111'],
  ['Kota Manado', 'Sulawesi Utara', 'sulawesi', '95111'],
  ['Kota Bitung', 'Sulawesi Utara', 'sulawesi', '95511'],
  ['Kota Tomohon', 'Sulawesi Utara', 'sulawesi', '95411'],

  // Maluku & Papua
  ['Kota Ambon', 'Maluku', 'papua_maluku', '97111'],
  ['Kota Ternate', 'Maluku Utara', 'papua_maluku', '97711'],
  ['Kota Sorong', 'Papua Barat Daya', 'papua_maluku', '98411'],
  ['Kabupaten Manokwari', 'Papua Barat', 'papua_maluku', '98311'],
  ['Kota Jayapura', 'Papua', 'papua_maluku', '99111'],
  ['Kabupaten Mimika (Timika)', 'Papua Tengah', 'papua_maluku', '99910'],
  ['Kabupaten Merauke', 'Papua Selatan', 'papua_maluku', '99611'],
];

export const INDONESIAN_CITIES_AND_REGENCIES: ShippingCityOption[] =
  RAW_INDONESIAN_CITIES.map(([name, province, zone, postalHint]) => ({
    id: `${name}-${province}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, ''),
    name,
    province,
    label: `${name}, ${province}`,
    zone,
    postalHint,
  }));

/**
 * Searches the full Indonesian Kota & Kabupaten directory by city name, regency, province, or postal code.
 */
export function searchShippingCities(
  query: string,
  limit = 16
): ShippingCityOption[] {
  const clean = (query || '').trim().toLowerCase();
  if (!clean) {
    return INDONESIAN_CITIES_AND_REGENCIES.slice(0, limit);
  }
  const tokens = clean.split(/\s+/).filter(Boolean);

  const scored = INDONESIAN_CITIES_AND_REGENCIES.map((item) => {
    const haystack =
      `${item.name} ${item.province} ${item.postalHint ?? ''}`.toLowerCase();
    const matchesAll = tokens.every((tok) => haystack.includes(tok));
    if (!matchesAll) return null;

    let score = 10;
    const lowerName = item.name.toLowerCase();
    if (lowerName === clean || item.label.toLowerCase() === clean) {
      score = 100;
    } else if (
      lowerName.startsWith(clean) ||
      lowerName.replace(/^(kota|kabupaten)\s+/, '').startsWith(clean)
    ) {
      score = 80;
    } else if (lowerName.includes(clean)) {
      score = 50;
    }
    return { item, score };
  })
    .filter((entry): entry is { item: ShippingCityOption; score: number } =>
      Boolean(entry)
    )
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.item);
}

/**
 * Formats integer numbers into standard Indonesian Rupiah string: "Rp 45.000"
 */
export function formatRupiah(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  const formatted = safeAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${formatted}`;
}

/**
 * Calculates promo discount percentage from active selling price and original strikethrough price.
 * Returns 0 when no valid promo discount applies.
 */
export function calculateDiscountPercent(
  price: number,
  originalPrice?: number
): number {
  if (!originalPrice || originalPrice <= price || originalPrice <= 0) {
    return 0;
  }
  return Math.min(
    99,
    Math.max(1, Math.round(((originalPrice - price) / originalPrice) * 100))
  );
}

/**
 * Computes unit price from base product price, variant price delta, and size multiplier,
 * rounded to the nearest Rp 500 for clean traditional retail pricing.
 */
export function calculateUnitPrice(
  basePrice: number,
  variantDelta: number,
  sizeMultiplier: number
): number {
  const raw = (basePrice + variantDelta) * sizeMultiplier;
  return Math.round(raw / 500) * 500;
}

/**
 * Resolves destination string into a shipping tariff zone relative to
 * origin: Kecamatan Pamekasan, Kabupaten Pamekasan, Jawa Timur, 69315.
 */
export function resolveShippingZone(destination: string): ShippingZoneId {
  const q = (destination || '').trim().toLowerCase();
  if (!q) return 'madura';

  // Exact or close match from the full Indonesian city/regency directory first
  const directoryMatch = INDONESIAN_CITIES_AND_REGENCIES.find((c) => {
    const bareName = c.name.toLowerCase().replace(/^(kota|kabupaten)\s+/, '');
    return (
      q === c.label.toLowerCase() ||
      q === c.name.toLowerCase() ||
      q.includes(c.name.toLowerCase()) ||
      (bareName.length >= 4 && q.includes(bareName))
    );
  });
  if (directoryMatch) {
    return directoryMatch.zone;
  }

  if (
    q.includes('pamekasan') ||
    q.includes('madura') ||
    q.includes('bangkalan') ||
    q.includes('sampang') ||
    q.includes('sumenep')
  ) {
    return 'madura';
  }
  if (
    q.includes('surabaya') ||
    q.includes('sidoarjo') ||
    q.includes('gresik') ||
    q.includes('malang') ||
    q.includes('kediri') ||
    q.includes('jember') ||
    q.includes('banyuwangi') ||
    q.includes('madiun') ||
    q.includes('mojokerto') ||
    q.includes('pasuruan') ||
    q.includes('probolinggo') ||
    q.includes('lumajang') ||
    q.includes('tulungagung') ||
    q.includes('blitar') ||
    q.includes('jombang') ||
    q.includes('nganjuk') ||
    q.includes('lamongan') ||
    q.includes('tuban') ||
    q.includes('bojonegoro') ||
    q.includes('ponorogo') ||
    q.includes('pacitan') ||
    q.includes('trenggalek') ||
    q.includes('ngawi') ||
    q.includes('magetan') ||
    q.includes('bondowoso') ||
    q.includes('situbondo') ||
    q.includes('jatim') ||
    q.includes('jawa timur')
  ) {
    return 'jatim';
  }
  if (
    q.includes('semarang') ||
    q.includes('jogja') ||
    q.includes('yogya') ||
    q.includes('solo') ||
    q.includes('surakarta') ||
    q.includes('magelang') ||
    q.includes('purwokerto') ||
    q.includes('tegal') ||
    q.includes('kudus') ||
    q.includes('jepara') ||
    q.includes('pati') ||
    q.includes('cilacap') ||
    q.includes('pekalongan') ||
    q.includes('klaten') ||
    q.includes('sleman') ||
    q.includes('bantul') ||
    q.includes('jateng') ||
    q.includes('jawa tengah') ||
    q.includes('diy')
  ) {
    return 'jateng_diy';
  }
  if (
    q.includes('bali') ||
    q.includes('denpasar') ||
    q.includes('badung') ||
    q.includes('gianyar') ||
    q.includes('lombok') ||
    q.includes('mataram') ||
    q.includes('sumbawa') ||
    q.includes('bima') ||
    q.includes('ntb') ||
    q.includes('ntt') ||
    q.includes('kupang') ||
    q.includes('labuan bajo')
  ) {
    return 'bali_ntb';
  }
  if (
    q.includes('medan') ||
    q.includes('palembang') ||
    q.includes('lampung') ||
    q.includes('padang') ||
    q.includes('pekanbaru') ||
    q.includes('batam') ||
    q.includes('aceh') ||
    q.includes('jambi') ||
    q.includes('bengkulu') ||
    q.includes('riau') ||
    q.includes('bangka') ||
    q.includes('sumatera') ||
    q.includes('sumatra')
  ) {
    return 'sumatera';
  }
  if (
    q.includes('balikpapan') ||
    q.includes('samarinda') ||
    q.includes('banjarmasin') ||
    q.includes('banjarbaru') ||
    q.includes('pontianak') ||
    q.includes('palangkaraya') ||
    q.includes('tarakan') ||
    q.includes('bontang') ||
    q.includes('kalimantan')
  ) {
    return 'kalimantan';
  }
  if (
    q.includes('makassar') ||
    q.includes('manado') ||
    q.includes('palu') ||
    q.includes('kendari') ||
    q.includes('gorontalo') ||
    q.includes('mamuju') ||
    q.includes('parepare') ||
    q.includes('sulawesi')
  ) {
    return 'sulawesi';
  }
  if (
    q.includes('papua') ||
    q.includes('jayapura') ||
    q.includes('sorong') ||
    q.includes('manokwari') ||
    q.includes('timika') ||
    q.includes('merauke') ||
    q.includes('ambon') ||
    q.includes('ternate') ||
    q.includes('maluku')
  ) {
    return 'papua_maluku';
  }
  return 'jabar_jabodetabek';
}

interface ZoneRateTable {
  lokalPerKg: number;
  lokalEtd: string;
  jntRegPerKg: number;
  jntRegEtd: string;
  jntCargoBase10Kg: number;
  jntCargoExtraPerKg: number;
  jntCargoEtd: string;
  jneRegPerKg: number;
  jneRegEtd: string;
  jneYesPerKg: number;
  jneYesEtd: string;
  jneJtrBase10Kg: number;
  jneJtrExtraPerKg: number;
  jneJtrEtd: string;
  sicepatPerKg: number;
  sicepatEtd: string;
  anterajaPerKg: number;
  anterajaEtd: string;
  posPerKg: number;
  posEtd: string;
}

const PAMEKASAN_69315_RATES: Record<ShippingZoneId, ZoneRateTable> = {
  madura: {
    lokalPerKg: 8000,
    lokalEtd: 'Hari Ini - 1 Hari',
    jntRegPerKg: 11000,
    jntRegEtd: '1-2 Hari',
    jntCargoBase10Kg: 28000,
    jntCargoExtraPerKg: 2500,
    jntCargoEtd: '1-2 Hari',
    jneRegPerKg: 10000,
    jneRegEtd: '1-2 Hari',
    jneYesPerKg: 18000,
    jneYesEtd: '1 Hari (Besok Sampai)',
    jneJtrBase10Kg: 30000,
    jneJtrExtraPerKg: 2500,
    jneJtrEtd: '1-2 Hari',
    sicepatPerKg: 12000,
    sicepatEtd: '1-2 Hari',
    anterajaPerKg: 11000,
    anterajaEtd: '1-2 Hari',
    posPerKg: 9500,
    posEtd: '2-3 Hari',
  },
  jatim: {
    lokalPerKg: 8000,
    lokalEtd: '1-2 Hari',
    jntRegPerKg: 13000,
    jntRegEtd: '1-2 Hari',
    jntCargoBase10Kg: 35000,
    jntCargoExtraPerKg: 3000,
    jntCargoEtd: '2-3 Hari',
    jneRegPerKg: 12000,
    jneRegEtd: '1-2 Hari',
    jneYesPerKg: 22000,
    jneYesEtd: '1 Hari (Besok Sampai)',
    jneJtrBase10Kg: 35000,
    jneJtrExtraPerKg: 3000,
    jneJtrEtd: '2-3 Hari',
    sicepatPerKg: 14000,
    sicepatEtd: '1-2 Hari',
    anterajaPerKg: 12500,
    anterajaEtd: '2-3 Hari',
    posPerKg: 11500,
    posEtd: '2-4 Hari',
  },
  jateng_diy: {
    lokalPerKg: 16000,
    lokalEtd: '2-3 Hari',
    jntRegPerKg: 20000,
    jntRegEtd: '2-3 Hari',
    jntCargoBase10Kg: 48000,
    jntCargoExtraPerKg: 4000,
    jntCargoEtd: '3-4 Hari',
    jneRegPerKg: 19000,
    jneRegEtd: '2-3 Hari',
    jneYesPerKg: 34000,
    jneYesEtd: '1-2 Hari',
    jneJtrBase10Kg: 50000,
    jneJtrExtraPerKg: 4000,
    jneJtrEtd: '3-5 Hari',
    sicepatPerKg: 22000,
    sicepatEtd: '1-2 Hari',
    anterajaPerKg: 19500,
    anterajaEtd: '2-4 Hari',
    posPerKg: 18000,
    posEtd: '3-5 Hari',
  },
  jabar_jabodetabek: {
    lokalPerKg: 16000,
    lokalEtd: '2-4 Hari',
    jntRegPerKg: 24000,
    jntRegEtd: '2-3 Hari',
    jntCargoBase10Kg: 55000,
    jntCargoExtraPerKg: 4500,
    jntCargoEtd: '3-5 Hari',
    jneRegPerKg: 22000,
    jneRegEtd: '2-3 Hari',
    jneYesPerKg: 38000,
    jneYesEtd: '1-2 Hari',
    jneJtrBase10Kg: 60000,
    jneJtrExtraPerKg: 4500,
    jneJtrEtd: '3-5 Hari',
    sicepatPerKg: 25000,
    sicepatEtd: '1-2 Hari',
    anterajaPerKg: 21500,
    anterajaEtd: '2-4 Hari',
    posPerKg: 20500,
    posEtd: '3-5 Hari',
  },
  bali_ntb: {
    lokalPerKg: 18000,
    lokalEtd: '2-4 Hari',
    jntRegPerKg: 23000,
    jntRegEtd: '2-4 Hari',
    jntCargoBase10Kg: 60000,
    jntCargoExtraPerKg: 5000,
    jntCargoEtd: '3-5 Hari',
    jneRegPerKg: 22000,
    jneRegEtd: '2-4 Hari',
    jneYesPerKg: 40000,
    jneYesEtd: '1-2 Hari',
    jneJtrBase10Kg: 65000,
    jneJtrExtraPerKg: 5000,
    jneJtrEtd: '3-6 Hari',
    sicepatPerKg: 26000,
    sicepatEtd: '2-3 Hari',
    anterajaPerKg: 23000,
    anterajaEtd: '3-4 Hari',
    posPerKg: 21000,
    posEtd: '3-6 Hari',
  },
  sumatera: {
    lokalPerKg: 28000,
    lokalEtd: '4-6 Hari',
    jntRegPerKg: 36000,
    jntRegEtd: '3-5 Hari',
    jntCargoBase10Kg: 95000,
    jntCargoExtraPerKg: 8000,
    jntCargoEtd: '5-7 Hari',
    jneRegPerKg: 34000,
    jneRegEtd: '3-5 Hari',
    jneYesPerKg: 58000,
    jneYesEtd: '2 Hari',
    jneJtrBase10Kg: 100000,
    jneJtrExtraPerKg: 8500,
    jneJtrEtd: '5-8 Hari',
    sicepatPerKg: 38000,
    sicepatEtd: '2-4 Hari',
    anterajaPerKg: 35000,
    anterajaEtd: '3-5 Hari',
    posPerKg: 32000,
    posEtd: '4-7 Hari',
  },
  kalimantan: {
    lokalPerKg: 30000,
    lokalEtd: '4-6 Hari',
    jntRegPerKg: 39000,
    jntRegEtd: '3-5 Hari',
    jntCargoBase10Kg: 105000,
    jntCargoExtraPerKg: 9000,
    jntCargoEtd: '5-8 Hari',
    jneRegPerKg: 37000,
    jneRegEtd: '3-5 Hari',
    jneYesPerKg: 62000,
    jneYesEtd: '2 Hari',
    jneJtrBase10Kg: 110000,
    jneJtrExtraPerKg: 9500,
    jneJtrEtd: '5-8 Hari',
    sicepatPerKg: 41000,
    sicepatEtd: '2-4 Hari',
    anterajaPerKg: 38000,
    anterajaEtd: '4-6 Hari',
    posPerKg: 35000,
    posEtd: '4-7 Hari',
  },
  sulawesi: {
    lokalPerKg: 32000,
    lokalEtd: '4-7 Hari',
    jntRegPerKg: 42000,
    jntRegEtd: '3-6 Hari',
    jntCargoBase10Kg: 115000,
    jntCargoExtraPerKg: 9500,
    jntCargoEtd: '6-9 Hari',
    jneRegPerKg: 40000,
    jneRegEtd: '3-6 Hari',
    jneYesPerKg: 66000,
    jneYesEtd: '2-3 Hari',
    jneJtrBase10Kg: 120000,
    jneJtrExtraPerKg: 10000,
    jneJtrEtd: '6-9 Hari',
    sicepatPerKg: 44000,
    sicepatEtd: '2-4 Hari',
    anterajaPerKg: 41000,
    anterajaEtd: '4-6 Hari',
    posPerKg: 38000,
    posEtd: '5-8 Hari',
  },
  papua_maluku: {
    lokalPerKg: 48000,
    lokalEtd: '6-9 Hari',
    jntRegPerKg: 64000,
    jntRegEtd: '5-8 Hari',
    jntCargoBase10Kg: 165000,
    jntCargoExtraPerKg: 14500,
    jntCargoEtd: '8-12 Hari',
    jneRegPerKg: 62000,
    jneRegEtd: '5-8 Hari',
    jneYesPerKg: 98000,
    jneYesEtd: '3-4 Hari',
    jneJtrBase10Kg: 175000,
    jneJtrExtraPerKg: 15000,
    jneJtrEtd: '8-12 Hari',
    sicepatPerKg: 66000,
    sicepatEtd: '4-6 Hari',
    anterajaPerKg: 63000,
    anterajaEtd: '5-8 Hari',
    posPerKg: 58000,
    posEtd: '6-10 Hari',
  },
};

/**
 * Generates selectable shipping quotes from Kecamatan Pamekasan, Kabupaten Pamekasan,
 * Jawa Timur, 69315 for J&T Express, J&T Cargo, JNE Reguler, JNE YES, JNE Trucking (JTR),
 * SiCepat BEST, AnterAja Reguler, Pos Indonesia, and Lokal Madura/Jatim.
 */
export function getShippingQuotes(options: {
  destination: string;
  weightKg: number;
}): ShippingQuote[] {
  const safeWeight = Math.max(1, Math.ceil(options.weightKg || 1));
  const zone = resolveShippingZone(options.destination);
  const rates = PAMEKASAN_69315_RATES[zone];

  const cargoBillableKg = Math.max(10, safeWeight);
  const cargoExtraKg = Math.max(0, safeWeight - 10);

  const jntCargoCost =
    rates.jntCargoBase10Kg + cargoExtraKg * rates.jntCargoExtraPerKg;
  const jneJtrCost =
    rates.jneJtrBase10Kg + cargoExtraKg * rates.jneJtrExtraPerKg;

  const isLocalZone = zone === 'madura' || zone === 'jatim';
  const isHeavyParcel = safeWeight >= 5;

  const quotes: ShippingQuote[] = [
    {
      courier: 'J&T Express',
      provider: 'J&T',
      serviceName: 'EZ Reguler',
      category: 'Reguler',
      cost: rates.jntRegPerKg * safeWeight,
      etd: rates.jntRegEtd,
      billableWeightKg: safeWeight,
      minWeightKg: 1,
      note: 'Pickup harian dari Kec. Pamekasan (69315), bisa COD',
      recommended: !isLocalZone && !isHeavyParcel,
    },
    {
      courier: 'J&T Cargo (Kargo)',
      provider: 'J&T Kargo',
      serviceName: 'Kargo Hemat >=10 kg',
      category: 'Kargo',
      cost: jntCargoCost,
      etd: rates.jntCargoEtd,
      billableWeightKg: cargoBillableKg,
      minWeightKg: 10,
      note: 'Paling hemat untuk Paket Mitra, Distributor & Hampers berat',
      recommended: isHeavyParcel,
    },
    {
      courier: 'JNE Reguler',
      provider: 'JNE',
      serviceName: 'REG Nasional',
      category: 'Reguler',
      cost: rates.jneRegPerKg * safeWeight,
      etd: rates.jneRegEtd,
      billableWeightKg: safeWeight,
      minWeightKg: 1,
      note: 'Jaringan luas ke seluruh kecamatan Indonesia',
    },
    {
      courier: 'JNE YES',
      provider: 'JNE',
      serviceName: 'Yakin Esok Sampai',
      category: 'Ekspres',
      cost: rates.jneYesPerKg * safeWeight,
      etd: rates.jneYesEtd,
      billableWeightKg: safeWeight,
      minWeightKg: 1,
      note: 'Prioritas pengiriman cepat untuk hampers & kebutuhan mendesak',
    },
    {
      courier: 'JNE Trucking (JTR)',
      provider: 'JNE Kargo',
      serviceName: 'Trucking Kargo >=10 kg',
      category: 'Kargo',
      cost: jneJtrCost,
      etd: rates.jneJtrEtd,
      billableWeightKg: cargoBillableKg,
      minWeightKg: 10,
      note: 'Armada truk khusus grosir & kirim luar pulau',
    },
    {
      courier: 'SiCepat BEST',
      provider: 'SiCepat',
      serviceName: 'Besok Sampai Tujuan',
      category: 'Ekspres',
      cost: rates.sicepatPerKg * safeWeight,
      etd: rates.sicepatEtd,
      billableWeightKg: safeWeight,
      minWeightKg: 1,
      note: 'Cepat & aman dengan tracking real-time',
    },
    {
      courier: 'AnterAja Reguler',
      provider: 'AnterAja',
      serviceName: 'Reguler',
      category: 'Reguler',
      cost: rates.anterajaPerKg * safeWeight,
      etd: rates.anterajaEtd,
      billableWeightKg: safeWeight,
      minWeightKg: 1,
      note: 'Tarif kompetitif untuk wilayah Jawa & Bali',
    },
    {
      courier: 'Pos Indonesia',
      provider: 'PosAja!',
      serviceName: 'Pos Reguler',
      category: 'Reguler',
      cost: rates.posPerKg * safeWeight,
      etd: rates.posEtd,
      billableWeightKg: safeWeight,
      minWeightKg: 1,
      note: 'Menjangkau hingga pelosok desa dan kepulauan',
    },
    {
      courier: 'Lokal Madura/Jatim',
      provider: 'Kurir Toko',
      serviceName: 'Antar Pamekasan & Jatim',
      category: 'Lokal',
      cost: rates.lokalPerKg * safeWeight,
      etd: rates.lokalEtd,
      billableWeightKg: safeWeight,
      minWeightKg: 1,
      note: 'Pengantaran langsung dari gudang Kec. Pamekasan (69315)',
      recommended: isLocalZone && !isHeavyParcel,
    },
  ];

  return quotes;
}

/**
 * Calculates shipping cost based on courier service, destination city, and item quantity
 * from Kecamatan Pamekasan, Kabupaten Pamekasan, Jawa Timur, 69315.
 */
export function calculateShippingCost(
  courier: CourierService,
  cityZone: string,
  totalQuantity: number
): number {
  if (totalQuantity <= 0) return 0;
  const weightKg = Math.max(1, Math.ceil(totalQuantity / 4));
  const quotes = getShippingQuotes({ destination: cityZone, weightKg });
  const matched = quotes.find((q) => q.courier === courier);
  return matched ? matched.cost : 18000 * weightKg;
}

/**
 * Calculates subtotal, coupon discount, shipping, and grand total.
 */
export function calculateCartTotals(
  items: CartItem[],
  shippingCost: number,
  coupon: Coupon | null
): {
  subtotal: number;
  discountAmount: number;
  finalShipping: number;
  total: number;
  couponApplied: boolean;
  couponMessage: string;
} {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  if (subtotal === 0) {
    return {
      subtotal: 0,
      discountAmount: 0,
      finalShipping: 0,
      total: 0,
      couponApplied: false,
      couponMessage: '',
    };
  }

  let discountAmount = 0;
  let finalShipping = shippingCost;
  let couponApplied = false;
  let couponMessage = '';

  if (coupon && coupon.active) {
    if (subtotal >= coupon.minPurchase) {
      couponApplied = true;
      if (coupon.discountPercent > 0) {
        discountAmount = Math.round((subtotal * coupon.discountPercent) / 100);
      }
      if (coupon.freeShipping) {
        finalShipping = 0;
      }
      couponMessage = `Kupon ${coupon.code} berhasil diterapkan (${coupon.description}).`;
    } else {
      couponMessage = `Minimal belanja ${formatRupiah(coupon.minPurchase)} untuk kupon ${coupon.code}.`;
    }
  }

  const total = Math.max(0, subtotal - discountAmount + finalShipping);

  return {
    subtotal,
    discountAmount,
    finalShipping,
    total,
    couponApplied,
    couponMessage,
  };
}

/**
 * Pure catalog filtering & sorting used with useMemo for 60fps instant search.
 */
export function filterAndSortProducts(
  products: Product[],
  options: {
    category: BenefitCategory;
    searchQuery: string;
    maxPrice: number;
    sortBy: 'popular' | 'price-asc' | 'rating-desc';
  }
): Product[] {
  const query = options.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      options.category === 'Populer'
        ? true
        : product.category === options.category;

    const matchesPrice =
      options.maxPrice > 0 ? product.price <= options.maxPrice : true;

    if (!matchesCategory || !matchesPrice) return false;
    if (!query) return true;

    const haystack = [
      product.name,
      product.subcategory,
      product.category,
      product.shortDescription,
      ...product.benefits,
      ...product.composition.map((c) => `${c.name} ${c.latinName}`),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });

  return [...filtered].sort((a, b) => {
    if (options.sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (options.sortBy === 'rating-desc') {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    }
    // default: popular
    if (a.isBestSeller !== b.isBestSeller) {
      return a.isBestSeller ? -1 : 1;
    }
    return b.reviewCount - a.reviewCount;
  });
}

/**
 * Computes 1-screen Admin Dashboard KPIs from orders and products.
 */
export function computeAdminKPIs(orders: Order[], products: Product[]) {
  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
  const newOrdersCount = orders.filter(
    (o) => o.status === 'Menunggu Bayar' || o.status === 'Diproses'
  ).length;

  const salesByProduct = new Map<string, { name: string; qty: number }>();
  for (const order of orders) {
    for (const item of order.items) {
      const prev = salesByProduct.get(item.productId) ?? {
        name: item.productName,
        qty: 0,
      };
      salesByProduct.set(item.productId, {
        name: item.productName,
        qty: prev.qty + item.quantity,
      });
    }
  }

  let bestSellerName = products[0]?.name ?? 'Empot-Empot Super Madura';
  let maxQty = -1;
  for (const entry of salesByProduct.values()) {
    if (entry.qty > maxQty) {
      maxQty = entry.qty;
      bestSellerName = entry.name;
    }
  }

  const lowStockProducts = products.filter((p) => p.stock < 10);

  return {
    totalRevenue,
    newOrdersCount,
    bestSellerName,
    lowStockProducts,
  };
}

/**
 * Generates an ultra-crisp, studio-lit full-bleed SVG product illustration data URI
 * supporting Jamu vessels ('bottle', 'jar', 'pouch', 'elixir') as well as
 * Oleh-Oleh & Souvenir Asli Madura ('hampers', 'batik') so images load in 0ms offline,
 * never 404, fill modern catalog cards & hero banners, and maintain CLS = 0.
 */
export function generateProductSvgDataUri(config: {
  title: string;
  subtitle: string;
  primaryColor: string;
  accentColor: string;
  capColor: string;
  formType: VesselFormStyle;
  badgeLabel: string;
}): string {
  const safeTitle = config.title.replace(/[<>&"']/g, '');
  const safeSub = config.subtitle.replace(/[<>&"']/g, '');
  const safeBadge = config.badgeLabel.replace(/[<>&"']/g, '');

  let vesselPaths = '';

  if (config.formType === 'bottle') {
    // Classic Amber/Emerald Glass Jamu Bottle with Golden Wax Seal & Botanical Leaf
    vesselPaths = `
      <!-- Contact Shadow -->
      <ellipse cx="200" cy="340" rx="88" ry="16" fill="#0B241A" fill-opacity="0.22" />
      <ellipse cx="200" cy="338" rx="58" ry="9" fill="#0B241A" fill-opacity="0.32" />
      <!-- Bottle Neck & Rim -->
      <rect x="172" y="54" width="56" height="18" rx="7" fill="${config.capColor}" />
      <rect x="176" y="72" width="48" height="30" fill="#2A1B12" />
      <!-- Gold Neck Foil Band -->
      <rect x="174" y="88" width="52" height="13" rx="3" fill="#C89B3C" />
      <!-- Main Bottle Body -->
      <path d="M176 101 L224 101 C250 120 268 142 268 172 L268 312 C268 327 255 338 238 338 L162 338 C145 338 132 327 132 312 L132 172 C132 142 150 120 176 101 Z" fill="${config.primaryColor}" />
      <!-- Specular Studio Glass Highlight -->
      <path d="M144 170 C144 148 156 128 174 114 L181 114 C165 130 156 148 156 170 L156 316 C156 322 151 324 144 320 Z" fill="#FFFFFF" fill-opacity="0.32" />
      <rect x="248" y="164" width="9" height="146" rx="4.5" fill="#FFFFFF" fill-opacity="0.16" />
      <!-- Cream Luxury Keraton Label -->
      <rect x="144" y="164" width="112" height="130" rx="14" fill="#FFFDF9" stroke="#C89B3C" stroke-width="2.5" />
      <rect x="150" y="170" width="100" height="118" rx="10" fill="none" stroke="${config.accentColor}" stroke-width="1.2" stroke-dasharray="3 2" />
      <!-- Royal Emblem -->
      <circle cx="200" cy="195" r="15" fill="${config.accentColor}" fill-opacity="0.2" stroke="#C89B3C" stroke-width="1.5" />
      <path d="M200 183 C192 191 191 200 200 206 C209 200 208 191 200 183 Z" fill="${config.primaryColor}" />
    `;
  } else if (config.formType === 'jar') {
    // Traditional Wide Apothecary Jar (Empot-Empot / Galian Singset / Sambal Petis Tuna)
    vesselPaths = `
      <ellipse cx="200" cy="338" rx="96" ry="17" fill="#0B241A" fill-opacity="0.22" />
      <ellipse cx="200" cy="336" rx="66" ry="10" fill="#0B241A" fill-opacity="0.32" />
      <!-- Wide Gold/Forest Lid -->
      <rect x="136" y="78" width="128" height="32" rx="11" fill="${config.capColor}" />
      <rect x="142" y="106" width="116" height="11" fill="#C89B3C" />
      <!-- Jar Body -->
      <rect x="124" y="115" width="152" height="218" rx="30" fill="${config.primaryColor}" />
      <!-- Glass Highlight -->
      <rect x="137" y="130" width="16" height="186" rx="8" fill="#FFFFFF" fill-opacity="0.28" />
      <rect x="252" y="136" width="8" height="172" rx="4" fill="#FFFFFF" fill-opacity="0.14" />
      <!-- Label -->
      <rect x="138" y="158" width="124" height="138" rx="16" fill="#FFFDF9" stroke="#C89B3C" stroke-width="2.5" />
      <circle cx="200" cy="192" r="16" fill="${config.accentColor}" fill-opacity="0.22" stroke="#C89B3C" stroke-width="1.5" />
      <path d="M192 194 L198 200 L209 187" stroke="${config.primaryColor}" stroke-width="2.5" stroke-linecap="round" fill="none" />
    `;
  } else if (config.formType === 'pouch') {
    // Standing Kraft & Foil Pouch (Serbuk Seduh Keraton / Rengginang Lorjuk Oleh-Oleh)
    vesselPaths = `
      <ellipse cx="200" cy="340" rx="94" ry="16" fill="#0B241A" fill-opacity="0.22" />
      <path d="M128 84 L272 84 L284 320 C284 331 273 338 260 338 L140 338 C127 338 116 331 116 320 Z" fill="${config.primaryColor}" />
      <!-- Top Zip Seal -->
      <rect x="126" y="75" width="148" height="18" rx="5" fill="${config.capColor}" />
      <line x1="134" y1="101" x2="266" y2="101" stroke="#C89B3C" stroke-width="2.2" />
      <!-- Left Highlight -->
      <path d="M133 93 L148 93 L139 326 L124 326 Z" fill="#FFFFFF" fill-opacity="0.22" />
      <!-- Center Arch Label -->
      <rect x="142" y="142" width="116" height="152" rx="18" fill="#FFFDF9" stroke="#C89B3C" stroke-width="2.5" />
      <circle cx="200" cy="180" r="17" fill="${config.accentColor}" fill-opacity="0.24" stroke="#C89B3C" stroke-width="1.5" />
      <path d="M200 168 C191 177 191 187 200 194 C209 187 209 177 200 168 Z" fill="${config.primaryColor}" />
    `;
  } else if (config.formType === 'hampers') {
    // Royal Hampers Keraton Sumenep (Oleh-Oleh & Souvenir VIP Chest Box with Golden Ribbon & Handle)
    vesselPaths = `
      <ellipse cx="200" cy="340" rx="118" ry="18" fill="#0B241A" fill-opacity="0.24" />
      <!-- Top Golden Carry Arch & Ribbon Bow -->
      <path d="M164 88 C164 64 236 64 236 88" stroke="#C89B3C" stroke-width="6" stroke-linecap="round" fill="none" />
      <path d="M200 84 C178 68 164 78 182 94 Z" fill="#C89B3C" />
      <path d="M200 84 C222 68 236 78 218 94 Z" fill="#C89B3C" />
      <!-- Luxury Hamper Lid -->
      <rect x="104" y="88" width="192" height="32" rx="10" fill="${config.capColor}" stroke="#C89B3C" stroke-width="2" />
      <!-- Main Hamper Chest Body -->
      <rect x="110" y="118" width="180" height="216" rx="22" fill="${config.primaryColor}" stroke="#C89B3C" stroke-width="2" />
      <!-- Woven Rattan / Songket Pattern Accents on Sides -->
      <rect x="120" y="130" width="20" height="192" rx="8" fill="#FFFFFF" fill-opacity="0.18" />
      <rect x="260" y="130" width="16" height="192" rx="8" fill="#C89B3C" fill-opacity="0.22" />
      <!-- Vertical Golden Satin Ribbon Straps -->
      <rect x="148" y="88" width="10" height="246" fill="#C89B3C" fill-opacity="0.85" />
      <rect x="242" y="88" width="10" height="246" fill="#C89B3C" fill-opacity="0.85" />
      <!-- Center Royal Crest Plaque -->
      <rect x="134" y="148" width="132" height="148" rx="18" fill="#FFFDF9" stroke="#C89B3C" stroke-width="3" />
      <circle cx="200" cy="186" r="18" fill="${config.accentColor}" fill-opacity="0.22" stroke="#C89B3C" stroke-width="1.8" />
      <path d="M191 186 L197 193 L210 179" stroke="${config.primaryColor}" stroke-width="2.6" stroke-linecap="round" fill="none" />
    `;
  } else if (config.formType === 'batik') {
    // Souvenir Batik Tulis Gentongan Tanjungbumi & Keraton Heritage Collector Box
    vesselPaths = `
      <ellipse cx="200" cy="340" rx="112" ry="17" fill="#0B241A" fill-opacity="0.24" />
      <!-- Folded Silk Batik Tulis Scarf Drape Emerging from Top -->
      <path d="M134 96 C154 68 184 72 204 88 C224 68 252 72 268 98 L256 122 L142 122 Z" fill="${config.accentColor}" stroke="#C89B3C" stroke-width="2" />
      <circle cx="174" cy="94" r="6" fill="#FFFDF9" fill-opacity="0.7" />
      <circle cx="226" cy="94" r="6" fill="#FFFDF9" fill-opacity="0.7" />
      <!-- Collector Gift Box Frame -->
      <rect x="114" y="106" width="172" height="228" rx="20" fill="${config.primaryColor}" stroke="#C89B3C" stroke-width="2.5" />
      <!-- Batik Geometric Diamond Border Pattern -->
      <path d="M126 120 L274 120 L274 320 L126 320 Z" stroke="#C89B3C" stroke-opacity="0.45" stroke-width="1.5" stroke-dasharray="6 4" fill="none" />
      <rect x="128" y="122" width="16" height="196" rx="6" fill="#FFFFFF" fill-opacity="0.2" />
      <!-- Center Heritage Medallion -->
      <rect x="138" y="150" width="124" height="144" rx="16" fill="#FFFDF9" stroke="#C89B3C" stroke-width="2.5" />
      <circle cx="200" cy="186" r="17" fill="${config.accentColor}" fill-opacity="0.25" stroke="#C89B3C" stroke-width="1.8" />
      <path d="M200 173 L208 186 L200 199 L192 186 Z" fill="${config.primaryColor}" />
    `;
  } else {
    // Royal Elixir Carafe Bottle (Kunyit Asam / Beras Kencur / Jahe Merah)
    vesselPaths = `
      <ellipse cx="200" cy="340" rx="88" ry="16" fill="#0B241A" fill-opacity="0.22" />
      <!-- Cork & Wax Cap -->
      <rect x="178" y="50" width="44" height="24" rx="7" fill="#C89B3C" />
      <path d="M174 70 L226 70 L222 108 L178 108 Z" fill="${config.capColor}" />
      <!-- Carafe Tear-Drop Body -->
      <path d="M178 108 L222 108 C258 144 278 190 276 256 C275 308 252 338 200 338 C148 338 125 308 124 256 C122 190 142 144 178 108 Z" fill="${config.primaryColor}" />
      <path d="M142 198 C142 160 160 132 182 114 L191 114 C171 134 158 166 156 204 C154 244 158 290 167 316 C151 306 142 270 142 198 Z" fill="#FFFFFF" fill-opacity="0.32" />
      <!-- Medallion Label -->
      <rect x="144" y="172" width="112" height="122" rx="18" fill="#FFFDF9" stroke="#C89B3C" stroke-width="2.5" />
      <circle cx="200" cy="201" r="15" fill="${config.accentColor}" fill-opacity="0.22" stroke="#C89B3C" stroke-width="1.5" />
      <path d="M200 189 C192 197 192 206 200 212 C208 206 208 197 200 189 Z" fill="${config.primaryColor}" />
    `;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 385" preserveAspectRatio="xMidYMid slice" fill="none">
    <defs>
      <linearGradient id="studioBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#DDF3E6" />
        <stop offset="48%" stop-color="#EBF8F0" />
        <stop offset="100%" stop-color="#C2E7D3" />
      </linearGradient>
      <radialGradient id="glow" cx="54%" cy="48%" r="54%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
        <stop offset="55%" stop-color="${config.accentColor}" stop-opacity="0.34" />
        <stop offset="100%" stop-color="${config.accentColor}" stop-opacity="0" />
      </radialGradient>
      <linearGradient id="podium" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#C8E9D7" stop-opacity="0.85" />
        <stop offset="50%" stop-color="#A6D9BE" stop-opacity="0.95" />
        <stop offset="100%" stop-color="#87C9A7" stop-opacity="0.98" />
      </linearGradient>
    </defs>
    <!-- Full-Bleed Soft Studio Backdrop -->
    <rect x="-40" y="-40" width="480" height="465" fill="url(#studioBg)" />
    <!-- Decorative Botanical Studio Rings -->
    <circle cx="215" cy="185" r="165" stroke="#2E8B57" stroke-opacity="0.12" stroke-width="1.5" stroke-dasharray="6 6" />
    <circle cx="215" cy="185" r="128" stroke="#C89B3C" stroke-opacity="0.2" stroke-width="1.2" />
    <!-- Studio Podium Base -->
    <path d="M-20 315 Q200 288 420 315 L420 410 L-20 410 Z" fill="url(#podium)" />
    <ellipse cx="200" cy="340" rx="175" ry="26" fill="#9AD1B4" fill-opacity="0.65" />
    <!-- Soft Botanical Studio Halo -->
    <circle cx="205" cy="190" r="152" fill="url(#glow)" />
    <!-- Background Botanical Leaves Left & Right -->
    <path d="M126 292 C72 266 54 208 80 172 C106 190 128 236 126 292 Z" fill="#2E8B57" fill-opacity="0.38" />
    <path d="M110 245 C70 218 64 170 88 142 C110 160 118 200 110 245 Z" fill="#113628" fill-opacity="0.24" />
    <path d="M274 282 C328 250 342 194 316 162 C292 182 270 228 274 282 Z" fill="#113628" fill-opacity="0.32" />
    <path d="M292 238 C330 210 336 164 314 136 C294 156 284 196 292 238 Z" fill="#2E8B57" fill-opacity="0.28" />
    <!-- Golden Rhizome & Heritage Accents -->
    <circle cx="110" cy="322" r="25" fill="#E69F22" stroke="#C89B3C" stroke-width="3.5" />
    <circle cx="110" cy="322" r="14" fill="#F5BE4B" />
    <circle cx="84" cy="333" r="16" fill="#D97706" stroke="#B45309" stroke-width="2.5" />
    <circle cx="290" cy="324" r="20" fill="#D97706" stroke="#B45309" stroke-width="3" />
    <circle cx="290" cy="324" r="10" fill="#FBBF24" />
    ${vesselPaths}
    <!-- Label Typography -->
    <text x="200" y="226" text-anchor="middle" fill="#113628" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="10" letter-spacing="0.2">${safeTitle.slice(0, 15).toUpperCase()}</text>
    <text x="200" y="241" text-anchor="middle" fill="#64748B" font-family="Plus Jakarta Sans, sans-serif" font-weight="600" font-size="7.8">${safeSub.slice(0, 20)}</text>
    <!-- Gold Heritage Ribbon on Label -->
    <rect x="160" y="253" width="80" height="18" rx="9" fill="#113628" />
    <text x="200" y="265" text-anchor="middle" fill="#F9FCFA" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="7.2" letter-spacing="0.5">${safeBadge.slice(0, 15).toUpperCase()}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Generates an authentic Indonesian QRIS Standar Nasional payment card SVG data URI
 * used whenever the admin has not uploaded a custom QRIS image file yet.
 */
export function generateQrisSvgDataUri(config: {
  merchantName: string;
  nmid: string;
}): string {
  const safeMerchant = config.merchantName.replace(/[<>&"']/g, '').toUpperCase();
  const safeNmid = config.nmid.replace(/[<>&"']/g, '');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 440" fill="none">
    <rect width="360" height="440" rx="24" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" />
    <!-- Top Clean QRIS Header Strip -->
    <path d="M0 24 C0 10.7 10.7 0 24 0 L336 0 C349.3 0 360 10.7 360 24 L360 72 L0 72 Z" fill="#113628" />
    <text x="28" y="42" fill="#FFFFFF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="800" font-size="22" letter-spacing="1.2">QRIS</text>
    <text x="98" y="38" fill="#5CC489" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" font-size="11">QR Code Standar</text>
    <text x="98" y="52" fill="#FFFFFF" font-opacity="0.9" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="600" font-size="10">Pembayaran Nasional</text>
    <rect x="280" y="22" width="52" height="28" rx="7" fill="#C89B3C" />
    <text x="306" y="40" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="800" font-size="11">GPN</text>

    <!-- Merchant Info -->
    <text x="180" y="102" text-anchor="middle" fill="#13221B" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="800" font-size="15">${safeMerchant.slice(0, 28)}</text>
    <text x="180" y="122" text-anchor="middle" fill="#475569" font-family="JetBrains Mono, monospace" font-weight="700" font-size="11">NMID: ${safeNmid}</text>

    <!-- Crisp Pure White Quiet-Zone QR Code Frame -->
    <rect x="44" y="138" width="272" height="252" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2" />

    <!-- High-Contrast QR Matrix (Pure Black/Deep Emerald on Pure White for Effortless Scanning) -->
    <g transform="translate(66, 152)">
      <!-- Top-Left Finder Pattern -->
      <rect x="0" y="0" width="54" height="54" rx="6" fill="#0F172A" />
      <rect x="8" y="8" width="38" height="38" rx="3" fill="#FFFFFF" />
      <rect x="16" y="16" width="22" height="22" rx="2" fill="#0F172A" />

      <!-- Top-Right Finder Pattern -->
      <rect x="174" y="0" width="54" height="54" rx="6" fill="#0F172A" />
      <rect x="182" y="8" width="38" height="38" rx="3" fill="#FFFFFF" />
      <rect x="190" y="16" width="22" height="22" rx="2" fill="#0F172A" />

      <!-- Bottom-Left Finder Pattern -->
      <rect x="0" y="170" width="54" height="54" rx="6" fill="#0F172A" />
      <rect x="8" y="178" width="38" height="38" rx="3" fill="#FFFFFF" />
      <rect x="16" y="186" width="22" height="22" rx="2" fill="#0F172A" />

      <!-- Sharp QR Modules -->
      <g fill="#0F172A">
        <rect x="66" y="2" width="12" height="12" rx="2" />
        <rect x="86" y="2" width="20" height="12" rx="2" />
        <rect x="116" y="2" width="12" height="22" rx="2" />
        <rect x="138" y="2" width="24" height="12" rx="2" />
        <rect x="66" y="22" width="22" height="12" rx="2" />
        <rect x="98" y="22" width="10" height="12" rx="2" />
        <rect x="138" y="22" width="14" height="22" rx="2" />
        <rect x="158" y="22" width="8" height="14" rx="2" />
        <rect x="66" y="42" width="12" height="18" rx="2" />
        <rect x="86" y="42" width="26" height="12" rx="2" />
        <rect x="120" y="46" width="12" height="14" rx="2" />
        <rect x="0" y="68" width="22" height="12" rx="2" />
        <rect x="30" y="68" width="14" height="22" rx="2" />
        <rect x="54" y="68" width="16" height="12" rx="2" />
        <rect x="156" y="68" width="20" height="12" rx="2" />
        <rect x="184" y="68" width="14" height="24" rx="2" />
        <rect x="206" y="68" width="22" height="12" rx="2" />
        <rect x="0" y="90" width="12" height="26" rx="2" />
        <rect x="20" y="96" width="20" height="12" rx="2" />
        <rect x="50" y="90" width="12" height="20" rx="2" />
        <rect x="160" y="92" width="14" height="18" rx="2" />
        <rect x="204" y="90" width="24" height="14" rx="2" />
        <rect x="0" y="126" width="24" height="12" rx="2" />
        <rect x="32" y="122" width="12" height="22" rx="2" />
        <rect x="52" y="126" width="20" height="12" rx="2" />
        <rect x="156" y="124" width="22" height="12" rx="2" />
        <rect x="186" y="118" width="12" height="24" rx="2" />
        <rect x="206" y="124" width="22" height="16" rx="2" />
        <rect x="0" y="146" width="14" height="12" rx="2" />
        <rect x="22" y="148" width="28" height="10" rx="2" />
        <rect x="66" y="150" width="16" height="22" rx="2" />
        <rect x="92" y="148" width="24" height="12" rx="2" />
        <rect x="124" y="150" width="12" height="20" rx="2" />
        <rect x="148" y="148" width="20" height="14" rx="2" />
        <rect x="176" y="150" width="22" height="12" rx="2" />
        <rect x="206" y="150" width="12" height="26" rx="2" />
        <rect x="66" y="182" width="22" height="12" rx="2" />
        <rect x="98" y="174" width="14" height="24" rx="2" />
        <rect x="120" y="180" width="22" height="14" rx="2" />
        <rect x="150" y="174" width="12" height="22" rx="2" />
        <rect x="172" y="176" width="24" height="12" rx="2" />
        <rect x="66" y="204" width="14" height="18" rx="2" />
        <rect x="88" y="206" width="28" height="16" rx="2" />
        <rect x="124" y="204" width="14" height="18" rx="2" />
        <rect x="150" y="204" width="22" height="18" rx="2" />
        <rect x="182" y="198" width="16" height="24" rx="2" />
        <rect x="206" y="202" width="14" height="20" rx="2" />
      </g>

      <!-- Clean Center Brand Emblem -->
      <rect x="78" y="84" width="72" height="54" rx="14" fill="#113628" stroke="#FFFFFF" stroke-width="4" />
      <text x="114" y="116" text-anchor="middle" fill="#5CC489" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="800" font-size="13" letter-spacing="0.5">MADURA</text>
    </g>

    <!-- Bottom Caption -->
    <text x="180" y="416" text-anchor="middle" fill="#475569" font-family="Plus Jakarta Sans, Arial, sans-serif" font-weight="700" font-size="10.5">GoPay · OVO · DANA · ShopeePay · Mobile Banking</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Downloads the QRIS image cleanly as a high-resolution PNG file (with direct link fallback).
 */
export async function downloadQrisImage(
  imageSrc: string,
  filename = 'QRIS-Asli-Madura.png'
): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const triggerDownload = (href: string, name: string) => {
    const link = document.createElement('a');
    link.href = href;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  try {
    await new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const width = Math.max(img.naturalWidth || 720, 720);
          const height = Math.max(img.naturalHeight || 880, 880);
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            triggerDownload(imageSrc, filename);
            resolve();
            return;
          }
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
          const pngDataUrl = canvas.toDataURL('image/png');
          triggerDownload(pngDataUrl, filename);
          resolve();
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => reject(new Error('Gagal memuat gambar QRIS'));
      img.src = imageSrc;
    });
  } catch {
    const fallbackName = imageSrc.startsWith('data:image/svg')
      ? filename.replace(/\.png$/i, '.svg')
      : filename;
    triggerDownload(imageSrc, fallbackName);
  }
}

/**
 * Generates a deterministic, memorable uppercase referral code from Google user displayName & uid.
 * Example: "MADURA-AUF8"
 */
export function generateAffiliateCode(displayName: string, uid: string): string {
  const cleanName = (displayName || 'MITRA')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();
  const prefix = (cleanName.slice(0, 3) || 'MDR').padEnd(3, 'X');
  const cleanUid = (uid || '9999')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase();
  const suffix = (cleanUid.slice(-3) || '777').padStart(3, '8');
  return `MADURA-${prefix}${suffix}`;
}

/**
 * Calculates affiliate commission in IDR from order subtotal and commission percentage.
 */
export function calculateAffiliateCommission(
  orderSubtotal: number,
  commissionRatePercent = 10
): number {
  const safeSubtotal = Math.max(0, Math.round(orderSubtotal));
  const safeRate = Math.min(50, Math.max(1, Math.round(commissionRatePercent)));
  return Math.round((safeSubtotal * safeRate) / 100);
}

/**
 * Resolves a product's effective affiliate status and commission percentage.
 * Defaults to enabled (true) and fallbackRatePercent when unset on legacy items.
 */
export function getProductAffiliateConfig(
  product?: Pick<Product, 'affiliateEnabled' | 'affiliateCommissionRate'> | null,
  fallbackRatePercent = 10
): { enabled: boolean; ratePercent: number } {
  const safeFallback = Math.min(
    50,
    Math.max(1, Math.round(fallbackRatePercent || 10))
  );
  if (!product) {
    return { enabled: true, ratePercent: safeFallback };
  }
  const enabled = product.affiliateEnabled !== false;
  if (!enabled) {
    return { enabled: false, ratePercent: 0 };
  }
  const rawRate =
    typeof product.affiliateCommissionRate === 'number' &&
    Number.isFinite(product.affiliateCommissionRate)
      ? product.affiliateCommissionRate
      : safeFallback;
  const ratePercent = Math.min(50, Math.max(1, Math.round(rawRate)));
  return { enabled: true, ratePercent };
}

/**
 * Computes total affiliate commission across an order's line items using each
 * product's individual affiliate toggle and commission percentage.
 */
export function calculateOrderAffiliateCommission(
  items: Pick<OrderItem, 'productId' | 'unitPrice' | 'quantity'>[],
  products: Pick<
    Product,
    'id' | 'affiliateEnabled' | 'affiliateCommissionRate'
  >[],
  fallbackRatePercent = 10
): number {
  if (!items || items.length === 0) return 0;
  return items.reduce((total, item) => {
    const matched = products.find((p) => p.id === item.productId);
    const { enabled, ratePercent } = getProductAffiliateConfig(
      matched,
      fallbackRatePercent
    );
    if (!enabled || ratePercent <= 0) return total;
    const lineSubtotal = Math.max(0, item.unitPrice * item.quantity);
    return total + calculateAffiliateCommission(lineSubtotal, ratePercent);
  }, 0);
}

/**
 * Builds an affiliate share URL for the entire store or a specific product slug.
 */
export function buildAffiliateShareUrl(
  baseOrigin: string,
  affiliateCode: string,
  productSlug?: string
): string {
  const cleanBase = baseOrigin.replace(/\/+$/, '');
  const params = new URLSearchParams();
  params.set('ref', affiliateCode.toUpperCase().trim());
  if (productSlug) {
    params.set('product', productSlug);
  }
  return `${cleanBase}/?${params.toString()}`;
}

/**
 * Computes real-time aggregate affiliate performance metrics for the Admin Dashboard:
 * total clicks, conversions, conversion rate, pending payouts, paid commissions, and referred revenue.
 */
export function computeAffiliateMetrics(
  affiliates: AffiliateProfile[],
  commissions: AffiliateCommissionRecord[]
): {
  totalAffiliates: number;
  totalClicks: number;
  totalConversions: number;
  conversionRatePercent: number;
  totalPendingPayouts: number;
  totalPaidCommissions: number;
  pendingPayoutRequestsCount: number;
  totalReferredRevenue: number;
} {
  const totalAffiliates = affiliates.length;
  const totalClicks = affiliates.reduce(
    (sum, aff) => sum + Math.max(0, aff.totalClicks || 0),
    0
  );
  const totalConversions = affiliates.reduce(
    (sum, aff) => sum + Math.max(0, aff.totalConversions || 0),
    0
  );
  const conversionRatePercent =
    totalClicks > 0
      ? Number(((totalConversions / totalClicks) * 100).toFixed(1))
      : 0;
  const totalPendingPayouts = affiliates.reduce(
    (sum, aff) => sum + Math.max(0, aff.pendingCommission || 0),
    0
  );
  const totalPaidCommissions = affiliates.reduce(
    (sum, aff) => sum + Math.max(0, aff.paidCommission || 0),
    0
  );
  const pendingPayoutRequestsCount = affiliates.filter(
    (aff) => aff.payoutRequested && aff.pendingCommission > 0
  ).length;
  const totalReferredRevenue = commissions.reduce(
    (sum, rec) => sum + Math.max(0, rec.orderTotal || 0),
    0
  );

  return {
    totalAffiliates,
    totalClicks,
    totalConversions,
    conversionRatePercent,
    totalPendingPayouts,
    totalPaidCommissions,
    pendingPayoutRequestsCount,
    totalReferredRevenue,
  };
}


