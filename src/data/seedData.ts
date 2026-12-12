import type {
  Coupon,
  FAQItem,
  HerbalArticle,
  HeroBanner,
  Order,
  Product,
  StoreSettings,
} from '../types';
import { enrichSeedProductsWithReviews } from './productReviews';

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  storeName: 'Asli Madura',
  whatsappNumber: '6281939293357',
  promoAnnouncement: '',
  adminPin: '1234',
  address: 'Kabupaten Pamekasan, Provinsi Jawa Timur.',
  qrisMerchantName: 'ASLI MADURA KERATON SUMENEP',
  qrisNmid: 'ID1026098812441',
};

export const INITIAL_HERO_BANNERS: HeroBanner[] = [
  {
    id: 'hero-1',
    headlineLine1: 'Sehat Alami.',
    headlineLine2: 'Warisan Asli Madura.',
    subtitle:
      'Pusat Jamu Keraton, Oleh-Oleh Khas & Souvenir Eksklusif Sumenep & Pamekasan',
    ctaText: 'Belanja Sekarang',
    targetCategory: 'Populer',
    badgeText: '100% Asli Madura',
    featuredProductId: 'jamu-empot-super',
    customImageUrl: '/src/assets/images/jamu_empot_super_1795442095244.jpg',
  },
  {
    id: 'hero-2',
    headlineLine1: 'Oleh-Oleh Khas.',
    headlineLine2: 'Kripik Tette & Petis Asli.',
    subtitle:
      'Kripik Tette Singkong Mentega, Petis Udang, Petis Ikan Tuna & Otok Gurih Koleksi Aufa Imiliyana',
    ctaText: 'Lihat Oleh-Oleh',
    targetCategory: 'Oleh-Oleh',
    badgeText: 'Oleh-Oleh Terlaris',
    featuredProductId: 'oleh-kripik-tette',
    customImageUrl: '/src/assets/images/kripik_tette_madura_1795442094638.jpg',
  },
  {
    id: 'hero-3',
    headlineLine1: 'Batik Tulis Madura.',
    headlineLine2: 'Sekar Jagad Pamekasan.',
    subtitle:
      'Souvenir Batik Tulis Sekar Jagad, Motif Mo\'-Ramo\' Khas Pamekasan & Royal Hampers Keraton',
    ctaText: 'Eksplor Souvenir',
    targetCategory: 'Souvenir',
    badgeText: 'Souvenir & Batik VIP',
    featuredProductId: 'souvenir-batik-sekar-jagad',
    customImageUrl: '/src/assets/images/batik_sekar_jagad_1795442094895.jpg',
  },
  {
    id: 'hero-4',
    headlineLine1: 'Stamina Prima.',
    headlineLine2: 'Bebas Pegal Linu.',
    subtitle:
      'Ekstrak Jahe Merah, Pasak Bumi & Temulawak Tanah Kapur Pilihan',
    ctaText: 'Eksplor Stamina',
    targetCategory: 'Stamina',
    badgeText: 'Halal & Higienis',
    featuredProductId: 'jamu-sehat-lelaki',
    customImageUrl: '/src/assets/images/jamu_sehat_lelaki_1795442092890.jpg',
  },
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'SEHAT10',
    discountPercent: 10,
    freeShipping: false,
    minPurchase: 50000,
    description:
      'Potongan 10% untuk semua produk Jamu, Oleh-Oleh & Souvenir Asli Madura',
    active: true,
  },
  {
    code: 'GRATISONGKIR',
    discountPercent: 0,
    freeShipping: true,
    minPurchase: 75000,
    description: 'Gratis ongkos kirim ke seluruh Indonesia',
    active: true,
  },
  {
    code: 'OLEHOLEH15',
    discountPercent: 15,
    freeShipping: false,
    minPurchase: 150000,
    description:
      'Hemat 15% untuk paket Oleh-Oleh Khas & Hampers Souvenir Asli Madura',
    active: true,
  },
  {
    code: 'MITRAMADURA',
    discountPercent: 10,
    freeShipping: true,
    minPurchase: 350000,
    description:
      'Ekstra Subsidi Ongkir & Diskon Mitra Reseller / Distributor Asli Madura',
    active: true,
  },
];

const RAW_INITIAL_PRODUCTS: Product[] = [
  {
    id: 'jamu-empot-super',
    slug: 'empot-empot-super-madura',
    name: 'Empot-Empot Super Madura',
    subcategory: 'Perawatan Kewanitaan Keraton',
    category: 'Kewanitaan',
    isPopular: true,
    isBestSeller: true,
    price: 65000,
    originalPrice: 78000,
    stock: 42,
    rating: 4.9,
    reviewCount: 184,
    bpomNumber: 'POM TR 213348901',
    halalNumber: 'ID3511000182941',
    customImageUrl: '/src/assets/images/jamu_empot_super_1795442095244.jpg',
    shortDescription:
      'Ramuan tradisional keraton Sumenep dengan ekstrak Manjakani dan Kunci Pepet untuk membantu menjaga kesehatan area kewanitaan.',
    description:
      'Diracik secara higienis dari resep turun-temurun bangsawan Madura. Mengombinasikan buah Manjakani pilihan, Kunci Pepet, dan Daun Sirih hijau untuk membantu menjaga kesehatan area kewanitaan, mengurangi lendir berlebih, serta memelihara keharmonisan rumah tangga secara alami.',
    benefits: [
      'Membantu menjaga kesehatan dan kebersihan area kewanitaan secara alami',
      'Membantu mengurangi bau kurang sedap dan lendir berlebih',
      'Membantu mengencangkan otot kewanitaan dan memelihara kebugaran tubuh wanita',
      'Diolah higienis tanpa bahan pengawet sintetis dengan standar CPOTB',
    ],
    composition: [
      {
        name: 'Buah Manjakani',
        latinName: 'Quercus infectoria',
        percentage: '35%',
        functionSummary:
          'Kaya tanin alami untuk membantu menjaga elastisitas jaringan kewanitaan',
      },
      {
        name: 'Kunci Pepet',
        latinName: 'Kaempferia rotunda',
        percentage: '25%',
        functionSummary:
          'Secara tradisional membantu menyegarkan tubuh dan mengurangi keputihan fisiologis',
      },
      {
        name: 'Daun Sirih Hijau',
        latinName: 'Piper betle',
        percentage: '20%',
        functionSummary:
          'Antiseptik botani alami untuk membantu menjaga keseimbangan flora alami',
      },
      {
        name: 'Kunyit Induk',
        latinName: 'Curcuma longa',
        percentage: '20%',
        functionSummary:
          'Mengandung kurkuminoid alami untuk membantu meredakan rasa tidak nyaman saat haid',
      },
    ],
    dosage: [
      'Konsumsi 2 kali sehari @ 2 kapsul (pagi setelah sarapan dan malam sebelum tidur).',
      'Untuk seduhan serbuk: Seduh 1 sachet dengan 150ml air hangat, tambahkan sedikit madu bila suka.',
      'Tidak dianjurkan untuk ibu hamil. Hentikan konsumsi sementara selama 3 hari pertama menstruasi.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Membantu menjaga kesehatan area kewanitaan & kebugaran',
      },
      {
        label: 'Bahan Aktif',
        value: 'Quercus infectoria, Kaempferia rotunda, Piper betle',
      },
      { label: 'Asal Racikan', value: 'Sumenep, Pulau Madura, Jawa Timur' },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 213348901 · Halal MUI ID3511000182941',
      },
      {
        label: 'Anjuran Konsumsi',
        value: '2 x 2 kapsul sehari setelah makan',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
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
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Ibu Rina Kusuma',
        city: 'Surabaya',
        rating: 5,
        date: '14 Nov 2026',
        comment:
          'Sudah langganan 4 bulan di Asli Madura. Kemasannya sangat bersih dan modern, tidak bau apek. Badan terasa enteng dan segar setiap bangun pagi.',
        verified: true,
      },
      {
        id: 'rev-2',
        author: 'Siti Nurhaliza M.',
        city: 'Pamekasan, Madura',
        rating: 5,
        date: '09 Nov 2026',
        comment:
          'Racikannya autentik seperti bikinan nenek di Sumenep tapi versi kapsulnya praktis dibawa kerja. Sangat membantu menjaga kebersihan kewanitaan.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#164A36',
      accentColor: '#5CC489',
      capColor: '#C89B3C',
      formType: 'jar',
      badgeLabel: 'Resep Keraton',
    },
  },
  {
    id: 'oleh-kripik-tette',
    slug: 'kripik-tette-singkong-mentega-asli-madura-aufa-imiliyana',
    name: 'Kripik Tette Singkong Asli Madura',
    subcategory: 'Oleh-Oleh Khas Pamekasan · Aufa Imiliyana',
    category: 'Oleh-Oleh',
    isPopular: true,
    isBestSeller: true,
    price: 36000,
    originalPrice: 44000,
    stock: 85,
    rating: 5.0,
    reviewCount: 312,
    bpomNumber: 'P-IRT 2153528010512-28',
    halalNumber: 'ID3511000182971',
    customImageUrl: '/src/assets/images/kripik_tette_madura_1795442094638.jpg',
    shortDescription:
      'Keripik singkong mentega (sabrang koneng) asli Pamekasan Madura yang dipipihkan tradisional (ditette) dengan tekstur super renyah, lengkap cocolan sambal petis.',
    description:
      'Kripik Tette adalah camilan ikonik kebanggaan masyarakat Pamekasan & Sumenep Madura dari kurasi toko Aufa Imiliyana. Nama "Tette" berasal dari bahasa Madura yang berarti ditumbuk atau dipipihkan satu per satu di atas batu pipih menggunakan singkong mentega kuning (sabrang koneng) kukus berbumbu bawang putih dan garam pesisir. Menghasilkan keripik singkong berbentuk oval tipis bertekstur unik yang ekstra renyah, gurih alami, dan paling nikmat disantap bersama cocolan Sambal Petis Madura.',
    benefits: [
      'Dibuat dari 100% Singkong Mentega Kuning (Sabrang Koneng) pilihan tanah Madura yang pulen dan tidak keras',
      'Proses pipih tradisional (Tette) membuat bumbu bawang putih & garam laut meresap hingga ke serat singkong',
      'Tersedia pilihan Siap Santap (Sudah Digoreng Renyah + Bonus Sachet Sambal Petis) maupun Mentah Kering Siap Goreng',
      'Kemasan standing pouch food-grade tebal dengan bubble-wrap aman dikirim ke seluruh Indonesia',
    ],
    composition: [
      {
        name: 'Singkong Mentega Madura',
        latinName: 'Manihot esculenta var. Sabrang Koneng',
        percentage: '82%',
        functionSummary:
          'Singkong kuning pilihan bertekstur pulen lembut yang renyah saat digoreng tanpa bahan pengembang buatan',
      },
      {
        name: 'Bawang Putih & Ketumbar',
        latinName: 'Allium sativum & Coriandrum sativum',
        percentage: '10%',
        functionSummary:
          'Bumbu rempah alami yang memberikan aroma gurih khas camilan tradisional Pamekasan',
      },
      {
        name: 'Sachet Sambal Petis Madura',
        latinName: 'Sari Petis Udang & Cabai Rawit',
        percentage: '5%',
        functionSummary:
          'Saus cocolan petis pedas-gurih autentik pendamping wajib Kripik Tette',
      },
      {
        name: 'Garam Kristal Pesisir',
        latinName: 'Natrium klorida Pamekasan',
        percentage: '3%',
        functionSummary: 'Garam laut murni Pulau Garam penegas rasa gurih alami',
      },
    ],
    dosage: [
      'Untuk varian Matang Siap Santap: Buka kemasan dan cocolkan Kripik Tette ke dalam sambal petis Madura yang tersedia.',
      'Untuk varian Mentah Siap Goreng: Langsung goreng dalam minyak panas sedang selama 10-15 detik tanpa perlu dijemur lagi.',
      'Simpan di tempat kering dan rapatkan zipper pouch setelah dibuka.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Oleh-Oleh Khas Pamekasan Madura (Koleksi Aufa Imiliyana)',
      },
      {
        label: 'Bahan Utama',
        value: 'Singkong Mentega (Sabrang Koneng), Bawang Putih, Sambal Petis',
      },
      { label: 'Asal Produksi', value: 'Pamekasan, Pulau Madura, Jawa Timur' },
      {
        label: 'Izin Edar & Halal',
        value: 'P-IRT 2153528010512-28 · Halal MUI ID3511000182971',
      },
      {
        label: 'Bonus Kemasan',
        value: 'Termasuk Sachet Sambal Petis Madura Siap Cocol',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pouch) & Distributor Oleh-Oleh (30 Pouch)',
      },
    ],
    variants: [
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 12000,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 16000,
        formStyle: 'hampers',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-250g', label: 'Pouch 250g + Sambal Petis', priceMultiplier: 1 },
      { id: 's-500g', label: 'Pak 500g Keluarga (Isi 100 Keping)', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-tette-1',
        author: 'Kak Rismawati Putri',
        city: 'Surabaya',
        rating: 5,
        date: '22 Nov 2026',
        comment:
          'Kripik tette koleksi Aufa Imiliyana di Asli Madura ini beneran empuk renyah dari singkong mentega kuning, bukan yang keras! Dicocol sambal petisnya nagih banget.',
        verified: true,
      },
      {
        id: 'rev-tette-2',
        author: 'Mas Fajar Nugroho',
        city: 'Malang',
        rating: 5,
        date: '20 Nov 2026',
        comment:
          'Beli Paket Hemat 3 Pcs buat camilan nonton bareng keluarga. Kepingan tette-nya utuh rapi dan gurih bawangnya pas.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#A16207',
      accentColor: '#F59E0B',
      capColor: '#113628',
      formType: 'pouch',
      badgeLabel: 'Kripik Tette Asli',
    },
  },
  {
    id: 'oleh-petis-udang',
    slug: 'petis-udang-super-asli-madura-aufa-imiliyana',
    name: 'Petis Udang Super Asli Madura',
    subcategory: 'Oleh-Oleh Sari Udang Tambak · Aufa Imiliyana',
    category: 'Oleh-Oleh',
    isPopular: true,
    isBestSeller: true,
    price: 46000,
    originalPrice: 55000,
    stock: 60,
    rating: 4.9,
    reviewCount: 229,
    bpomNumber: 'P-IRT 2023528010419-28',
    halalNumber: 'ID3511000182972',
    customImageUrl: '/src/assets/images/petis_udang_madura_1795442094677.jpg',
    shortDescription:
      'Petis udang murni kualitas super khas pesisir Madura dengan tekstur kental berkilau dan cita rasa gurih-umami udang segar tanpa pengawet.',
    description:
      'Petis Udang Super Asli Madura dari koleksi pilihan Aufa Imiliyana diolah dari rebusan kaldu udang tambak pesisir Pamekasan & Bangkalan yang dimasak perlahan selama berjam-jam hingga menghasilkan pasta petis pekat berkilau. Memiliki karakter rasa gurih-asin-manis khas Madura yang jauh lebih kaya sari udang dibandingkan petis biasa, sangat pas untuk rujak cingur, rujak buah Madura, tahu petis, maupun cocolan Kripik Tette.',
    benefits: [
      'Ekstrak sari udang pesisir Madura konsentrasi tinggi (70% kaldu udang murni) yang harum dan tidak amis',
      'Bebas bahan pengawet kimia, sakarin, maupun pewarna tekstil; murni karamelisasi gula aren & kaldu udang',
      'Dikemas dalam toples jar kedap udara bersegel ganda dengan tutup ulir emas anti-tumpah',
      'Bumbu rahasia kelezatan rujak Madura, soto, tahu tek, dan sambal cocolan Kripik Tette',
    ],
    composition: [
      {
        name: 'Sari Kaldu Udang Pesisir',
        latinName: 'Penaeus monodon (Tambak Madura)',
        percentage: '70%',
        functionSummary:
          'Sumber utama rasa gurih-umami udang asli yang pekat dan kaya protein laut',
      },
      {
        name: 'Gula Aren & Karamel Alami',
        latinName: 'Arenga pinnata',
        percentage: '18%',
        functionSummary:
          'Menyeimbangkan rasa gurih udang dengan sentuhan manis lembut dan warna cokelat gelap berkilau',
      },
      {
        name: 'Bawang Putih & Rempah Pesisir',
        latinName: 'Allium sativum',
        percentage: '7%',
        functionSummary:
          'Menghilangkan aroma amis sekaligus memperkaya wangi petis saat diulek',
      },
      {
        name: 'Garam Laut Kalianget',
        latinName: 'Natrium klorida Murni',
        percentage: '5%',
        functionSummary:
          'Pengawet alami tradisional yang menjaga kualitas petis tetap awet di suhu ruang',
      },
    ],
    dosage: [
      'Ambil 1-2 sendok teh Petis Udang Super menggunakan sendok kering, ulek bersama cabai rawit, bawang putih goreng, dan sedikit air hangat untuk cocolan Kripik Tette atau rujak.',
      'Simpan di suhu ruang yang sejuk atau di dalam kulkas agar tekstur dan aroma tetap segar hingga 8 bulan.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Oleh-Oleh Bumbu & Kuliner Khas Madura (Aufa Imiliyana)',
      },
      {
        label: 'Bahan Utama',
        value: '70% Sari Kaldu Udang Tambak Pesisir Madura & Gula Aren',
      },
      { label: 'Karakter Rasa', value: 'Gurih Udang Pekat, Tidak Amis, Tekstur Kental' },
      {
        label: 'Izin Edar & Halal',
        value: 'P-IRT 2023528010419-28 · Halal MUI ID3511000182972',
      },
      {
        label: 'Kemasan',
        value: 'Toples Jar Food-Grade Double Seal 250g / 500g',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Jar) & Distributor Oleh-Oleh (30 Jar)',
      },
    ],
    variants: [
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'jar',
        accentHex: '#B45309',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 10000,
        formStyle: 'hampers',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 15000,
        formStyle: 'hampers',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-250g', label: 'Jar 250g Super', priceMultiplier: 1 },
      { id: 's-500g', label: 'Jar 500g Jumbo', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-petis-udang-1',
        author: 'Ibu Hj. Lilik Suryani',
        city: 'Gresik',
        rating: 5,
        date: '22 Nov 2026',
        comment:
          'Petis udang Madura paling mantap yang pernah saya beli online. Wangi udangnya asli banget, dibikin sambal petis buat cocolan kripik tette dan tahu goreng langsung habis!',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#7C2D12',
      accentColor: '#F59E0B',
      capColor: '#C89B3C',
      formType: 'jar',
      badgeLabel: 'Petis Udang Super',
    },
  },
  {
    id: 'oleh-petis-tuna',
    slug: 'petis-ikan-tuna-asli-madura-aufa-imiliyana',
    name: 'Petis Ikan Tuna Asli Madura',
    subcategory: 'Oleh-Oleh Sari Tuna Pesisir · Aufa Imiliyana',
    category: 'Oleh-Oleh',
    isPopular: true,
    isBestSeller: true,
    price: 42000,
    originalPrice: 50000,
    stock: 54,
    rating: 4.9,
    reviewCount: 195,
    bpomNumber: 'P-IRT 2023527020198-27',
    halalNumber: 'ID3511000182963',
    customImageUrl: '/src/assets/images/petis_ikan_tuna_1795442094189.jpg',
    shortDescription:
      'Petis ikan tuna merah kecokelatan khas Madura dari sari kaldu ikan tuna segar pesisir Pasean & Pamekasan, gurih umami siap cocol tanpa amis.',
    description:
      'Berbeda dengan petis hitam biasa, Petis Ikan Tuna Asli Madura (koleksi Aufa Imiliyana) berwarna cokelat keemasan cerah dengan cita rasa gurih-umami yang sangat khas karena diolah dari rebusan murni sari Ikan Tuna dan Tongkol segar tangkapan nelayan Madura. Tersedia varian Original Gurih maupun Pedas Bawang Goreng yang siap langsung dicocol bersama Kripik Tette, Rengginang Lorjuk, atau rujak buah.',
    benefits: [
      'Diolah dari 100% sari kaldu Ikan Tuna segar pesisir Madura yang tinggi protein dan asam amino',
      'Warna cokelat kemerahan alami dengan cita rasa gurih-umami khas Madura yang tidak amis',
      'Dikemas dalam toples kaca/food-grade bersegel aluminium anti-bocor selama pengiriman ekspedisi',
      'Oleh-oleh kuliner wajib pasangan Kripik Tette dan Rengginang Lorjuk',
    ],
    composition: [
      {
        name: 'Sari Kaldu Ikan Tuna',
        latinName: 'Thunnus albacares (Nelayan Madura)',
        percentage: '68%',
        functionSummary:
          'Sumber rasa gurih umami alami tanpa pewarna buatan dan kaya nutrisi laut',
      },
      {
        name: 'Bawang Merah & Cabai Madura',
        latinName: 'Allium cepa & Capsicum frutescens',
        percentage: '18%',
        functionSummary:
          'Memberikan aroma harum bawang goreng dan sensasi gurih segar menggugah selera',
      },
      {
        name: 'Gula Aren & Garam Kalianget',
        latinName: 'Arenga pinnata & Natrium klorida',
        percentage: '14%',
        functionSummary:
          'Pengawet alami tradisional yang menyeimbangkan rasa gurih khas Madura',
      },
    ],
    dosage: [
      'Gunakan sendok bersih dan kering setiap kali mengambil Petis Ikan Tuna dari toples.',
      'Nikmat dijadikan cocolan langsung Kripik Tette, Rengginang Lorjuk, tahu hangat, atau bumbu rujak Madura.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Oleh-Oleh Kuliner Khas Pesisir Madura (Aufa Imiliyana)',
      },
      {
        label: 'Bahan Utama',
        value: 'Sari Kaldu Ikan Tuna Segar (68%), Bawang & Rempah',
      },
      { label: 'Karakter Rasa', value: 'Gurih Umami Ikan Tuna, Warna Cokelat Keemasan' },
      {
        label: 'Izin Edar & Halal',
        value: 'P-IRT 2023527020198-27 · Halal MUI ID3511000182963',
      },
      {
        label: 'Kemasan',
        value: 'Jar Kedap Udara Double-Seal Anti Bocor (250g)',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Jar) & Distributor Oleh-Oleh (30 Jar)',
      },
    ],
    variants: [
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'jar',
        accentHex: '#D97706',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 10000,
        formStyle: 'hampers',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 15000,
        formStyle: 'hampers',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-250g', label: 'Jar 250g', priceMultiplier: 1 },
      { id: 's-500g', label: 'Jar 500g Keluarga', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-petis-1',
        author: 'Kak Maya Anggraini',
        city: 'Sidoarjo',
        rating: 5,
        date: '18 Nov 2026',
        comment:
          'Petis ikan tuna Asli Madura ini juara dunia! Nggak amis sama sekali, gurih ikannya berasa banget. Dicocol pakai kripik tette dan rengginang lorjuk langsung ludes sekeluarga.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#9A3412',
      accentColor: '#F59E0B',
      capColor: '#C89B3C',
      formType: 'jar',
      badgeLabel: 'Petis Tuna Asli',
    },
  },
  {
    id: 'oleh-otok-madura',
    slug: 'kacang-otok-gurih-pedas-manis-asli-madura-aufa-imiliyana',
    name: 'Kacang Otok Gurih Pedas Manis Madura',
    subcategory: 'Oleh-Oleh Camilan Khas Pamekasan · Aufa Imiliyana',
    category: 'Oleh-Oleh',
    isPopular: true,
    isBestSeller: true,
    price: 38000,
    originalPrice: 46000,
    stock: 72,
    rating: 4.9,
    reviewCount: 188,
    bpomNumber: 'P-IRT 2153528030611-28',
    halalNumber: 'ID3511000182973',
    customImageUrl: '/src/assets/images/otok_kacang_madura_1795442101035.jpg',
    shortDescription:
      'Camilan tradisional Kacang Otok (biji kacang panjang/tolo) khas Pamekasan Madura yang digoreng renyah dengan bumbu bawang putih, cabai, dan daun jeruk.',
    description:
      'Otok Madura adalah salah satu oleh-oleh camilan paling legendaris dari Pamekasan dalam koleksi Aufa Imiliyana. Terbuat dari biji kacang panjang tua pilihan (kacang tolo/otok) yang direndam bumbu rempah rahasia lalu digoreng dengan teknik khusus hingga bertekstur renyah empuk (tidak keras di gigi) dan dibalut karamelisasi bumbu pedas-manis-gurih bersama irisan bawang putih krispi serta daun jeruk purut wangi.',
    benefits: [
      'Tekstur Kacang Otok yang renyah empuk di dalam dan garing di luar berkat teknik perendaman rempah tradisional',
      'Perpaduan rasa Pedas, Manis Gula Aren, dan Gurih Bawang Putih Daun Jeruk yang bikin ketagihan',
      'Kaya serat nabati dan protein kacang tolo lokal petani Pamekasan Madura',
      'Dikemas dalam standing pouch zipper aluminium foil menjaga kerenyahan hingga 6 bulan',
    ],
    composition: [
      {
        name: 'Biji Kacang Otok Pilihan',
        latinName: 'Vigna unguiculata (Kacang Tolo Madura)',
        percentage: '75%',
        functionSummary:
          'Biji kacang panjang/tolo lokal Madura yang kaya protein nabati dan renyah gurih',
      },
      {
        name: 'Bawang Putih & Daun Jeruk',
        latinName: 'Allium sativum & Citrus hystrix',
        percentage: '12%',
        functionSummary:
          'Memberikan aroma wangi segar daun jeruk purut dan taburan bawang goreng krispi',
      },
      {
        name: 'Cabai Merah & Gula Aren',
        latinName: 'Capsicum annuum & Arenga pinnata',
        percentage: '10%',
        functionSummary:
          'Balutan bumbu pedas-manis seimbang khas camilan Pamekasan',
      },
      {
        name: 'Garam Pesisir Madura',
        latinName: 'Natrium klorida',
        percentage: '3%',
        functionSummary: 'Menambah cita rasa gurih alami tanpa pengawet buatan',
      },
    ],
    dosage: [
      'Siap dinikmati langsung sebagai camilan santai, suguhan tamu, maupun lauk pendamping nasi hangat.',
      'Rapatkan kembali kunci zipper kemasan setelah dibuka agar kacang otok tetap garing.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Oleh-Oleh Camilan Khas Pamekasan Madura (Aufa Imiliyana)',
      },
      {
        label: 'Bahan Utama',
        value: 'Biji Kacang Otok (Vigna unguiculata), Bawang Putih, Cabai, Daun Jeruk',
      },
      { label: 'Karakter Rasa', value: 'Renyah Empuk, Gurih Bawang, Pedas Manis' },
      {
        label: 'Izin Edar & Halal',
        value: 'P-IRT 2153528030611-28 · Halal MUI ID3511000182973',
      },
      {
        label: 'Kemasan',
        value: 'Standing Pouch Zipper Food-Grade 250g / 500g',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pouch) & Distributor Oleh-Oleh (30 Pouch)',
      },
    ],
    variants: [
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'pouch',
        accentHex: '#D97706',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 12000,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 16000,
        formStyle: 'hampers',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-250g', label: 'Pouch 250g Pedas Manis', priceMultiplier: 1 },
      { id: 's-500g', label: 'Pouch 500g Jumbo', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-otok-1',
        author: 'Bapak Wahyu Hidayat',
        city: 'Jakarta Timur',
        rating: 5,
        date: '21 Nov 2026',
        comment:
          'Susah banget cari Otok Madura yang empuk renyah kayak gini di Jakarta. Bumbu pedas manis bawangnya meresap banget, persis oleh-oleh asli Pamekasan!',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#92400E',
      accentColor: '#F59E0B',
      capColor: '#113628',
      formType: 'pouch',
      badgeLabel: 'Otok Khas Madura',
    },
  },
  {
    id: 'oleh-rengginang-lorjuk',
    slug: 'rengginang-lorjuk-super-prenduan-oleh-oleh-asli-madura',
    name: 'Rengginang Lorjuk Super Prenduan',
    subcategory: 'Oleh-Oleh Khas Pesisir Sumenep',
    category: 'Oleh-Oleh',
    isPopular: true,
    isBestSeller: true,
    price: 48000,
    originalPrice: 58000,
    stock: 65,
    rating: 5.0,
    reviewCount: 246,
    bpomNumber: 'P-IRT 2153529010482-27',
    halalNumber: 'ID3511000182961',
    customImageUrl: '/src/assets/images/rengginang_lorjuk_madura_1795442096273.jpg',
    shortDescription:
      'Oleh-oleh legendaris Asli Madura berupa rengginang ketan mekar bertabur kerang bambu (Lorjuk) utuh khas pesisir Prenduan Sumenep.',
    description:
      'Buah tangan wajib saat berkunjung ke Pulau Madura! Dibuat dari beras ketan pilihan yang dijemur di bawah sinar matahari pesisir Prenduan Sumenep, disiram kaldu laut murni dan diberi taburan Lorjuk (kerang bambu langka khas pantai Madura) di bagian tengahnya. Sudah digoreng higienis dengan minyak kelapa murni maupun tersedia kemasan siap goreng.',
    benefits: [
      'Taburan kerang Lorjuk (Solen spp.) asli pesisir Sumenep yang gurih renyah',
      'Tanpa bahan pengawet & tanpa MSG sintetis, aman untuk camilan keluarga',
      'Dikemas kedap udara anti-remuk dengan bubble-shield siap kirim ke seluruh Indonesia',
      'Oleh-oleh khas Madura paling dicari wisatawan, cocok untuk buah tangan kantor & keluarga',
    ],
    composition: [
      {
        name: 'Kerang Bambu Lorjuk',
        latinName: 'Solen regularis (Pesisir Madura)',
        percentage: '30%',
        functionSummary:
          'Sumber protein laut alami dengan cita rasa umami gurih khas selat Madura',
      },
      {
        name: 'Beras Ketan Super',
        latinName: 'Oryza sativa var. glutinosa',
        percentage: '55%',
        functionSummary:
          'Menghasilkan tekstur rengginang yang mekar sempurna dan renyah tidak keras',
      },
      {
        name: 'Bawang Putih & Rempah',
        latinName: 'Allium sativum & Coriandrum sativum',
        percentage: '10%',
        functionSummary:
          'Bumbu rempah tradisional penambah aroma harum khas dapur keraton',
      },
      {
        name: 'Garam Kristal Madura',
        latinName: 'Natrium klorida Pesisir Kalianget',
        percentage: '5%',
        functionSummary:
          'Garam laut murni asli Pulau Garam Madura yang gurih alami',
      },
    ],
    dosage: [
      'Siap disantap langsung sebagai camilan keluarga atau pendamping minum teh/kopi hangat.',
      'Tutup rapat kembali zipper kemasan aluminium foil setelah dibuka agar kerenyahan terjaga hingga 3 bulan.',
      'Untuk paket oleh-oleh luar kota, tersedia kemasan Box Hampers VIP anti-pecah.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Oleh-Oleh Kuliner Khas Pesisir Sumenep Madura',
      },
      {
        label: 'Bahan Utama',
        value: 'Kerang Lorjuk (Solen regularis), Beras Ketan Super, Garam Kalianget',
      },
      { label: 'Asal Produksi', value: 'Prenduan, Sumenep, Pulau Madura' },
      {
        label: 'Izin Edar & Halal',
        value: 'P-IRT 2153529010482-27 · Halal MUI ID3511000182961',
      },
      {
        label: 'Daya Tahan Simpan',
        value: '6 Bulan dalam kemasan tersegel kedap udara',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor Oleh-Oleh (30 Pcs)',
      },
    ],
    variants: [
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 12000,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 18000,
        formStyle: 'hampers',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-250g', label: 'Pouch 250g (Matang)', priceMultiplier: 1 },
      { id: 's-500g', label: 'Box 500g Jumbo', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-oleh-1',
        author: 'Ibu Dewi Sartika',
        city: 'Jakarta Pusat',
        rating: 5,
        date: '21 Nov 2026',
        comment:
          'Kangen banget sama rengginang lorjuk waktu dinas ke Sumenep. Pesan di Asli Madura sampai Jakarta utuh nggak ada yang remuk, lorjuknya banyak dan gurih pol!',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#854D0E',
      accentColor: '#F59E0B',
      capColor: '#113628',
      formType: 'pouch',
      badgeLabel: 'Oleh-Oleh #1',
    },
  },
  {
    id: 'souvenir-batik-sekar-jagad',
    slug: 'batik-tulis-sekar-jagad-madura-souvenir-asli-madura-aufa-imiliyana',
    name: 'Batik Tulis Sekar Jagad Madura',
    subcategory: 'Souvenir Wastra Keraton · Aufa Imiliyana',
    category: 'Souvenir',
    isPopular: true,
    isBestSeller: true,
    price: 195000,
    originalPrice: 235000,
    stock: 21,
    rating: 5.0,
    reviewCount: 164,
    bpomNumber: 'Sertifikat Kriya Batik Tulis #SJ-9901',
    halalNumber: 'Pewarna Alam & Katun Primisima',
    customImageUrl: '/src/assets/images/batik_sekar_jagad_1795442094895.jpg',
    shortDescription:
      'Wastra Batik Tulis Sekar Jagad khas Madura dengan motif peta kepulauan bunga berpadu isen-isen pesisir berwarna merah soga, emas, dan hijau zamrud dalam box souvenir.',
    description:
      'Batik Tulis Sekar Jagad Madura (kurasi Aufa Imiliyana) merupakan salah satu mahakarya motif klasik paling prestisius di Pulau Madura. Nama "Sekar Jagad" berasal dari kata "Kar" (peta) dan "Jagad" (dunia) serta "Sekar" (bunga), melambangkan keindahan keberagaman dan keharmonisan semesta. Berbeda dari Sekar Jagad Jawa yang cenderung kalem, Sekar Jagad Madura memiliki karakter garis tegas, berani, dengan perpaduan warna merah soga mengkudu, biru indigo, hijau zamrud, dan keemasan serta ragam isen-isen bunga pesisir. Dikemas mewah dalam Collector Gift Box berlapis beludru.',
    benefits: [
      '100% Batik Tulis Canting Tangan (Hand-Drawn) asli pengrajin Madura di atas kain Katun Primisima Keraton Grade AAA',
      'Filosofi luhur motif Sekar Jagad (Keindahan & Harmoni Semesta) sangat berkesan untuk kado pejabat, kolega VIP, atau busana resmi',
      'Warna tegas, tajam, dan tahan lama dengan sentuhan soga alami yang semakin berkilau setelah dicuci',
      'Sudah termasuk Hardbox Souvenir Eksklusif, Kartu Filosofi Motif Sekar Jagad, dan Sachet Rempah Wangi',
    ],
    composition: [
      {
        name: 'Kain Katun Primisima Keraton',
        latinName: 'Gossypium hirsutum Grade AAA (230x110cm)',
        percentage: '75%',
        functionSummary:
          'Tenunan kapas rapat yang sangat halus, jatuh elegan, dan sejuk saat dikenakan sebagai kemeja, kebaya, atau kain lilit',
      },
      {
        name: 'Malam Lebah & Pewarna Soga Madura',
        latinName: 'Cera alba, Morinda citrifolia & Indigofera',
        percentage: '18%',
        functionSummary:
          'Menghasilkan goresan isen-isen Sekar Jagad yang tajam dan warna merah-emas-zamrud khas pesisir Madura',
      },
      {
        name: 'Collector Box & Rempah Cendana',
        latinName: 'Kemasan Souvenir VIP Asli Madura',
        percentage: '7%',
        functionSummary:
          'Kotak hadiah hardbox hijau zamrud berhias foil emas siap diberikan sebagai cendera mata',
      },
    ],
    dosage: [
      'Dapat langsung dijahit menjadi kemeja pria lengan panjang/pendek, blus wanita, dress, maupun dipakai sebagai kain bawahan/selendang resmi.',
      'Cuci lembut menggunakan tangan dan lerak/shampoo bayi, lalu angin-anginkan di tempat teduh.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Souvenir Batik Tulis Asli Madura (Koleksi Aufa Imiliyana)',
      },
      {
        label: 'Nama & Filosofi Motif',
        value: 'Sekar Jagad Madura (Peta Keindahan Bunga & Harmoni Kepulauan)',
      },
      { label: 'Ukuran & Bahan', value: '230 cm x 110 cm · Katun Primisima Grade AAA' },
      {
        label: 'Sertifikasi Kriya',
        value: '100% Batik Tulis Canting Tangan #SJ-9901',
      },
      {
        label: 'Kelengkapan Souvenir',
        value: 'Kain Batik Tulis + Hardbox VIP + Sertifikat Filosofi + Rempah Wangi',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra Souvenir (10 Box) & Distributor (30 Box)',
      },
    ],
    variants: [
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 0,
        formStyle: 'batik',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 25000,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: -15000,
        formStyle: 'batik',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-kain', label: 'Kain Penuh (230x110cm) + Box', priceMultiplier: 1 },
      { id: 's-couple', label: 'Set Sarimbit Couple (2 Kain)', priceMultiplier: 1.9 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-sekar-1',
        author: 'Ibu Dra. Ratna Ningrum',
        city: 'Jakarta Selatan',
        rating: 5,
        date: '22 Nov 2026',
        comment:
          'Motif Sekar Jagad Madura dari koleksi Aufa Imiliyana ini luar biasa detail isen-isennya! Warnanya tegas mewah, sudah termasuk box hijau emas buat kado atasan.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#7F1D1D',
      accentColor: '#C89B3C',
      capColor: '#113628',
      formType: 'batik',
      badgeLabel: 'Sekar Jagad Asli',
    },
  },
  {
    id: 'souvenir-batik-pamekasan',
    slug: 'batik-tulis-motif-khas-pamekasan-mo-ramo-sekar-matahari-aufa-imiliyana',
    name: "Batik Tulis Khas Pamekasan (Mo'-Ramo')",
    subcategory: 'Souvenir Batik Klampar Pamekasan · Aufa Imiliyana',
    category: 'Souvenir',
    isPopular: true,
    isBestSeller: true,
    price: 185000,
    originalPrice: 225000,
    stock: 26,
    rating: 4.9,
    reviewCount: 149,
    bpomNumber: 'Sertifikat Sentra Batik Klampar Pamekasan #PMK-412',
    halalNumber: 'Kriya Tulis Asli Pamekasan',
    customImageUrl: '/src/assets/images/batik_motif_pamekasan_1795442096234.jpg',
    shortDescription:
      "Batik Tulis asli Desa Klampar Pamekasan dengan motif ikonik Mo'-Ramo' (Akar Rimpang Herbal) & Sekar Matahari koleksi Aufa Imiliyana dalam kemasan souvenir.",
    description:
      "Hasil riset budaya langsung dari sentra kerajinan batik Desa Klampar & Pasar 17 Agustus Pamekasan (kurasi Aufa Imiliyana). Mengangkat motif pusaka khas Pamekasan yaitu 'Mo'-Ramo'' (sulur akar dan rimpang tanaman jamu Madura yang melambangkan sumber kehidupan & penyembuhan) berpadu ornamen 'Sekar Matahari' dan kupu-kupu pesisir. Dikerjakan 100% secara batik tulis tangan dengan kontras warna merah cabai, kuning keemasan, dan hitam/indigo yang gagah.",
    benefits: [
      "Motif otentik khas Kabupaten Pamekasan (Mo'-Ramo' & Sekar Matahari) karya pembatik wanita Desa Klampar",
      'Kain katun halus berkualitas tinggi yang adem, menyerap keringat, dan menampilkan detail canting bolak-balik (tembus dua sisi)',
      'Sangat cocok dijadikan souvenir kunjungan kerja, seragam eksekutif, maupun koleksi wastra Nusantara',
      'Dikemas rapi dalam Box Souvenir Asli Madura lengkap dengan penjelasan filosofi motif Pamekasan',
    ],
    composition: [
      {
        name: 'Katun Primisima Klampar',
        latinName: 'Gossypium hirsutum Halus (225x105cm)',
        percentage: '75%',
        functionSummary:
          'Kain katun pilihan sentra batik Klampar Pamekasan yang lembut dan tahan puluhan tahun',
      },
      {
        name: "Goresan Canting Motif Mo'-Ramo'",
        latinName: 'Batik Tulis Dua Sisi (Tembus Belakang)',
        percentage: '18%',
        functionSummary:
          'Motif sulur rimpang herbal dan bunga matahari simbol vitalitas masyarakat Pamekasan Madura',
      },
      {
        name: 'Box Souvenir & Kartu Filosofi',
        latinName: 'Kemasan Eksklusif Aufa Imiliyana x Asli Madura',
        percentage: '7%',
        functionSummary:
          'Kemasan eksklusif siap kirim sebagai buah tangan khas Pamekasan',
      },
    ],
    dosage: [
      'Cukup untuk dijahit menjadi 1 potong kemeja pria lengan panjang ukuran hingga XXL atau 1 set blus/rok wanita.',
      'Hindari pemutih pakaian dan jemur di tempat teduh agar ketajaman warna soga Pamekasan selalu terjaga.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Souvenir Batik Tulis Khas Pamekasan (Koleksi Aufa Imiliyana)',
      },
      {
        label: 'Sentra Pengrajin',
        value: 'Desa Klampar, Kabupaten Pamekasan, Pulau Madura',
      },
      {
        label: 'Motif Utama',
        value: "Mo'-Ramo' (Rimpang Jamu), Sekar Matahari & Isen Pesisir",
      },
      {
        label: 'Ukuran Kain',
        value: '225 cm x 105 cm (Batik Tulis Tembus 2 Sisi)',
      },
      {
        label: 'Kelengkapan Box',
        value: 'Kain Batik Tulis + Box Souvenir + Kartu Filosofi Pamekasan',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Box) & Distributor Seragam/Souvenir (30 Box)',
      },
    ],
    variants: [
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 0,
        formStyle: 'batik',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 20000,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: -15000,
        formStyle: 'batik',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-kain', label: 'Kain Penuh (225x105cm) + Box', priceMultiplier: 1 },
      { id: 's-couple', label: 'Paket Couple (2 Kain)', priceMultiplier: 1.9 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-pmk-1',
        author: 'Bapak Dr. Hendrianto, S.E.',
        city: 'Surabaya',
        rating: 5,
        date: '21 Nov 2026',
        comment:
          "Motif Mo'-Ramo' khas Pamekasan ini unik sekali karena terinspirasi dari akar rimpang jamu Madura. Dijahit jadi kemeja batik tulis kelihatan gagah dan eksklusif.",
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#991B1B',
      accentColor: '#F59E0B',
      capColor: '#113628',
      formType: 'batik',
      badgeLabel: 'Batik Pamekasan',
    },
  },
  {
    id: 'souvenir-royal-hampers',
    slug: 'royal-hampers-keraton-sumenep-oleh-oleh-dan-souvenir-asli-madura',
    name: 'Royal Hampers Keraton Sumenep',
    subcategory: 'Parsel VIP Jamu, Oleh-Oleh & Souvenir',
    category: 'Souvenir',
    isPopular: true,
    isBestSeller: true,
    price: 225000,
    originalPrice: 275000,
    stock: 24,
    rating: 5.0,
    reviewCount: 138,
    bpomNumber: 'POM TR 213348901 & P-IRT Resmi',
    halalNumber: 'ID3511000182962',
    customImageUrl: '/src/assets/images/royal_hampers_madura_1795442094073.jpg',
    shortDescription:
      'Kotak kado eksklusif berisi kombinasi Jamu Keraton, Oleh-Oleh Kripik Tette, Rengginang Lorjuk, Petis Madura, dan Souvenir Batik Tulis Madura.',
    description:
      'Persembahan buah tangan paling berkelas dari Pulau Madura. Royal Hampers Keraton Sumenep memadukan produk kebugaran terbaik (Kunyit Asam Sirih & Jahe Merah Madu Hutan), kuliner oleh-oleh autentik (Kripik Tette, Rengginang Lorjuk & Petis Udang/Tuna), serta Souvenir Syal/Pouch Batik Tulis Sekar Jagad dalam kotak hardbox hijau zamrud berlapis pita emas dan kartu ucapan custom.',
    benefits: [
      'Solusi lengkap 3-in-1: Jamu Keraton + Oleh-Oleh Khas + Souvenir Budaya Asli Madura',
      'Dikemas dalam Hardbox Emboss Emas Keraton Sumenep lengkap dengan kartu ucapan VIP',
      'Sangat diminati untuk kado relasi bisnis, hampers hari raya, oleh-oleh instansi, dan keluarga',
      'Seluruh produk di dalamnya 100% resmi BPOM TR, P-IRT, dan bersertifikat Halal MUI',
    ],
    composition: [
      {
        name: 'Jamu Eliksir Keraton (2 Botol)',
        latinName: 'Curcuma longa & Zingiber officinale',
        percentage: '35%',
        functionSummary:
          'Kunyit Asam Sirih Segar & Jahe Merah Madu Hutan penjaga imunitas',
      },
      {
        name: 'Oleh-Oleh Tette, Lorjuk & Petis',
        latinName: 'Manihot esculenta, Solen regularis & Penaeus sp.',
        percentage: '35%',
        functionSummary:
          'Kripik Tette, Rengginang Lorjuk Super & Petis Udang/Tuna khas pesisir Madura',
      },
      {
        name: 'Souvenir Batik Tulis Madura',
        latinName: 'Wastra Batik Sekar Jagad / Pamekasan',
        percentage: '20%',
        functionSummary:
          'Syal / Pouch Batik Tulis pewarna alami karya pengrajin lokal Madura',
      },
      {
        name: 'Hardbox Emboss & Kartu VIP',
        latinName: 'Kemasan Eksklusif Asli Madura',
        percentage: '10%',
        functionSummary:
          'Kotak kado kokoh dengan pita satin emas dan kartu ucapan personal',
      },
    ],
    dosage: [
      'Tulis pesan kartu ucapan custom Anda pada kolom alamat/catatan saat melakukan checkout.',
      'Cocok dikirim langsung ke alamat kerabat, kolega kantor, atau klien VIP di seluruh Indonesia.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Souvenir & Hampers Eksklusif Asli Madura',
      },
      {
        label: 'Isi Paket Hampers',
        value: '2 Jamu Keraton + 2 Oleh-Oleh Khas + 1 Souvenir Batik + Kartu VIP',
      },
      { label: 'Kemasan Luar', value: 'Emerald Hardbox Gold Foil + Pita Satin' },
      {
        label: 'Legalitas Isi',
        value: 'Terdaftar BPOM TR, P-IRT & Halal MUI',
      },
      {
        label: 'Kustomisasi',
        value: 'Gratis Kartu Ucapan Personal / Logo Instansi',
      },
      {
        label: 'Paket Korporat/Mitra',
        value: 'Tersedia Paket Mitra (10 Box) & Korporat Distributor (30 Box)',
      },
    ],
    variants: [
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 0,
        formStyle: 'hampers',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 15000,
        formStyle: 'batik',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: -20000,
        formStyle: 'hampers',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-single', label: '1 Box Royal VIP', priceMultiplier: 1 },
      { id: 's-couple', label: '2 Box Couple VIP', priceMultiplier: 1.9 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.6 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-souvenir-1',
        author: 'Bapak Irfan Hakim, M.M.',
        city: 'Surabaya',
        rating: 5,
        date: '20 Nov 2026',
        comment:
          'Pesan 10 box Paket Mitra untuk bingkisan tamu kementerian dari Jakarta. Semua memuji karena isinya lengkap ada jamu keraton, camilan lorjuk, dan souvenir batik tulisnya mewah sekali!',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#113628',
      accentColor: '#C89B3C',
      capColor: '#164A36',
      formType: 'hampers',
      badgeLabel: 'Hampers VIP',
    },
  },
  {
    id: 'jamu-sehat-lelaki',
    slug: 'sehat-lelaki-stamina-pria-madura',
    name: 'Sehat Lelaki Stamina Madura',
    subcategory: 'Vitalitas & Stamina Pria',
    category: 'Stamina',
    isPopular: true,
    isBestSeller: true,
    price: 75000,
    originalPrice: 90000,
    stock: 28,
    rating: 4.9,
    reviewCount: 152,
    bpomNumber: 'POM TR 223119842',
    halalNumber: 'ID3511000182942',
    customImageUrl: '/src/assets/images/jamu_sehat_lelaki_1795442092890.jpg',
    shortDescription:
      'Sinergi Jahe Merah, Pasak Bumi, dan Kapulaga Madura untuk membantu memelihara stamina pria dewasa.',
    description:
      'Ramuan vitalitas pria khas pesisir Madura yang memadukan hangatnya Jahe Merah, akar Pasak Bumi, Kapulaga, dan Madu Hutan. Dirancang untuk membantu memelihara stamina harian, meredakan kelelahan otot setelah bekerja keras, dan menjaga kebugaran fisik secara berkelanjutan.',
    benefits: [
      'Membantu memelihara stamina dan daya tahan fisik pria dewasa',
      'Membantu menghangatkan tubuh serta melancarkan sirkulasi kebugaran',
      'Membantu mengurangi rasa letih dan pegal pinggang akibat aktivitas padat',
      'Bebas bahan kimia obat (BKO), aman dikonsumsi rutin tanpa jantung berdebar',
    ],
    composition: [
      {
        name: 'Jahe Merah Madura',
        latinName: 'Zingiber officinale var. rubrum',
        percentage: '35%',
        functionSummary:
          'Kaya gingerol untuk membantu menghangatkan tubuh dan memelihara stamina',
      },
      {
        name: 'Temulawak Tua',
        latinName: 'Curcuma xanthorrhiza',
        percentage: '25%',
        functionSummary:
          'Membantu menjaga fungsi metabolisme dan vitalitas harian',
      },
      {
        name: 'Kapulaga & Kayu Manis',
        latinName: 'Elettaria cardamomum & Cinnamomum verum',
        percentage: '20%',
        functionSummary:
          'Rempah aromatik penghangat sirkulasi dan kebugaran alami',
      },
      {
        name: 'Madu Hutan Murni',
        latinName: 'Apis dorsata',
        percentage: '20%',
        functionSummary: 'Sumber energi alami yang mudah diserap tubuh',
      },
    ],
    dosage: [
      'Minum 2 kapsul atau 50ml jamu cair setiap sore/malam setelah makan.',
      'Untuk serbuk seduh: Campurkan dengan 150ml air panas dan 1 sendok makan madu hutan.',
      'Perbanyak minum air putih hangat untuk hasil kebugaran optimal.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Membantu memelihara stamina & vitalitas pria',
      },
      {
        label: 'Bahan Aktif',
        value: 'Zingiber officinale var. rubrum, Curcuma xanthorrhiza',
      },
      {
        label: 'Jaminan Keamanan',
        value: '100% Bebas Bahan Kimia Obat (Non-BKO)',
      },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 223119842 · Halal MUI ID3511000182942',
      },
      {
        label: 'Anjuran Konsumsi',
        value: '1-2 kali sehari setelah makan malam',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 0,
        formStyle: 'bottle',
        accentHex: '#113628',
      },
      {
        id: 'v-kapsul',
        name: 'Kapsul',
        priceDelta: -5000,
        formStyle: 'jar',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-serbuk',
        name: 'Serbuk Seduh',
        priceDelta: -10000,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
    ],
    sizes: [
      { id: 's-250', label: '250ml', priceMultiplier: 1 },
      { id: 's-500', label: '500ml', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Bapak Hendra Wijaya',
        city: 'Jakarta Selatan',
        rating: 5,
        date: '16 Nov 2026',
        comment:
          'Rasanya hangat mantap di tenggorokan dan perut. Yang paling saya suka tidak bikin kepala pusing karena murni rempah asli Madura.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#113628',
      accentColor: '#C89B3C',
      capColor: '#1E293B',
      formType: 'bottle',
      badgeLabel: 'Stamina Prima',
    },
  },
  {
    id: 'souvenir-batik-gentongan',
    slug: 'souvenir-batik-tulis-gentongan-tanjungbumi-asli-madura',
    name: 'Batik Tulis Gentongan & Box Souvenir',
    subcategory: 'Souvenir Wastra Warisan Bangkalan',
    category: 'Souvenir',
    isPopular: true,
    isBestSeller: true,
    price: 185000,
    originalPrice: 220000,
    stock: 19,
    rating: 4.9,
    reviewCount: 112,
    bpomNumber: 'Sertifikat Kriya Asli Madura #BT-8821',
    halalNumber: 'Pewarna Botani Alami Non-Sintetis',
    customImageUrl: '/src/assets/images/batik_tulis_gentongan_1795442393336.jpg',
    shortDescription:
      'Kain/Syal Souvenir Batik Tulis Tanjungbumi motif Pesisir & Serat Kayu dengan pewarna alami daun tarum dan mengkudu dalam kotak kado.',
    description:
      'Mahakarya souvenir budaya Asli Madura dari sentra pengrajin Tanjungbumi, Bangkalan. Dibatik secara tulis tangan (hand-drawn) menggunakan malam lebah murni dan pencelupan gentong gerabah dengan pewarna botani alami (Daun Tarum/Indigofera dan Akar Mengkudu/Morinda citrifolia). Dikemas eksklusif dengan aromaterapi rempah keraton di dalam Collector Box.',
    benefits: [
      '100% Batik Tulis tangan asli pengrajin Tanjungbumi Madura (bukan printing mesin)',
      'Menggunakan pewarna alami tanaman herbal yang ramah kulit dan tidak mudah pudar',
      'Dilengkapi Sachet Aromaterapi Rempah Keraton & Sertifikat Keaslian Motif di dalam box',
      'Cendera mata & souvenir premium kebanggaan Pulau Madura untuk tamu maupun koleksi pribadi',
    ],
    composition: [
      {
        name: 'Katun Primisima Keraton',
        latinName: 'Gossypium hirsutum Grade AAA',
        percentage: '70%',
        functionSummary:
          'Serat kapas halus, dingin di kulit, dan memiliki daya ikat warna alami sempurna',
      },
      {
        name: 'Pewarna Akar Mengkudu & Tarum',
        latinName: 'Morinda citrifolia & Indigofera tinctoria',
        percentage: '20%',
        functionSummary:
          'Memberikan warna merah soga marun dan biru indigo khas pesisir Madura',
      },
      {
        name: 'Aromaterapi Rempah Cendana',
        latinName: 'Santalum album & Cinnamomum',
        percentage: '10%',
        functionSummary:
          'Menjaga kain tetap harum semerbak rempah keraton saat kotak souvenir dibuka',
      },
    ],
    dosage: [
      'Cuci perlahan dengan tangan menggunakan sabun lembut (lerak) pada pencucian pertama.',
      'Jemur di tempat teduh tanpa paparan matahari terik langsung agar warna alami tetap berkilau puluhan tahun.',
    ],
    factSheet: [
      {
        label: 'Kategori Produk',
        value: 'Souvenir Budaya & Kriya Batik Tulis Asli Madura',
      },
      {
        label: 'Teknik Pembuatan',
        value: 'Batik Tulis Canting Tangan & Pewarnaan Gentong Alami',
      },
      { label: 'Asal Pengrajin', value: 'Tanjungbumi, Bangkalan, Pulau Madura' },
      {
        label: 'Sertifikasi Kriya',
        value: 'Sertifikat Keaslian Batik Tulis #BT-8821',
      },
      {
        label: 'Kelengkapan Box',
        value: 'Kain/Syal Batik + Collector Box + Sachet Rempah + Kartu Filosofi',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra Souvenir (10 Box) & Distributor (30 Box)',
      },
    ],
    variants: [
      {
        id: 'v-kado',
        name: 'Paket Kado Souvenir',
        priceDelta: 0,
        formStyle: 'batik',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 20000,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: -15000,
        formStyle: 'batik',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-syal', label: 'Syal Souvenir (180x55cm)', priceMultiplier: 1 },
      {
        id: 's-kain',
        label: 'Kain Penuh (230x110cm)',
        priceMultiplier: 1.65,
      },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-batik-1',
        author: 'dr. Clarissa Haryono',
        city: 'Bandung',
        rating: 5,
        date: '19 Nov 2026',
        comment:
          'Motif batik tulisnya hidup sekali dan pas kotaknya dibuka langsung wangi rempah keraton. Buat kado ulang tahun ibu mertua, beliau senang luar biasa!',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#7F1D1D',
      accentColor: '#C89B3C',
      capColor: '#113628',
      formType: 'batik',
      badgeLabel: 'Batik Tulis Asli',
    },
  },
  {
    id: 'jamu-galian-singset',
    slug: 'galian-singset-tradisional-madura',
    name: 'Galian Singset Tradisional',
    subcategory: 'Pelangsing & Metabolisme Alami',
    category: 'Pelangsing',
    isPopular: true,
    isBestSeller: true,
    price: 58000,
    originalPrice: 68000,
    stock: 7,
    rating: 4.8,
    reviewCount: 128,
    bpomNumber: 'POM TR 213309114',
    halalNumber: 'ID3511000182943',
    customImageUrl: '/src/assets/images/jamu_galian_singset_1795442092926.jpg',
    shortDescription:
      'Racikan Kunci Pepet, Asam Jawa, dan Daun Jati Belanda untuk membantu mengurangi lemak tubuh secara alami.',
    description:
      'Galian Singset adalah rahasia postur ramping dan kencang putri keraton Madura. Diformulasikan dari rimpang Kunci Pepet, Kunyit, dan Asam Jawa untuk membantu mengurangi lemak tubuh, melancarkan pencernaan, serta menjaga tubuh tetap kencang tanpa rasa lemas.',
    benefits: [
      'Membantu mengurangi lemak tubuh disertai olahraga dan pola makan seimbang',
      'Membantu melancarkan sistem pencernaan secara lembut tanpa mulas berlebihan',
      'Membantu menjaga kekencangan kulit dan kebugaran tubuh selama program diet',
      'Cocok untuk perawatan tubuh pasca melahirkan maupun pemeliharaan berat badan',
    ],
    composition: [
      {
        name: 'Kunci Pepet',
        latinName: 'Kaempferia rotunda',
        percentage: '35%',
        functionSummary:
          'Membantu menyegarkan metabolisme dan menjaga kekencangan tubuh',
      },
      {
        name: 'Asam Jawa',
        latinName: 'Tamarindus indica',
        percentage: '25%',
        functionSummary:
          'Membantu melancarkan pencernaan dan memberikan rasa segar alami',
      },
      {
        name: 'Kunyit Murni',
        latinName: 'Curcuma longa',
        percentage: '25%',
        functionSummary:
          'Membantu proses metabolisme lemak dan menjaga kesehatan lambung',
      },
      {
        name: 'Kayu Manis',
        latinName: 'Cinnamomum verum',
        percentage: '15%',
        functionSummary:
          'Aroma hangat alami yang membantu menyeimbangkan nafsu makan',
      },
    ],
    dosage: [
      'Minum 2 kapsul 30 menit sebelum makan siang dan makan malam dengan segelas air hangat.',
      'Imbangi dengan konsumsi air putih minimal 2 liter sehari dan jalan kaki 20 menit.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Membantu mengurangi lemak tubuh & menjaga postur ideal',
      },
      {
        label: 'Bahan Aktif',
        value: 'Kaempferia rotunda, Tamarindus indica, Curcuma longa',
      },
      { label: 'Efek Samping', value: 'Tidak memicu diare akut atau dehidrasi' },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 213309114 · Halal MUI ID3511000182943',
      },
      { label: 'Anjuran Konsumsi', value: '2 x 2 kapsul sebelum makan' },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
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
        priceDelta: -4000,
        formStyle: 'pouch',
        accentHex: '#5CC489',
      },
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 4000,
        formStyle: 'elixir',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-30', label: 'Isi 30', priceMultiplier: 1 },
      { id: 's-60', label: 'Isi 60', priceMultiplier: 1.75 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.4 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'drg. Amelia Putri',
        city: 'Malang',
        rating: 5,
        date: '11 Nov 2026',
        comment:
          'Pencernaan jadi sangat teratur setiap pagi tanpa rasa melilit. Lingkar pinggang berkurang 3 cm setelah rutin sebulan sambil jalan pagi.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#1E5E43',
      accentColor: '#5CC489',
      capColor: '#113628',
      formType: 'jar',
      badgeLabel: 'Singset Alami',
    },
  },
  {
    id: 'jamu-kunyit-sirih',
    slug: 'kunyit-asam-sirih-segar-madura',
    name: 'Kunyit Asam Sirih Segar',
    subcategory: 'Minuman Herbal Harian Wanita',
    category: 'Kewanitaan',
    isPopular: true,
    isBestSeller: false,
    price: 38000,
    originalPrice: 45000,
    stock: 64,
    rating: 4.9,
    reviewCount: 210,
    bpomNumber: 'POM TR 226041189',
    halalNumber: 'ID3511000182944',
    customImageUrl: '/src/assets/images/jamu_kunyit_sirih_1795442093213.jpg',
    shortDescription:
      'Seduhan segar Kunyit Induk, Asam Jawa, dan Daun Sirih untuk membantu melancarkan haid dan menyegarkan badan.',
    description:
      'Minuman herbal segar siap minum dengan perpaduan Kunyit Induk kuning keemasan, Asam Jawa, Daun Sirih, dan pemanis alami gula aren bersama Madu Hutan. Sangat nikmat diminum dingin maupun hangat untuk membantu meredakan nyeri haid dan menjaga kesegaran bau badan.',
    benefits: [
      'Membantu menyegarkan tubuh dan mengurangi bau badan dari dalam',
      'Secara tradisional membantu melancarkan dan meredakan rasa nyeri saat haid',
      'Kaya antioksidan kurkumin alami untuk membantu mencerahkan rona kulit sehat',
      'Rasa asam-manis rempah yang segar, disukai remaja hingga dewasa',
    ],
    composition: [
      {
        name: 'Kunyit Induk Segar',
        latinName: 'Curcuma longa',
        percentage: '40%',
        functionSummary:
          'Sumber antioksidan kurkuminoid alami untuk kesegaran tubuh',
      },
      {
        name: 'Asam Jawa Murni',
        latinName: 'Tamarindus indica',
        percentage: '25%',
        functionSummary: 'Memberikan kesegaran alami dan membantu pencernaan',
      },
      {
        name: 'Daun Sirih',
        latinName: 'Piper betle',
        percentage: '20%',
        functionSummary:
          'Membantu menjaga keharuman alami tubuh dan kesehatan kewanitaan',
      },
      {
        name: 'Madu Hutan',
        latinName: 'Apis dorsata',
        percentage: '15%',
        functionSummary:
          'Pemanis alami bernutrisi tinggi dengan indeks glikemik bersahabat',
      },
    ],
    dosage: [
      'Kocok botol perlahan sebelum diminum. Nikmat disajikan dingin atau hangat 100-150ml per hari.',
      'Simpan di lemari pendingin setelah segel dibuka.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Membantu menyegarkan badan & kenyamanan siklus haid',
      },
      {
        label: 'Bahan Aktif',
        value: 'Curcuma longa, Tamarindus indica, Piper betle',
      },
      {
        label: 'Rasa & Tekstur',
        value: 'Segar asam-manis alami tanpa pemanis buatan',
      },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 226041189 · Halal MUI ID3511000182944',
      },
      { label: 'Anjuran Konsumsi', value: '100ml - 150ml setiap hari' },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 0,
        formStyle: 'elixir',
        accentHex: '#D97706',
      },
      {
        id: 'v-serbuk',
        name: 'Serbuk Seduh',
        priceDelta: -3000,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-kapsul',
        name: 'Kapsul',
        priceDelta: 5000,
        formStyle: 'jar',
        accentHex: '#2E8B57',
      },
    ],
    sizes: [
      { id: 's-250', label: '250ml', priceMultiplier: 1 },
      { id: 's-500', label: '500ml', priceMultiplier: 1.75 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Nadia Safitri',
        city: 'Sidoarjo',
        rating: 5,
        date: '18 Nov 2026',
        comment:
          'Enak banget diminum dingin siang-siang! Pas hari pertama haid perut biasanya kram, minum ini hangat-hangat langsung jauh lebih nyaman.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#B45309',
      accentColor: '#F59E0B',
      capColor: '#113628',
      formType: 'elixir',
      badgeLabel: 'Segar Alami',
    },
  },
  {
    id: 'jamu-pegal-linu',
    slug: 'pegal-linu-asam-urat-herbal-madura',
    name: 'Pegal Linu & Sendi Herbal',
    subcategory: 'Pereda Pegal & Nyeri Otot',
    category: 'Pegal Linu',
    isPopular: true,
    isBestSeller: true,
    price: 52000,
    originalPrice: 62000,
    stock: 6,
    rating: 4.9,
    reviewCount: 167,
    bpomNumber: 'POM TR 213377210',
    halalNumber: 'ID3511000182945',
    customImageUrl: '/src/assets/images/jamu_pegal_linu_1795442093427.jpg',
    shortDescription:
      'Kombinasi Kencur, Jahe Merah, dan Temulawak untuk secara tradisional membantu meredakan pegal linu dan nyeri sendi.',
    description:
      'Dirancang khusus bagi pekerja aktif, lansia, maupun olahragawan. Racikan Kencur Keraton, Jahe Merah, Temulawak, dan Kayu Manis bekerja sinergis secara tradisional membantu meredakan pegal linu, kaku pundak, dan menjaga kenyamanan persendian.',
    benefits: [
      'Secara tradisional membantu meredakan pegal linu dan nyeri sendi ringan',
      'Membantu memberikan efek hangat relaksasi agar tidur malam lebih nyenyak',
      'Membantu menyegarkan badan setelah perjalanan jauh atau aktivitas fisik berat',
      'Aman di lambung berkat kandungan Temulawak dan Madu Hutan',
    ],
    composition: [
      {
        name: 'Kencur Pilihan',
        latinName: 'Kaempferia galanga',
        percentage: '35%',
        functionSummary:
          'Secara tradisional membantu meredakan pegal otot dan ketegangan tubuh',
      },
      {
        name: 'Jahe Merah',
        latinName: 'Zingiber officinale var. rubrum',
        percentage: '30%',
        functionSummary:
          'Memberikan sensasi hangat alami pada persendian dan otot',
      },
      {
        name: 'Temulawak',
        latinName: 'Curcuma xanthorrhiza',
        percentage: '20%',
        functionSummary:
          'Membantu menjaga kebugaran hati dan metabolisme tubuh',
      },
      {
        name: 'Kayu Manis & Kapulaga',
        latinName: 'Cinnamomum verum & Elettaria cardamomum',
        percentage: '15%',
        functionSummary:
          'Menghangatkan peredaran tubuh dan memberi aroma menenangkan',
      },
    ],
    dosage: [
      'Minum 2 kapsul atau 1 sachet seduhan hangat sebelum tidur malam.',
      'Dapat dikonsumsi setelah makan pagi bila badan terasa kaku.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Secara tradisional membantu meredakan pegal linu & nyeri sendi',
      },
      {
        label: 'Bahan Aktif',
        value: 'Kaempferia galanga, Zingiber officinale var. rubrum',
      },
      { label: 'Waktu Terbaik', value: 'Malam hari sebelum beristirahat' },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 213377210 · Halal MUI ID3511000182945',
      },
      { label: 'Anjuran Konsumsi', value: '2 kapsul setelah makan malam' },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
      {
        id: 'v-serbuk',
        name: 'Serbuk Seduh',
        priceDelta: 0,
        formStyle: 'pouch',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-kapsul',
        name: 'Kapsul',
        priceDelta: 3000,
        formStyle: 'jar',
        accentHex: '#113628',
      },
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 6000,
        formStyle: 'bottle',
        accentHex: '#C89B3C',
      },
    ],
    sizes: [
      { id: 's-30', label: 'Isi 30', priceMultiplier: 1 },
      { id: 's-250', label: '250ml', priceMultiplier: 1.15 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.4 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-6',
        author: 'Pak Bambang Sudibyo',
        city: 'Bangkalan, Madura',
        rating: 5,
        date: '15 Nov 2026',
        comment:
          'Habis nyetir Surabaya-Sumenep pulang pergi biasanya punggung kaku. Minum seduhan ini hangat-hangat sebelum tidur, besok paginya enteng sekali.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#274E3B',
      accentColor: '#C89B3C',
      capColor: '#78350F',
      formType: 'pouch',
      badgeLabel: 'Bebas Pegal',
    },
  },
  {
    id: 'jamu-jahe-merah-madu',
    slug: 'jahe-merah-madu-hutan-imunitas',
    name: 'Jahe Merah Madu Hutan',
    subcategory: 'Penjaga Imunitas & Pernapasan',
    category: 'Imunitas',
    isPopular: true,
    isBestSeller: false,
    price: 45000,
    originalPrice: 54000,
    stock: 39,
    rating: 4.9,
    reviewCount: 141,
    bpomNumber: 'POM TR 222004812',
    halalNumber: 'ID3511000182946',
    customImageUrl: '/src/assets/images/jamu_jahe_merah_1795442094115.jpg',
    shortDescription:
      'Sari Jahe Merah Madura berpadu Madu Hutan Sumbawa & Temulawak untuk membantu memelihara daya tahan tubuh.',
    description:
      'Perpaduan hangatnya Jahe Merah organik yang ditanam di tanah kapur Madura dengan Madu Hutan murni, Temulawak, dan Kapulaga. Membantu memelihara daya tahan tubuh di musim pancaroba, melegakan tenggorokan, serta menghangatkan perut.',
    benefits: [
      'Membantu memelihara daya tahan tubuh (imunitas) keluarga setiap hari',
      'Membantu menghangatkan tubuh dan melegakan tenggorokan saat cuaca dingin',
      'Membantu meredakan perut kembung dan masuk angin ringan',
      'Diperkaya Madu Hutan asli tanpa tambahan gula pasir rafinasi',
    ],
    composition: [
      {
        name: 'Jahe Merah Pilihan',
        latinName: 'Zingiber officinale var. rubrum',
        percentage: '40%',
        functionSummary:
          'Menghangatkan tubuh dan membantu memelihara daya tahan alami',
      },
      {
        name: 'Madu Hutan Liar',
        latinName: 'Apis dorsata',
        percentage: '30%',
        functionSummary: 'Menutrisi tubuh dan melembutkan tenggorokan',
      },
      {
        name: 'Temulawak',
        latinName: 'Curcuma xanthorrhiza',
        percentage: '20%',
        functionSummary:
          'Membantu menjaga nafsu makan dan kesehatan fungsi hati',
      },
      {
        name: 'Kapulaga & Kayu Manis',
        latinName: 'Elettaria cardamomum & Cinnamomum verum',
        percentage: '10%',
        functionSummary: 'Rempah aromatik pelega pernapasan',
      },
    ],
    dosage: [
      'Tuangkan 2 sendok makan (30ml) ke dalam cangkir air hangat, atau minum langsung.',
      'Konsumsi 1-2 kali sehari pagi dan malam.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Membantu memelihara daya tahan tubuh & melegakan tenggorokan',
      },
      {
        label: 'Bahan Aktif',
        value:
          'Zingiber officinale var. rubrum, Apis dorsata, Curcuma xanthorrhiza',
      },
      {
        label: 'Pemanis',
        value: '100% Madu Hutan Murni (Tanpa Gula Rafinasi)',
      },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 222004812 · Halal MUI ID3511000182946',
      },
      { label: 'Anjuran Konsumsi', value: '1-2 kali sehari @ 30ml' },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 0,
        formStyle: 'bottle',
        accentHex: '#B45309',
      },
      {
        id: 'v-serbuk',
        name: 'Serbuk Seduh',
        priceDelta: -5000,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-kapsul',
        name: 'Kapsul',
        priceDelta: 2000,
        formStyle: 'jar',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-250', label: '250ml', priceMultiplier: 1 },
      { id: 's-500', label: '500ml', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-7',
        author: 'Dimas Prasetyo',
        city: 'Yogyakarta',
        rating: 5,
        date: '12 Nov 2026',
        comment:
          'Selalu sedia di meja kerja. Kalau mulai meriang karena kehujanan, seduh Jahe Merah Madu ini langsung keringatan sehat.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#7C2D12',
      accentColor: '#F59E0B',
      capColor: '#C89B3C',
      formType: 'bottle',
      badgeLabel: 'Imun Kuat',
    },
  },
  {
    id: 'jamu-subur-kandungan',
    slug: 'subur-kandungan-alami-madura',
    name: 'Subur Kandungan Alami',
    subcategory: 'Nutrisi Persiapan Kehamilan',
    category: 'Kewanitaan',
    isPopular: false,
    isBestSeller: false,
    price: 82000,
    originalPrice: 95000,
    stock: 22,
    rating: 4.9,
    reviewCount: 94,
    bpomNumber: 'POM TR 213391005',
    halalNumber: 'ID3511000182947',
    customImageUrl: '/src/assets/images/jamu_subur_kandungan_1795442393732.jpg',
    shortDescription:
      'Ramuan Temulawak, Kunyit, Kecambah Pilihan & Kapulaga untuk membantu memelihara kesehatan rahim.',
    description:
      'Formula tradisional Madura yang dirancang lembut untuk wanita yang sedang merencanakan kehamilan. Mengandung rimpang Kunyit, Temulawak, Kapulaga, dan Kayu Manis untuk membantu memelihara keteraturan siklus bulanan dan kebugaran reproduksi wanita.',
    benefits: [
      'Membantu memelihara kesehatan organ kewanitaan dan keteraturan siklus bulanan',
      'Membantu menghangatkan rahim dan meningkatkan kebugaran calon ibu',
      'Diolah dari bahan botani pilihan berkualitas tinggi',
      'Dapat dikombinasikan dengan paket Sehat Lelaki untuk program suami-istri',
    ],
    composition: [
      {
        name: 'Kunyit Pilihan',
        latinName: 'Curcuma longa',
        percentage: '35%',
        functionSummary: 'Membantu menjaga kesehatan siklus bulanan wanita',
      },
      {
        name: 'Temulawak',
        latinName: 'Curcuma xanthorrhiza',
        percentage: '30%',
        functionSummary: 'Membantu penyerapan nutrisi dan stamina tubuh',
      },
      {
        name: 'Kapulaga',
        latinName: 'Elettaria cardamomum',
        percentage: '20%',
        functionSummary: 'Rempah penghangat dan penyeimbang alami',
      },
      {
        name: 'Kayu Manis',
        latinName: 'Cinnamomum verum',
        percentage: '15%',
        functionSummary: 'Membantu sirkulasi hangat di area perut bawah',
      },
    ],
    dosage: [
      'Konsumsi 2 kali sehari @ 2 kapsul setelah makan pagi dan malam.',
      'Hentikan konsumsi apabila sudah terkonfirmasi positif hamil.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Membantu memelihara kebugaran reproduksi & keteraturan siklus',
      },
      {
        label: 'Bahan Aktif',
        value: 'Curcuma longa, Curcuma xanthorrhiza, Elettaria cardamomum',
      },
      {
        label: 'Target Pengguna',
        value: 'Wanita dewasa dalam program persiapan kehamilan',
      },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 213391005 · Halal MUI ID3511000182947',
      },
      {
        label: 'Anjuran Konsumsi',
        value: '2 x 2 kapsul sehari setelah makan',
      },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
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
        priceDelta: -6000,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 6000,
        formStyle: 'bottle',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-30', label: 'Isi 30', priceMultiplier: 1 },
      { id: 's-60', label: 'Isi 60', priceMultiplier: 1.8 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.4 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-8',
        author: 'Ibu Farah & Suami',
        city: 'Bandung',
        rating: 5,
        date: '05 Nov 2026',
        comment:
          'Siklus haid saya jadi jauh lebih teratur 28 hari dan badan terasa hangat. Pelayanan konsultasinya juga sangat sabar menjelaskan aturan minumnya.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#113628',
      accentColor: '#5CC489',
      capColor: '#C89B3C',
      formType: 'jar',
      badgeLabel: 'Harmoni Bunda',
    },
  },
  {
    id: 'jamu-beras-kencur-keraton',
    slug: 'beras-kencur-rempah-keraton-madura',
    name: 'Beras Kencur Rempah Keraton',
    subcategory: 'Penyegar Stamina & Nafsu Makan',
    category: 'Imunitas',
    isPopular: true,
    isBestSeller: false,
    price: 35000,
    originalPrice: 42000,
    stock: 51,
    rating: 4.8,
    reviewCount: 119,
    bpomNumber: 'POM TR 226089311',
    halalNumber: 'ID3511000182948',
    customImageUrl: '/src/assets/images/jamu_beras_kencur_1795442094763.jpg',
    shortDescription:
      'Racikan lembut Beras Organik sangrai, Kencur wangi, Jahe Merah, dan Asam Jawa untuk kebugaran keluarga.',
    description:
      'Minuman tradisional Beras Kencur dengan sentuhan rempah khas Keraton Sumenep. Menggunakan Kencur tua beraroma tajam, Beras putih pilihan yang disangrai perlahan, Jahe Merah, dan Madu Hutan untuk membantu menyegarkan tubuh dan memelihara daya tahan.',
    benefits: [
      'Membantu menyegarkan badan yang lelah setelah beraktivitas seharian',
      'Secara tradisional membantu memelihara nafsu makan dan kenyamanan lambung',
      'Teksturnya lembut, harum kencur asli tanpa endapan kasar',
      'Cocok dinikmati seluruh anggota keluarga di pagi atau sore hari',
    ],
    composition: [
      {
        name: 'Kencur Wangi Madura',
        latinName: 'Kaempferia galanga',
        percentage: '45%',
        functionSummary:
          'Aroma khas penyegar tubuh dan pereda lelah otot ringan',
      },
      {
        name: 'Jahe Merah',
        latinName: 'Zingiber officinale var. rubrum',
        percentage: '20%',
        functionSummary: 'Memberikan sentuhan hangat di tenggorokan dan perut',
      },
      {
        name: 'Asam Jawa & Gula Aren',
        latinName: 'Tamarindus indica',
        percentage: '20%',
        functionSummary: 'Menyeimbangkan cita rasa gurih-manis khas keraton',
      },
      {
        name: 'Madu Hutan',
        latinName: 'Apis dorsata',
        percentage: '15%',
        functionSummary: 'Menambah nutrisi alami untuk kebugaran harian',
      },
    ],
    dosage: [
      'Kocok sebelum diminum. Nikmat disajikan dingin 150ml atau dihangatkan sebentar.',
      'Untuk varian serbuk: Seduh dengan 150ml air hangat, aduk rata.',
    ],
    factSheet: [
      {
        label: 'Manfaat Utama',
        value: 'Membantu menyegarkan tubuh & memelihara stamina harian',
      },
      {
        label: 'Bahan Aktif',
        value: 'Kaempferia galanga, Zingiber officinale var. rubrum',
      },
      {
        label: 'Karakter Rasa',
        value: 'Harum kencur lembut, manis-hangat seimbang',
      },
      {
        label: 'Izin Edar & Halal',
        value: 'POM TR 226089311 · Halal MUI ID3511000182948',
      },
      { label: 'Anjuran Konsumsi', value: '1-2 botol/gelas per hari' },
      {
        label: 'Paket Kemitraan',
        value: 'Tersedia Paket Mitra (10 Pcs) & Distributor (30 Pcs)',
      },
    ],
    variants: [
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 0,
        formStyle: 'elixir',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-serbuk',
        name: 'Serbuk Seduh',
        priceDelta: -3000,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-kapsul',
        name: 'Kapsul',
        priceDelta: 5000,
        formStyle: 'jar',
        accentHex: '#113628',
      },
    ],
    sizes: [
      { id: 's-250', label: '250ml', priceMultiplier: 1 },
      { id: 's-500', label: '500ml', priceMultiplier: 1.75 },
      { id: 's-paket', label: 'Paket Hemat (3 Pcs)', priceMultiplier: 2.5 },
      { id: 's-mitra', label: 'Paket Mitra (10 Pcs)', priceMultiplier: 7.5 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (30 Pcs)',
        priceMultiplier: 19.5,
      },
    ],
    reviews: [
      {
        id: 'rev-9',
        author: 'Keluarga Budi Santoso',
        city: 'Semarang',
        rating: 5,
        date: '17 Nov 2026',
        comment:
          'Anak-anak dan orang tua di rumah suka semua. Kencurnya terasa asli wangi banget, bukan rasa esens buatan.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#1F513B',
      accentColor: '#EAB308',
      capColor: '#113628',
      formType: 'elixir',
      badgeLabel: 'Warisan Keraton',
    },
  },
  // =========================================================================
  // 3 PRODUK KHUSUS PAKET MITRA & PARTAI JAMU KERATON ASLI MADURA
  // =========================================================================
  {
    id: 'mitra-jamu-kewanitaan-partai',
    slug: 'paket-mitra-jamu-kewanitaan-terlaris-20-pcs',
    name: 'Paket Mitra Jamu Kewanitaan Terlaris (20 Pcs Mix)',
    subcategory: 'Paket Mitra & Partai · Empot-Empot, Kunyit Asam & Galian Singset',
    category: 'Paket Mitra',
    wholesaleGroup: 'jamu',
    isPopular: true,
    isBestSeller: true,
    price: 780000,
    originalPrice: 1180000,
    stock: 25,
    rating: 4.9,
    reviewCount: 74,
    bpomNumber: 'POM TR 213348901',
    halalNumber: 'ID3511000182941',
    customImageUrl:
      '/src/assets/images/paket_mitra_jamu_kewanitaan_1796962670884.jpg',
    shortDescription:
      'Paket usaha reseller berisi 20 pcs jamu kewanitaan paling cepat laku (Empot-Empot Super, Kunyit Asam Sirih & Galian Singset) dengan margin profit tinggi hingga 34%.',
    description:
      'Dirancang khusus untuk mitra reseller, pemilik toko herbal, dan pebisnis online yang mengincar produk repeat order tertinggi di segmen perawatan wanita. Berisi 8 pcs Empot-Empot Super Madura, 6 pcs Kunyit Asam Sirih Segar, dan 6 pcs Galian Singset Tradisional, lengkap dengan brosur panduan edukasi konsumen dan kemasan segel higienis standar CPOTB.',
    benefits: [
      'Harga grosir mitra ~Rp 39.000/pcs dengan estimasi margin jual eceran 30%–45%',
      'Komposisi varian terlaris dengan tingkat pembelian ulang bulanan sangat tinggi',
      'Seluruh item berizin edar resmi BPOM TR & bersertifikat Halal MUI',
      'Dilengkapi packing kardus tebal aman kirim via J&T Cargo / JNE Trucking se-Indonesia',
    ],
    composition: [
      {
        name: 'Empot-Empot Super (8 Pcs)',
        latinName: 'Quercus infectoria & Kaempferia rotunda',
        percentage: '40%',
        functionSummary:
          'Varian utama perawatan kewanitaan khas keraton Sumenep paling dicari pasar',
      },
      {
        name: 'Kunyit Asam Sirih (6 Pcs)',
        latinName: 'Curcuma longa & Piper betle',
        percentage: '30%',
        functionSummary:
          'Minuman harian favorit wanita untuk membantu menyegarkan tubuh dan siklus bulanan',
      },
      {
        name: 'Galian Singset Tradisional (6 Pcs)',
        latinName: 'Guazuma ulmifolia & Curcuma xanthorrhiza',
        percentage: '30%',
        functionSummary:
          'Ramuan herbal pilihan untuk membantu menjaga kebugaran dan postur ideal secara alami',
      },
    ],
    dosage: [
      'Simpan stok di tempat kering, sejuk, dan terhindar dari paparan sinar matahari langsung.',
      'Masa simpan produk hingga 18 bulan dalam kemasan segel utuh.',
      'Cocok dijual kembali secara satuan maupun paket bundling perawatan wanita bulanan.',
    ],
    factSheet: [
      { label: 'Isi Paket', value: '20 Pcs Mix (8 Empot-Empot, 6 Kunyit Asam, 6 Galian)' },
      { label: 'Potensi Margin', value: 'Hemat 34% dari harga eceran · Profit reseller tinggi' },
      { label: 'Asal Kirim', value: 'Kecamatan Pamekasan, Madura (69315)' },
      { label: 'Legalitas', value: 'BPOM TR Resmi & Halal MUI ID3511000182941' },
      { label: 'Rekomendasi Kurir', value: 'J&T Cargo / JNE Trucking (JTR) hemat ongkir' },
    ],
    variants: [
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
        priceDelta: -40000,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
    ],
    sizes: [
      { id: 's-mitra', label: 'Paket Mitra (20 Pcs)', priceMultiplier: 1 },
      { id: 's-partai', label: 'Paket Partai (40 Pcs)', priceMultiplier: 1.9 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (100 Pcs)',
        priceMultiplier: 4.5,
      },
    ],
    reviews: [
      {
        id: 'rev-mitra-1',
        author: 'Hj. Sulastri Herbal',
        city: 'Sidoarjo',
        rating: 5,
        date: '02 Des 2026',
        comment:
          'Ambil 2 paket mitra minggu lalu sudah habis terjual di toko dan grup WA ibu-ibu. Kemasan elegan bikin pembeli langsung percaya.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#113628',
      accentColor: '#5CC489',
      capColor: '#C89B3C',
      formType: 'jar',
      badgeLabel: 'Paket Mitra',
    },
  },
  {
    id: 'mitra-jamu-stamina-partai',
    slug: 'paket-partai-jamu-stamina-pegal-linu-30-pcs',
    name: 'Paket Partai Jamu Stamina & Pegal Linu (30 Pcs)',
    subcategory: 'Paket Partai Grosir · Sehat Lelaki, Pegal Linu & Jahe Merah',
    category: 'Paket Mitra',
    wholesaleGroup: 'jamu',
    isPopular: true,
    isBestSeller: true,
    price: 1150000,
    originalPrice: 1750000,
    stock: 20,
    rating: 4.9,
    reviewCount: 62,
    bpomNumber: 'POM TR 213351204',
    halalNumber: 'ID3511000182942',
    customImageUrl:
      '/src/assets/images/paket_partai_jamu_stamina_1796962671444.jpg',
    shortDescription:
      'Paket grosir partai 30 pcs kombinasi Sehat Lelaki Stamina, Pegal Linu Sendi Herbal & Jahe Merah Madu Hutan untuk agen, apotek herbal, dan reseller aktif.',
    description:
      'Bundling partai besar yang paling diminati pelanggan pekerja aktif, sopir lintas kota, hingga komunitas olahraga. Berisi 10 pcs Sehat Lelaki Stamina Madura, 10 pcs Pegal Linu & Sendi Herbal, serta 10 pcs Jahe Merah Madu Hutan. Setiap botol dan jar disegel rapi dengan harga grosir khusus partai agar mitra cepat balik modal.',
    benefits: [
      'Berisi 30 pcs produk stamina & kebugaran pria/keluarga dengan perputaran stok cepat',
      'Hemat Rp 600.000 dibanding pembelian satuan eceran',
      'Racikan Jahe Merah, Pasak Bumi & Temulawak asli Pulau Madura tanpa BKO',
      'Siap dikirim via kargo darat/udara dengan bubble wrap & sekat kardus kokoh',
    ],
    composition: [
      {
        name: 'Sehat Lelaki Stamina (10 Pcs)',
        latinName: 'Eurycoma longifolia & Zingiber officinale var. rubrum',
        percentage: '34%',
        functionSummary:
          'Secara tradisional membantu memelihara stamina dan vitalitas pria dewasa',
      },
      {
        name: 'Pegal Linu & Sendi Herbal (10 Pcs)',
        latinName: 'Curcuma xanthorrhiza & Zingiber zerumbet',
        percentage: '33%',
        functionSummary:
          'Membantu meredakan pegal linu dan rasa letih setelah aktivitas fisik padat',
      },
      {
        name: 'Jahe Merah Madu Hutan (10 Pcs)',
        latinName: 'Zingiber officinale var. rubrum & Mel depuratum',
        percentage: '33%',
        functionSummary:
          'Membantu menghangatkan badan dan memelihara daya tahan tubuh harian',
      },
    ],
    dosage: [
      'Cocok untuk display toko herbal, depot jamu modern, agen reseller, maupun koperasi kantor.',
      'Dapat dicampur permintaan proporsi varian melalui catatan pesanan saat checkout.',
    ],
    factSheet: [
      { label: 'Isi Paket', value: '30 Pcs Mix (10 Sehat Lelaki, 10 Pegal Linu, 10 Jahe Merah)' },
      { label: 'Estimasi Berat', value: '± 6 kg (hemat menggunakan J&T Cargo / JTR)' },
      { label: 'Asal Kirim', value: 'Kecamatan Pamekasan, Madura (69315)' },
      { label: 'Legalitas', value: 'BPOM TR Resmi & Halal MUI' },
      { label: 'Dukungan Mitra', value: 'Bebas pakai foto katalog resmi Asli Madura' },
    ],
    variants: [
      {
        id: 'v-kapsul',
        name: 'Kapsul',
        priceDelta: 0,
        formStyle: 'bottle',
        accentHex: '#113628',
      },
      {
        id: 'v-cair',
        name: 'Cair Siap Minum',
        priceDelta: 65000,
        formStyle: 'elixir',
        accentHex: '#C89B3C',
      },
    ],
    sizes: [
      { id: 's-mitra', label: 'Paket Mitra (30 Pcs)', priceMultiplier: 1 },
      { id: 's-partai', label: 'Paket Partai (60 Pcs)', priceMultiplier: 1.9 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (120 Pcs)',
        priceMultiplier: 3.6,
      },
    ],
    reviews: [
      {
        id: 'rev-mitra-2',
        author: 'Toko Herbal Barokah',
        city: 'Malang',
        rating: 5,
        date: '04 Des 2026',
        comment:
          'Sudah repeat order ketiga kali untuk paket 30 pcs ini. Jahe Merah dan Pegal Linu paling cepat habis, pengiriman J&T Cargo aman mulus.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#174835',
      accentColor: '#C89B3C',
      capColor: '#113628',
      formType: 'bottle',
      badgeLabel: 'Paket Partai',
    },
  },
  {
    id: 'mitra-jamu-komplit-distributor',
    slug: 'paket-partai-distributor-jamu-keraton-komplit-50-pcs',
    name: 'Paket Partai Distributor Jamu Komplit (50 Pcs)',
    subcategory: 'Paket Partai Besar · 7 Varian Jamu Terlaris + Siap Jual',
    category: 'Paket Mitra',
    wholesaleGroup: 'jamu',
    isPopular: true,
    isBestSeller: false,
    price: 1790000,
    originalPrice: 2750000,
    stock: 15,
    rating: 5.0,
    reviewCount: 41,
    bpomNumber: 'POM TR 213348901',
    halalNumber: 'ID3511000182941',
    customImageUrl:
      '/src/assets/images/paket_distributor_jamu_komplit_1796962674543.jpg',
    shortDescription:
      'Paket partai besar distributor 50 pcs mencakup seluruh 7 lini jamu unggulan Asli Madura dengan diskon grosir maksimal 35% dan siap buka keagenan daerah.',
    description:
      'Solusi stok terlengkap untuk Distributor Kota, pemilik outlet oleh-oleh/herbal, dan dropshipper profesional. Memuat 50 pcs campuran merata dari Empot-Empot Super, Sehat Lelaki, Pegal Linu, Galian Singset, Kunyit Asam Sirih, Jahe Merah Madu Hutan, dan Beras Kencur Keraton. Dilengkapi kartu panduan stok dan materi promosi digital.',
    benefits: [
      'Diskon partai terbesar hingga 35% langsung dari pusat produksi Madura',
      'Mencakup seluruh 7 kategori kebutuhan keluarga sehingga semua segmen pembeli terlayani',
      'Kualitas racikan seragam, bersih, dan terverifikasi BPOM TR serta Halal MUI',
      'Prioritas pengiriman kargo cepat & konsultasi pasokan berkala dengan tim admin',
    ],
    composition: [
      {
        name: 'Seri Kewanitaan & Pelangsing (20 Pcs)',
        latinName: 'Quercus infectoria, Curcuma longa & Guazuma ulmifolia',
        percentage: '40%',
        functionSummary:
          'Empot-Empot Super, Kunyit Asam Sirih & Galian Singset favorit ibu rumah tangga',
      },
      {
        name: 'Seri Stamina & Pegal Linu (16 Pcs)',
        latinName: 'Eurycoma longifolia & Curcuma xanthorrhiza',
        percentage: '32%',
        functionSummary:
          'Sehat Lelaki Stamina & Pegal Linu untuk menjaga kebugaran pekerja aktif',
      },
      {
        name: 'Seri Imunitas Keluarga (14 Pcs)',
        latinName: 'Zingiber officinale var. rubrum & Kaempferia galanga',
        percentage: '28%',
        functionSummary:
          'Jahe Merah Madu Hutan & Beras Kencur Keraton cocok untuk seluruh usia dewasa',
      },
    ],
    dosage: [
      'Ideal sebagai stok pembuka outlet agen resmi maupun stok bulanan distributor regional.',
      'Tersedia opsi penyesuaian komposisi 7 varian lewat catatan checkout.',
    ],
    factSheet: [
      { label: 'Total Isi', value: '50 Pcs Komplit (7 Varian Best-Seller)' },
      { label: 'Diskon Partai', value: 'Hemat Rp 960.000 (35% di bawah harga normal)' },
      { label: 'Asal Kirim', value: 'Kecamatan Pamekasan, Madura (69315)' },
      { label: 'Legalitas', value: 'BPOM TR & Halal MUI Lengkap' },
      { label: 'Kargo Rekomendasi', value: 'J&T Cargo (Kargo) / JNE Trucking (JTR)' },
    ],
    variants: [
      {
        id: 'v-kapsul',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 150000,
        formStyle: 'hampers',
        accentHex: '#C89B3C',
      },
    ],
    sizes: [
      { id: 's-mitra', label: 'Paket Mitra (50 Pcs)', priceMultiplier: 1 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (100 Pcs)',
        priceMultiplier: 1.9,
      },
    ],
    reviews: [
      {
        id: 'rev-mitra-3',
        author: 'CV Sumber Sehat Nusantara',
        city: 'Jakarta Timur',
        rating: 5,
        date: '06 Des 2026',
        comment:
          'Paket 50 pcs komplit sangat memudahkan kami mengisi rak 2 cabang toko herbal. Semua varian lengkap dan perputarannya stabil tiap minggu.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#113628',
      accentColor: '#C89B3C',
      capColor: '#2E8B57',
      formType: 'hampers',
      badgeLabel: 'Distributor 50 Pcs',
    },
  },
  // =========================================================================
  // 3 PRODUK KHUSUS PAKET MITRA/PARTAI OLEH-OLEH & SOUVENIR POTENSI TINGGI
  // =========================================================================
  {
    id: 'mitra-oleholeh-camilan-partai',
    slug: 'paket-mitra-camilan-khas-madura-24-pouch-mix',
    name: 'Paket Mitra Camilan Khas Madura (24 Pouch Mix)',
    subcategory: 'Paket Mitra Oleh-Oleh · Kripik Tette, Kacang Otok & Rengginang Lorjuk',
    category: 'Paket Mitra',
    wholesaleGroup: 'oleholeh-souvenir',
    isPopular: true,
    isBestSeller: true,
    price: 645000,
    originalPrice: 980000,
    stock: 32,
    rating: 4.9,
    reviewCount: 89,
    bpomNumber: 'P-IRT 2153528010412-26',
    halalNumber: 'ID3511000249108',
    customImageUrl:
      '/src/assets/images/paket_mitra_oleholeh_camilan_1796962675052.jpg',
    shortDescription:
      'Paket usaha camilan khas Madura paling laris berisi 24 pouch standing zipper (Kripik Tette, Rengginang Lorjuk & Kacang Otok) dengan daya tahan lama dan margin tinggi.',
    description:
      'Tiga primadona oleh-oleh Pulau Madura dalam satu paket grosir siap jual! Berisi 8 pouch Kripik Tette Singkong Mentega renyah + sambal petis, 8 pouch Rengginang Lorjuk Super Prenduan, dan 8 pouch Kacang Otok Gurih Pedas Manis khas Pamekasan. Sangat potensial untuk reseller snack rumahan, kedai kopi, pusat oleh-oleh, hingga stok parsel hari raya.',
    benefits: [
      'Modal rata-rata ~Rp 26.800/pouch, mudah dijual eceran Rp 36.000–Rp 48.000/pouch',
      'Kemasan standing pouch kraft zipper rapi, kedap udara, dan renyah tahan 4–6 bulan',
      'Diproduksi fresh tiap minggu dari sentra Pamekasan & Prenduan Sumenep',
      'Peminat sangat luas di seluruh Indonesia, repeat order cepat untuk camilan keluarga',
    ],
    composition: [
      {
        name: 'Kripik Tette Singkong Mentega (8 Pouch)',
        latinName: 'Manihot esculenta pilihan Pamekasan',
        percentage: '34%',
        functionSummary:
          'Singkong ditumbuk tipis tradisional hingga super renyah, lengkap bumbu petis khas',
      },
      {
        name: 'Rengginang Lorjuk Super (8 Pouch)',
        latinName: 'Oryza sativa glutinosa & Solen spp.',
        percentage: '33%',
        functionSummary:
          'Ketan gurih bertabur kerang bambu (lorjuk) asli pesisir Prenduan Sumenep',
      },
      {
        name: 'Kacang Otok Pedas Manis (8 Pouch)',
        latinName: 'Vigna unguiculata bumbu rempah',
        percentage: '33%',
        functionSummary:
          'Kacang tunggak sangrai renyah dengan balutan bumbu gurih manis khas Madura',
      },
    ],
    dosage: [
      'Tutup rapat kembali zipper pouch setelah dibuka agar kerenyahan tetap terjaga.',
      'Cocok dijual satuan, bundling 3 rasa oleh-oleh, atau isian hampers keluarga.',
    ],
    factSheet: [
      { label: 'Isi Paket', value: '24 Pouch Mix (8 Kripik Tette, 8 Rengginang Lorjuk, 8 Otok)' },
      { label: 'Hemat Partai', value: 'Diskon 34% dari harga satuan eceran' },
      { label: 'Izin Edar', value: 'P-IRT Resmi & Halal MUI ID3511000249108' },
      { label: 'Daya Tahan', value: '4 – 6 Bulan dalam kemasan zipper tersegel' },
      { label: 'Asal Kirim', value: 'Kecamatan Pamekasan, Madura (69315)' },
    ],
    variants: [
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'pouch',
        accentHex: '#C89B3C',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 95000,
        formStyle: 'hampers',
        accentHex: '#2E8B57',
      },
    ],
    sizes: [
      { id: 's-mitra', label: 'Paket Mitra (24 Pouch)', priceMultiplier: 1 },
      { id: 's-partai', label: 'Paket Partai (48 Pouch)', priceMultiplier: 1.9 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (96 Pouch)',
        priceMultiplier: 3.6,
      },
    ],
    reviews: [
      {
        id: 'rev-mitra-4',
        author: 'Dapur Oleh-Oleh Bu Yani',
        city: 'Surabaya',
        rating: 5,
        date: '05 Des 2026',
        comment:
          'Kripik Tette dan Rengginang Lorjuknya tidak pernah remuk sampai Surabaya karena dusnya tebal. Marginnya enak banget buat dijual di Shopee dan toko fisik.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#1E4D38',
      accentColor: '#D97706',
      capColor: '#113628',
      formType: 'pouch',
      badgeLabel: 'Mitra Oleh-Oleh',
    },
  },
  {
    id: 'mitra-oleholeh-petis-partai',
    slug: 'paket-partai-petis-udang-petis-tuna-madura-24-jar',
    name: 'Paket Partai Petis Udang & Ikan Tuna (24 Jar)',
    subcategory: 'Paket Partai Kuliner · 12 Petis Udang Super + 12 Petis Ikan Tuna',
    category: 'Paket Mitra',
    wholesaleGroup: 'oleholeh-souvenir',
    isPopular: true,
    isBestSeller: true,
    price: 720000,
    originalPrice: 1080000,
    stock: 28,
    rating: 4.9,
    reviewCount: 68,
    bpomNumber: 'P-IRT 2023528020519-26',
    halalNumber: 'ID3511000249115',
    customImageUrl:
      '/src/assets/images/paket_partai_petis_madura_1796962677643.jpg',
    shortDescription:
      'Paket partai 24 jar kaca segel vakum berisi 12 Petis Udang Tambak Super dan 12 Petis Ikan Tuna Pesisir Madura—produk kuliner khas dengan peminat tinggi di kota besar.',
    description:
      'Petis asli Madura terkenal dengan aroma sedap gurih tanpa amis dan tekstur kental alami dari sari udang tambak serta ikan tuna segar. Paket 24 jar ini sangat laris dipasarkan oleh reseller bumbu Nusantara, warung rujak cingur/tahu tek, usaha katering, hingga toko oleh-oleh luar pulau karena dikemas jar kaca anti bocor dan bersegel higienis.',
    benefits: [
      'Kombinasi pas 12 Petis Udang Super + 12 Petis Ikan Tuna (total 24 jar @250g)',
      'Harga modal mitra Rp 30.000/jar dengan harga pasar Rp 42.000–Rp 55.000/jar',
      'Kemasan jar kaca tutup kedap + sekat karton anti pecah aman kirim jarak jauh',
      'Tanpa pewarna buatan & tanpa pengawet kimia berbahaya, awet disimpan 8–12 bulan',
    ],
    composition: [
      {
        name: 'Petis Udang Super Madura (12 Jar)',
        latinName: 'Ekstrak kaldu udang tambak & gula aren pilihan',
        percentage: '50%',
        functionSummary:
          'Rasa gurih manis legit cocok untuk rujak buah, tahu campur, dan sambal cocolan',
      },
      {
        name: 'Petis Ikan Tuna Pesisir (12 Jar)',
        latinName: 'Sari rebusan ikan tuna segar pesisir Madura',
        percentage: '50%',
        functionSummary:
          'Gurih umami khas pesisir utara Madura, favorit untuk rujak petis & gorengan',
      },
    ],
    dosage: [
      'Gunakan sendok bersih dan kering saat mengambil petis agar tahan lama di suhu ruang atau kulkas.',
      'Sangat cocok dipasangkan dengan Kripik Tette sebagai paket bundling oleh-oleh.',
    ],
    factSheet: [
      { label: 'Isi Paket', value: '24 Jar Kaca @250g (12 Petis Udang + 12 Petis Tuna)' },
      { label: 'Hemat Partai', value: 'Hemat Rp 360.000 (33% dari harga eceran)' },
      { label: 'Izin Edar', value: 'P-IRT Resmi & Halal MUI ID3511000249115' },
      { label: 'Ketahanan', value: '8 – 12 Bulan dalam segel rapat' },
      { label: 'Asal Kirim', value: 'Kecamatan Pamekasan, Madura (69315)' },
    ],
    variants: [
      {
        id: 'v-reguler',
        name: 'Kemasan Reguler',
        priceDelta: 0,
        formStyle: 'jar',
        accentHex: '#113628',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 85000,
        formStyle: 'hampers',
        accentHex: '#C89B3C',
      },
    ],
    sizes: [
      { id: 's-mitra', label: 'Paket Mitra (24 Jar)', priceMultiplier: 1 },
      { id: 's-partai', label: 'Paket Partai (48 Jar)', priceMultiplier: 1.9 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (96 Jar)',
        priceMultiplier: 3.6,
      },
    ],
    reviews: [
      {
        id: 'rev-mitra-5',
        author: 'Warung Rujak Cak Arif',
        city: 'Jakarta Selatan',
        rating: 5,
        date: '07 Des 2026',
        comment:
          'Selain buat bahan depot rujak, sebagian kami jual lagi botolan ke pelanggan yang nanya beli petisnya di mana. Semua jar tiba utuh tanpa pecah!',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#113628',
      accentColor: '#C89B3C',
      capColor: '#2E8B57',
      formType: 'jar',
      badgeLabel: 'Partai Petis',
    },
  },
  {
    id: 'mitra-souvenir-batik-hampers-partai',
    slug: 'paket-partai-souvenir-batik-pamekasan-box-vip-10-set',
    name: 'Paket Partai Souvenir Batik Pamekasan & Box VIP (10 Set)',
    subcategory: 'Paket Mitra Souvenir & Instansi · Batik Sekar Jagad, Mo\'-Ramo\' & Box Kado',
    category: 'Paket Mitra',
    wholesaleGroup: 'oleholeh-souvenir',
    isPopular: true,
    isBestSeller: true,
    price: 1490000,
    originalPrice: 2250000,
    stock: 18,
    rating: 5.0,
    reviewCount: 53,
    bpomNumber: 'Sertifikat Wastra Pamekasan #PMK-2026',
    halalNumber: 'Kriya Asli Pengrajin Klampar & Tanjungbumi',
    customImageUrl:
      '/src/assets/images/paket_partai_souvenir_batik_1796962681673.jpg',
    shortDescription:
      'Paket partai 10 set souvenir Batik Tulis Sekar Jagad & Motif Mo\'-Ramo\' Pamekasan lengkap dengan rigid gift box hijau zamrud pita emas—primadona kado instansi, seminar & reseller butik.',
    description:
      'Koleksi souvenir kelas atas dengan nilai jual prestisius dan permintaan tinggi untuk cenderamata tamu VIP, acara dinas/korporat, seminar nasional, hantaran pernikahan, hingga reseller butik wastra Nusantara. Setiap set terdiri dari 1 lembar kain Batik Tulis Madura ukuran ±200x115 cm (campuran motif Sekar Jagad & Mo\'-Ramo\' khas Klampar Pamekasan), dikemas dalam rigid box zamrud berpita satin emas plus kartu sertifikat keaslian.',
    benefits: [
      'Harga partai Rp 149.000/set lengkap box VIP (nilai jual eceran Rp 210.000–Rp 275.000/set)',
      'Motif ikonik Sekar Jagad & Mo\'-Ramo\' warna berani tahan luntur karya pengrajin Pamekasan',
      'Gratis kustomisasi kartu ucapan instansi/acara untuk pemesanan paket partai',
      'Sangat diminati panitia event, BUMN, instansi pemerintah, dan reseller kado eksklusif',
    ],
    composition: [
      {
        name: 'Batik Tulis Sekar Jagad Madura (5 Set)',
        latinName: 'Katun primisima halus ±200x115 cm',
        percentage: '50%',
        functionSummary:
          'Motif bunga seribu simbol keindahan dan keharmonisan budaya pesisir Madura',
      },
      {
        name: 'Batik Motif Mo\'-Ramo\' Pamekasan (5 Set)',
        latinName: 'Katun primisima khas Desa Klampar Pamekasan',
        percentage: '50%',
        functionSummary:
          'Motif akar dan flora khas Pamekasan yang elegan untuk seragam maupun kado VIP',
      },
    ],
    dosage: [
      'Cuci kain batik menggunakan lerak atau deterjen lembut dan jemur di tempat teduh agar warna awet bertahun-tahun.',
      'Cantumkan teks kartu ucapan instansi/acara pada kolom catatan saat checkout.',
    ],
    factSheet: [
      { label: 'Isi Paket', value: '10 Set Kain Batik Tulis + 10 Rigid Box VIP Pita Emas' },
      { label: 'Hemat Partai', value: 'Hemat Rp 760.000 (34% dari harga satuan)' },
      { label: 'Ukuran Kain', value: '± 200 x 115 cm (Katun Primisima Halus)' },
      { label: 'Keaslian', value: 'Sertifikat Pengrajin Batik Klampar Pamekasan' },
      { label: 'Asal Kirim', value: 'Kecamatan Pamekasan, Madura (69315)' },
    ],
    variants: [
      {
        id: 'v-souvenir',
        name: 'Paket Kado Souvenir',
        priceDelta: 0,
        formStyle: 'batik',
        accentHex: '#113628',
      },
      {
        id: 'v-hampers',
        name: 'Box Hampers VIP',
        priceDelta: 120000,
        formStyle: 'hampers',
        accentHex: '#C89B3C',
      },
    ],
    sizes: [
      { id: 's-mitra', label: 'Paket Mitra (10 Set)', priceMultiplier: 1 },
      { id: 's-partai', label: 'Paket Partai (25 Set)', priceMultiplier: 2.35 },
      {
        id: 's-distributor',
        label: 'Paket Distributor (50 Set)',
        priceMultiplier: 4.4,
      },
    ],
    reviews: [
      {
        id: 'rev-mitra-6',
        author: 'Panitia Rakernas Jatim',
        city: 'Surabaya',
        rating: 5,
        date: '08 Des 2026',
        comment:
          'Pesan 2 paket (20 set) untuk cenderamata narasumber dan tamu VIP. Box hijau zamrud berpita emasnya kelihatan mewah banget, kain batiknya halus dan rapi.',
        verified: true,
      },
    ],
    visualConfig: {
      primaryColor: '#113628',
      accentColor: '#C89B3C',
      capColor: '#1E293B',
      formType: 'batik',
      badgeLabel: 'Partai Souvenir',
    },
  },
];

export const INITIAL_PRODUCTS: Product[] =
  enrichSeedProductsWithReviews(RAW_INITIAL_PRODUCTS);

export const INITIAL_ARTICLES: HerbalArticle[] = [
  {
    id: 'art-1',
    slug: 'rahasia-manjakani-dan-kunci-pepet-keraton-sumenep',
    title:
      '7 Manfaat Jamu Empot-Empot Asli Madura: Sinergi Manjakani & Kunci Pepet Keraton Sumenep',
    category: 'Warisan Kewanitaan',
    readTime: '4 menit baca',
    publishedAt: '22 November 2026',
    author: 'Tim Riset Herbal Asli Madura',
    tldr: 'Kombinasi buah Manjakani (Quercus infectoria), Kunci Pepet (Kaempferia rotunda), dan Daun Sirih (Piper betle) adalah rahasia utama Jamu Empot-Empot Asli Madura untuk membantu menjaga kesehatan area kewanitaan. Kandungan tanin dan minyak atsiri alaminya bekerja menjaga kebersihan flora alami, mengurangi lendir berlebih, serta memelihara keharmonisan rumah tangga secara higienis.',
    content: [
      'Pencarian mengenai "manfaat jamu empot-empot Madura asli" terus meningkat di Google karena banyak wanita modern mencari solusi perawatan kewanitaan yang alami, terdaftar BPOM, dan bebas bahan kimia sintetis.',
      'Di lingkungan Keraton Sumenep Madura, perpaduan buah Manjakani (Quercus infectoria) dengan rimpang Kunci Pepet (Kaempferia rotunda) telah diwariskan turun-temurun. Secara fitokimia, Manjakani kaya senyawa tanin dan asam galat yang bersifat astringen alami untuk membantu menjaga elastisitas serta kebersihan jaringan mukosa.',
      'Sementara itu, Kunci Pepet dan Daun Sirih (Piper betle) menyumbangkan senyawa kavikol dan flavonoid yang secara tradisional membantu meredakan bau kurang sedap, mengurangi keputihan fisiologis berlebih, serta menjaga tubuh wanita tetap segar sepanjang hari.',
    ],
    keyHerbs: [
      {
        name: 'Manjakani',
        latin: 'Quercus infectoria',
        role: 'Kaya tanin astringen alami untuk membantu menjaga elastisitas kewanitaan',
      },
      {
        name: 'Kunci Pepet',
        latin: 'Kaempferia rotunda',
        role: 'Rimpang aromatik penyegar tubuh dan penyeimbang lendir fisiologis',
      },
      {
        name: 'Daun Sirih',
        latin: 'Piper betle',
        role: 'Antiseptik botani penjaga kebersihan dan kesegaran alami',
      },
    ],
    relatedProductIds: ['jamu-empot-super', 'jamu-kunyit-sirih'],
  },
  {
    id: 'art-2',
    slug: 'rekomendasi-oleh-oleh-asli-madura-paling-laris-rengginang-lorjuk-petis-tuna',
    title:
      '10 Oleh-Oleh Asli Madura Paling Laris & Tahan Lama: Rengginang Lorjuk Prenduan hingga Sambal Petis Tuna',
    category: 'Oleh-Oleh Khas Madura',
    readTime: '4 menit baca',
    publishedAt: '21 November 2026',
    author: 'Tim Kuliner & Budaya Asli Madura',
    tldr: 'Oleh-oleh khas Madura yang paling diburu wisatawan adalah Rengginang Lorjuk Super Prenduan (bertabur kerang bambu Solen regularis), Sambal Petis Ikan Tuna Keraton yang gurih tanpa amis, serta paket minuman herbal Kunyit Asam & Jahe Merah. Seluruhnya dikemas kedap udara tahan hingga 6 bulan dan siap dikirim aman ke seluruh Indonesia.',
    content: [
      'Pulau Madura tidak hanya masyhur akan racikan jamu keratonnya, tetapi juga kekayaan kuliner pesisir yang unik dan tidak ditemukan di daerah lain. Salah satu primadona utamanya adalah Lorjuk (Solen regularis), kerang bambu kecil yang hanya hidup di pantai berlumpur pasir pesisir Sumenep dan Pamekasan.',
      'Ketika dipadukan di atas Rengginang Ketan Super yang dijemur di bawah terik matahari Prenduan, Lorjuk memberikan cita rasa umami laut yang luar biasa renyah. Pasangan wajibnya adalah Sambal Petis Ikan Tuna Keraton—petis berwarna merah kecokelatan yang dibuat dari sari kaldu ikan tuna segar dan bawang goreng rempah.',
      'Kini wisatawan maupun perantau tidak perlu repot membawa kardus besar di perjalanan: Asli Madura mengemas seluruh oleh-oleh khas ini dalam kemasan double-seal anti-remuk maupun Royal Hampers VIP yang siap dikirim langsung ke rumah atau kantor Anda.',
    ],
    keyHerbs: [
      {
        name: 'Kerang Bambu Lorjuk',
        latin: 'Solen regularis',
        role: 'Boga bahari endemik pesisir Madura yang kaya protein dan gurih alami',
      },
      {
        name: 'Sari Kaldu Ikan Tuna',
        latin: 'Thunnus albacares',
        role: 'Bahan baku petis merah khas Madura yang gurih umami tanpa bau amis',
      },
      {
        name: 'Garam Kristal Kalianget',
        latin: 'Natrium klorida Pesisir',
        role: 'Garam laut murni kebanggaan Pulau Garam Madura',
      },
    ],
    relatedProductIds: [
      'oleh-rengginang-lorjuk',
      'oleh-petis-tuna',
      'souvenir-royal-hampers',
    ],
  },
  {
    id: 'art-3',
    slug: 'filosofi-souvenir-batik-tulis-gentongan-tanjungbumi-dan-royal-hampers-keraton',
    title:
      'Keistimewaan Souvenir Batik Tulis Gentongan Tanjungbumi & Royal Hampers Keraton Sumenep',
    category: 'Souvenir & Budaya',
    readTime: '5 menit baca',
    publishedAt: '20 November 2026',
    author: 'Kurator Kriya & Wastra Asli Madura',
    tldr: 'Batik Tulis Tanjungbumi dari Bangkalan Madura terkenal dengan keberanian warna merah mengkudu (Morinda citrifolia) dan biru tarum (Indigofera tinctoria) yang direndam di dalam gentong gerabah. Dipadukan dalam Royal Hampers Keraton Sumenep bersama Jamu Keraton dan Oleh-Oleh Lorjuk, paket ini menjadi souvenir VIP paling berkesan untuk relasi maupun keluarga.',
    content: [
      'Mencari souvenir asli Madura yang memiliki nilai seni tinggi sekaligus filosofi mendalam? Jawabannya ada pada Batik Tulis Tanjungbumi dan paket Royal Hampers Keraton Sumenep.',
      'Berbeda dengan batik cetak pabrik, setiap helai kain dan syal souvenir di Asli Madura dilukis tangan menggunakan canting oleh pengrajin wanita pesisir Tanjungbumi. Warna merah marun dan biru tuanya berasal dari ekstraksi botani akar mengkudu serta daun tarum yang ramah lingkungan.',
      'Untuk kebutuhan bingkisan korporat, kado pernikahan, atau buah tangan pejabat/kolega, Royal Hampers Keraton Sumenep menyatukan Souvenir Batik Tulis, Jamu Eliksir Keraton, dan Oleh-Oleh Rengginang Lorjuk dalam satu kotak hardbox hijau zamrud berlapis emas.',
    ],
    keyHerbs: [
      {
        name: 'Akar Mengkudu Pewarna',
        latin: 'Morinda citrifolia',
        role: 'Menghasilkan pigmen merah soga tajam khas batik pesisir Tanjungbumi',
      },
      {
        name: 'Daun Tarum Indigo',
        latin: 'Indigofera tinctoria',
        role: 'Pewarna biru tua alami dalam proses perendaman gentong gerabah',
      },
      {
        name: 'Rempah Cendana & Kayu Manis',
        latin: 'Santalum album & Cinnamomum',
        role: 'Pengharum alami di dalam kotak kolektor souvenir batik Asli Madura',
      },
    ],
    relatedProductIds: [
      'souvenir-batik-gentongan',
      'souvenir-royal-hampers',
      'jamu-empot-super',
    ],
  },
  {
    id: 'art-4',
    slug: 'keunggulan-jahe-merah-dan-kencur-tanah-kapur-madura',
    title:
      'Mengapa Rimpang Jahe Merah & Kencur dari Tanah Kapur Madura Lebih Hangat & Berkhasiat?',
    category: 'Fitokimia Rimpang',
    readTime: '5 menit baca',
    publishedAt: '19 November 2026',
    author: 'Apt. Hendrawan Trunojoyo, S.Farm.',
    tldr: 'Karakter tanah kapur kering dan paparan sinar matahari intens di Pulau Madura memicu tanaman rimpang seperti Jahe Merah (Zingiber officinale var. rubrum) dan Kencur (Kaempferia galanga) memproduksi konsentrasi minyak atsiri, gingerol, serta etil p-metoksisinamat yang jauh lebih pekat. Hal ini menjadikan racikan Asli Madura lebih hangat dan efektif membantu memelihara stamina serta meredakan pegal linu.',
    content: [
      'Banyak penikmat herbal bertanya-tanya mengapa jamu racikan asli Madura memiliki cita rasa hangat yang lebih mantap dan aroma rempah yang jauh lebih tajam dibandingkan rimpang dari dataran basah.',
      'Rahasianya terletak pada agroklimat Pulau Madura. Struktur tanah mediteran berkapur dengan drainase cepat membuat rimpang tidak menyimpan terlalu banyak air bebas, melainkan memadatkan metabolit sekunder seperti gingerol dan shogaol pada Jahe Merah (Zingiber officinale var. rubrum).',
      'Ketika dipadukan dengan Kencur tua (Kaempferia galanga), Temulawak (Curcuma xanthorrhiza), serta Madu Hutan (Apis dorsata), ekstrak yang dihasilkan mampu memberikan efek hangat yang bertahan lama untuk membantu meredakan pegal linu dan memelihara stamina harian tanpa membebani lambung.',
    ],
    keyHerbs: [
      {
        name: 'Jahe Merah',
        latin: 'Zingiber officinale var. rubrum',
        role: 'Mengandung gingerol pekat untuk menghangatkan tubuh dan memelihara stamina',
      },
      {
        name: 'Kencur',
        latin: 'Kaempferia galanga',
        role: 'Secara tradisional membantu meredakan ketegangan otot dan pegal linu',
      },
      {
        name: 'Temulawak',
        latin: 'Curcuma xanthorrhiza',
        role: 'Membantu menjaga kebugaran metabolisme dan fungsi hati',
      },
    ],
    relatedProductIds: [
      'jamu-sehat-lelaki',
      'jamu-pegal-linu',
      'jamu-jahe-merah-madu',
    ],
  },
  {
    id: 'art-5',
    slug: 'panduan-aman-minum-jamu-galian-singset-modern',
    title:
      'Cara Minum Jamu Galian Singset Agar Cepat Langsing Alami Tanpa Mulas & Lemas',
    category: 'Diet & Metabolisme',
    readTime: '4 menit baca',
    publishedAt: '17 November 2026',
    author: 'Tim Riset Herbal Asli Madura',
    tldr: 'Jamu Galian Singset autentik Madura bekerja bukan sebagai pencahar keras yang menguras cairan tubuh, melainkan melalui sinergi Kunci Pepet (Kaempferia rotunda), Kunyit (Curcuma longa), dan Asam Jawa (Tamarindus indica) untuk membantu metabolisme lemak dan menjaga kekencangan tubuh. Konsumsi 30 menit sebelum makan disertai air putih hangat memberikan hasil ideal yang aman.',
    content: [
      'Salah satu kesalahpahaman terbesar tentang jamu pelangsing adalah anggapan bahwa produk tersebut harus membuat perut mulas berkali-kali. Dalam filosofi Asli Madura, kata "Singset" berarti padat, kencang, dan bugar—bukan lemas akibat dehidrasi.',
      'Formula Galian Singset Tradisional kami mengandalkan Kunci Pepet (Kaempferia rotunda) dan Kunyit (Curcuma longa) yang membantu mengoptimalkan pencernaan lemak, didukung Asam Jawa (Tamarindus indica) serta Kayu Manis (Cinnamomum verum) untuk memberikan rasa nyaman di perut.',
      'Untuk hasil terbaik, konsumsilah 2 kapsul 30 menit sebelum makan siang dan makan malam dengan segelas air hangat, kurangi gula rafinasi, dan imbangi jalan cepat 20 menit setiap pagi.',
    ],
    keyHerbs: [
      {
        name: 'Kunyit',
        latin: 'Curcuma longa',
        role: 'Kurkuminoid alami pendukung metabolisme lemak dan pelindung lambung',
      },
      {
        name: 'Asam Jawa',
        latin: 'Tamarindus indica',
        role: 'Membantu melancarkan pencernaan secara alami dan menyegarkan',
      },
      {
        name: 'Kayu Manis',
        latin: 'Cinnamomum verum',
        role: 'Membantu menjaga keseimbangan energi dan aroma hangat',
      },
    ],
    relatedProductIds: ['jamu-galian-singset', 'jamu-kunyit-sirih'],
  },
  {
    id: 'art-6',
    slug: 'perbedaan-kunyit-asam-sirih-madura-vs-biasa-nyeri-haid',
    title:
      'Perbedaan Kunyit Asam Sirih Madura vs Kunyit Asam Biasa untuk Nyeri Haid & Bau Badan',
    category: 'Kesehatan Wanita',
    readTime: '4 menit baca',
    publishedAt: '15 November 2026',
    author: 'dr. Nabila Prameswari, Konsultan Herbal',
    tldr: 'Kunyit Asam Sirih khas Madura memadukan Kunyit Induk (Curcuma longa) dan Asam Jawa (Tamarindus indica) dengan ekstrak Daun Sirih Hijau (Piper betle) serta Madu Hutan (Apis dorsata). Tambahan Daun Sirih memberikan perlindungan ganda terhadap bau badan dari dalam sekaligus membantu meredakan kram perut saat hari pertama haid.',
    content: [
      'Saat siklus bulanan tiba, keluhan kram perut bawah, pegal pinggang, hingga keringat berlebih sering mengganggu aktivitas wanita. Kunyit Asam biasa memang menyegarkan, namun resep Keraton Madura menambahkan Daun Sirih Hijau segar ke dalam ekstraksinya.',
      'Kandungan kurkumin pada Kunyit Induk bekerja membantu menenangkan kontraksi otot rahim yang memicu rasa tidak nyaman saat menstruasi, sedangkan minyak atsiri Daun Sirih membantu menetralkan aroma tubuh dari dalam secara alami.',
      'Pemanisnya pun menggunakan kombinasi gula aren dan Madu Hutan murni sehingga tidak memicu lonjakan gula darah berlebih dan tetap nyaman bagi pemilik lambung sensitif.',
    ],
    keyHerbs: [
      {
        name: 'Kunyit Induk',
        latin: 'Curcuma longa',
        role: 'Membantu meredakan rasa nyeri dan kram perut saat siklus haid',
      },
      {
        name: 'Daun Sirih Hijau',
        latin: 'Piper betle',
        role: 'Menjaga kesegaran bau badan dan kebersihan area kewanitaan',
      },
      {
        name: 'Madu Hutan',
        latin: 'Apis dorsata',
        role: 'Pemanis alami kaya enzim yang menenangkan lambung',
      },
    ],
    relatedProductIds: ['jamu-kunyit-sirih', 'jamu-empot-super'],
  },
  {
    id: 'art-7',
    slug: 'rahasia-stamina-pria-madura-non-bko-aman-jantung',
    title:
      'Rahasia Stamina Pria Madura: Kombinasi Jahe Merah, Temulawak & Madu Hutan Tanpa BKO',
    category: 'Stamina & Vitalitas',
    readTime: '5 menit baca',
    publishedAt: '13 November 2026',
    author: 'Apt. Hendrawan Trunojoyo, S.Farm.',
    tldr: 'Jamu Stamina Pria Madura yang asli dan terdaftar BPOM tidak pernah menggunakan Bahan Kimia Obat (BKO) yang memicu jantung berdebar atau sakit kepala. Sebaliknya, stamina dibangun secara alami melalui efek vasodilatasi hangat dari Jahe Merah (Zingiber officinale var. rubrum), Kapulaga, Kayu Manis, dan energi instan Madu Hutan.',
    content: [
      'Banyak pria dewasa khawatir mengonsumsi jamu stamina karena takut efek samping jantung berdebar atau mata berkunang-kunang. Efek tersebut sebenarnya berasal dari jamu ilegal yang dicampur Bahan Kimia Obat (BKO) sintetis.',
      'Jamu Sehat Lelaki Stamina Madura bekerja dengan mekanisme fitoterapi murni: gingerol dari Jahe Merah dan cineole dari Kapulaga (Elettaria cardamomum) membantu melancarkan sirkulasi darah tepi serta menghangatkan otot pinggang.',
      'Dipadukan dengan Temulawak (Curcuma xanthorrhiza) yang memelihara fungsi hati dan metabolisme energi, vitalitas pria terjaga secara bertahap, bangun pagi lebih bugar, dan aman dikonsumsi jangka panjang.',
    ],
    keyHerbs: [
      {
        name: 'Jahe Merah Madura',
        latin: 'Zingiber officinale var. rubrum',
        role: 'Melancarkan sirkulasi hangat dan membantu memelihara vitalitas pria',
      },
      {
        name: 'Kapulaga',
        latin: 'Elettaria cardamomum',
        role: 'Rempah aromatik penyegar napas dan sirkulasi kebugaran',
      },
      {
        name: 'Temulawak Tua',
        latin: 'Curcuma xanthorrhiza',
        role: 'Menjaga metabolisme energi dan daya tahan fisik setelah bekerja',
      },
    ],
    relatedProductIds: ['jamu-sehat-lelaki', 'jamu-jahe-merah-madu'],
  },
  {
    id: 'art-8',
    slug: 'cara-membedakan-produk-asli-madura-bpom-vs-oplosan',
    title:
      'Cara Membedakan Jamu & Oleh-Oleh Asli Madura Resmi BPOM vs Produk Tiruan',
    category: 'Edukasi Konsumen',
    readTime: '4 menit baca',
    publishedAt: '11 November 2026',
    author: 'Tim Riset Herbal Asli Madura',
    tldr: 'Produk Asli Madura memiliki nomor izin edar resmi BPOM TR atau P-IRT, sertifikat Halal MUI, segel hologram Keraton Sumenep, serta aroma rempah dan bahan baku pesisir yang autentik. Hindari produk curah tanpa nomor izin edar atau yang menjanjikan klaim medis instan.',
    content: [
      'Sebagai warisan budaya yang sangat populer, nama "Asli Madura" sering ditiru oleh produk tanpa izin edar. Oleh karena itu, pembeli cerdas wajib memeriksa indikator keaslian utama.',
      'Pertama, pastikan terdapat nomor registrasi POM TR untuk jamu dan P-IRT resmi untuk kuliner oleh-oleh serta sertifikasi Halal MUI. Kedua, perhatikan profil aroma dan rasanya: produk Asli Madura menggunakan rimpang tanah kapur dan hasil laut pesisir Sumenep-Bangkalan kelas satu.',
      'Ketiga, jamu herbal murni bekerja selaras dengan fisiologi tubuh—memberikan rasa hangat, tidur nyenyak, dan badan enteng keesokan harinya tanpa membuat jantung berdegup kencang.',
    ],
    keyHerbs: [
      {
        name: 'Kunyit',
        latin: 'Curcuma longa',
        role: 'Indikator warna kuning keemasan alami pada seduhan jamu murni',
      },
      {
        name: 'Kencur',
        latin: 'Kaempferia galanga',
        role: 'Memberikan aroma atsiri segar khas racikan tradisional',
      },
      {
        name: 'Jahe Merah',
        latin: 'Zingiber officinale var. rubrum',
        role: 'Memberikan rasa pedas-hangat alami di tenggorokan, bukan pahit kimia',
      },
    ],
    relatedProductIds: [
      'jamu-empot-super',
      'oleh-rengginang-lorjuk',
      'souvenir-royal-hampers',
    ],
  },
  {
    id: 'art-9',
    slug: 'jadwal-dan-waktu-terbaik-minum-jamu-herbal-agar-maksimal',
    title:
      'Jadwal & Waktu Terbaik Minum Jamu Herbal Agar Penyerapan Fitokimia Maksimal',
    category: 'Panduan Konsumsi',
    readTime: '3 menit baca',
    publishedAt: '09 November 2026',
    author: 'dr. Nabila Prameswari, Konsultan Herbal',
    tldr: 'Waktu terbaik mengonsumsi jamu bergantung pada tujuan kesehatannya: jamu penyegar & imunitas (Beras Kencur, Kunyit Asam) paling optimal diminum pagi atau siang hari, jamu pelangsing (Galian Singset) 30 menit sebelum makan, sedangkan jamu pemulihan & pegal linu (Pegal Linu, Sehat Lelaki) terbaik diminum malam hari setelah makan.',
    content: [
      'Sama seperti vitamin, senyawa fitokimia dalam rimpang herbal memiliki ritme penyerapan terbaik mengikuti metabolisme sirkadian tubuh manusia.',
      'Di pagi hari setelah sarapan, segelas Beras Kencur Rempah Keraton atau Kunyit Asam Sirih membantu mengaktifkan enzim pencernaan dan menjaga energi tetap stabil. Untuk Galian Singset, konsumsi 30 menit sebelum makan siang dan malam membantu mengontrol nafsu makan berlebih.',
      'Sebaliknya, pada malam hari saat tubuh memasuki fase regenerasi sel dan relaksasi otot, konsumsi Jamu Pegal Linu atau Jahe Merah Madu Hutan membantu menghangatkan persendian sehingga kualitas tidur meningkat drastis.',
    ],
    keyHerbs: [
      {
        name: 'Kencur Wangi',
        latin: 'Kaempferia galanga',
        role: 'Optimal diminum pagi atau sore untuk menyegarkan energi harian',
      },
      {
        name: 'Kunci Pepet',
        latin: 'Kaempferia rotunda',
        role: 'Optimal diminum sebelum makan untuk mendukung metabolisme lemak',
      },
      {
        name: 'Jahe Merah',
        latin: 'Zingiber officinale var. rubrum',
        role: 'Optimal diminum malam hari untuk relaksasi otot dan tidur berkualitas',
      },
    ],
    relatedProductIds: [
      'jamu-beras-kencur-keraton',
      'jamu-galian-singset',
      'jamu-pegal-linu',
    ],
  },
  {
    id: 'art-10',
    slug: 'panduan-program-hamil-alami-nutrisi-rimpang-madura',
    title:
      'Panduan Persiapan Kehamilan Alami: Nutrisi Rimpang Temulawak, Kunyit & Kapulaga Madura',
    category: 'Program Keluarga',
    readTime: '5 menit baca',
    publishedAt: '07 November 2026',
    author: 'dr. Nabila Prameswari, Konsultan Herbal',
    tldr: 'Persiapan kehamilan yang optimal membutuhkan keteraturan siklus bulanan istri dan vitalitas prima suami. Sinergi Kunyit (Curcuma longa), Temulawak (Curcuma xanthorrhiza), Kapulaga, dan Kayu Manis pada Jamu Subur Kandungan membantu memelihara kebugaran reproduksi wanita, terutama bila dipadukan dengan Sehat Lelaki untuk suami.',
    content: [
      'Dalam tradisi keluarga Madura, pasangan yang sedang merencanakan kehadiran buah hati dianjurkan menjalani perawatan kebugaran bersama minimal 1 hingga 3 bulan.',
      'Untuk calon ibu, fokus utamanya adalah membantu menjaga keteraturan siklus menstruasi dan memberikan sirkulasi hangat di area perut bawah melalui kombinasi Kunyit pilihan, Temulawak, Kapulaga (Elettaria cardamomum), serta Kayu Manis (Cinnamomum verum).',
      'Penting diingat: konsumsi Jamu Subur Kandungan dilakukan secara rutin selama masa persiapan dan wajib dihentikan segera setelah tes kehamilan menunjukkan hasil positif.',
    ],
    keyHerbs: [
      {
        name: 'Kunyit Pilihan',
        latin: 'Curcuma longa',
        role: 'Membantu memelihara keteraturan siklus bulanan wanita',
      },
      {
        name: 'Kapulaga & Kayu Manis',
        latin: 'Elettaria cardamomum & Cinnamomum verum',
        role: 'Menghangatkan sirkulasi tubuh dan menjaga keseimbangan metabolisme',
      },
      {
        name: 'Temulawak',
        latin: 'Curcuma xanthorrhiza',
        role: 'Mendukung penyerapan nutrisi harian calon ibu dan ayah',
      },
    ],
    relatedProductIds: ['jamu-subur-kandungan', 'jamu-sehat-lelaki'],
  },
  {
    id: 'art-11',
    slug: 'mengatasi-pegal-linu-dan-kaku-sendi-pekerja-aktif-secara-herbal',
    title:
      'Cara Mengatasi Pegal Linu, Kaku Pundak & Nyeri Sendi pada Pekerja Aktif Tanpa Ketergantungan Obat',
    category: 'Pemulihan Otot & Sendi',
    readTime: '4 menit baca',
    publishedAt: '05 November 2026',
    author: 'Apt. Hendrawan Trunojoyo, S.Farm.',
    tldr: 'Duduk terlalu lama di depan layar atau menyetir jarak jauh sering memicu penumpukan asam laktat dan kekakuan otot punggung. Kombinasi Kencur (Kaempferia galanga), Jahe Merah (Zingiber officinale var. rubrum), dan Kayu Manis secara tradisional membantu meredakan pegal linu di malam hari tanpa mengiritasi lambung.',
    content: [
      'Banyak pekerja kantoran maupun pengemudi langsung mengandalkan obat pereda nyeri sintetis setiap kali pundak atau pinggang terasa kaku. Padahal penggunaan jangka panjang tanpa indikasi dokter dapat mengiritasi lambung.',
      'Sebagai alternatif pemeliharaan harian, seduhan hangat Jamu Pegal Linu & Sendi Herbal sebelum tidur memberikan efek termogenik lembut dari Jahe Merah dan Kencur yang membantu melemaskan ketegangan otot.',
      'Kandungan Temulawak di dalamnya juga berfungsi melindungi mukosa lambung, sehingga tubuh bangun dengan rasa ringan dan segar di pagi hari.',
    ],
    keyHerbs: [
      {
        name: 'Kencur Pilihan',
        latin: 'Kaempferia galanga',
        role: 'Secara tradisional membantu meredakan pegal otot dan kaku sendi',
      },
      {
        name: 'Jahe Merah',
        latin: 'Zingiber officinale var. rubrum',
        role: 'Memberikan efek hangat relaksasi sebelum istirahat malam',
      },
      {
        name: 'Temulawak',
        latin: 'Curcuma xanthorrhiza',
        role: 'Menjaga kenyamanan lambung dan kebugaran fungsi hati',
      },
    ],
    relatedProductIds: ['jamu-pegal-linu', 'jamu-jahe-merah-madu'],
  },
  {
    id: 'art-12',
    slug: 'peluang-usaha-mitra-reseller-dan-distributor-asli-madura',
    title:
      'Peluang Usaha Mitra Reseller & Distributor Asli Madura (Jamu, Oleh-Oleh & Souvenir): Repeat Order Tinggi',
    category: 'Bisnis & Kemitraan',
    readTime: '4 menit baca',
    publishedAt: '01 November 2026',
    author: 'Manajemen Kemitraan Asli Madura',
    tldr: 'Produk Jamu Keraton, Oleh-Oleh Khas (Rengginang Lorjuk, Petis Tuna), dan Souvenir Hampers Asli Madura memiliki daya tarik penjualan yang sangat pesat sepanjang tahun. Melalui Paket Mitra Reseller (10 Pcs - Hemat 25%) dan Paket Distributor (30 Pcs - Hemat 35%), Anda dapat memulai bisnis resmi ber-BPOM dengan margin keuntungan tinggi.',
    content: [
      'Menggabungkan tiga lini produk unggulan—Jamu Herbal Keraton, Oleh-Oleh Kuliner Khas Madura, dan Souvenir Batik/Hampers—membuat mitra toko Asli Madura memiliki pasar yang sangat luas, mulai dari pelanggan kesehatan harian hingga pembeli kado korporat dan wisatawan.',
      'Jamu herbal dan camilan oleh-oleh seperti Rengginang Lorjuk serta Sambal Petis Tuna adalah produk habis pakai dengan tingkat repeat order di atas 82% setiap bulan, sedangkan Royal Hampers dan Batik Tulis Tanjungbumi memberikan nilai transaksi (basket size) yang besar.',
      'Asli Madura menyediakan Paket Mitra (10 Pcs) dengan potongan langsung 25% serta Paket Distributor (30 Pcs) dengan potongan 35%, lengkap dengan materi promosi digital, jaminan produk 100% resmi BPOM & Halal, serta pendampingan langsung via WhatsApp.',
    ],
    keyHerbs: [
      {
        name: 'Jamu Kewanitaan & Stamina',
        latin: 'Quercus infectoria & Zingiber rubrum',
        role: 'Produk kesehatan harian dengan tingkat repeat order bulanan tertinggi',
      },
      {
        name: 'Oleh-Oleh Lorjuk & Petis Tuna',
        latin: 'Solen regularis & Thunnus albacares',
        role: 'Kuliner khas Madura yang viral dan laris sebagai buah tangan keluarga',
      },
      {
        name: 'Royal Hampers & Batik Tulis',
        latin: 'Wastra & Bingkisan Keraton Sumenep',
        role: 'Produk souvenir bernilai jual tinggi untuk instansi, kado, dan hari raya',
      },
    ],
    relatedProductIds: [
      'jamu-empot-super',
      'oleh-rengginang-lorjuk',
      'souvenir-royal-hampers',
    ],
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Keamanan & Legalitas',
    question:
      'Apakah seluruh produk Jamu, Oleh-Oleh & Souvenir di Asli Madura sudah terdaftar resmi dan Halal?',
    answer:
      'Ya! Seluruh produk jamu Asli Madura diproduksi mengikuti standar CPOTB dengan izin edar resmi BPOM TR, produk kuliner oleh-oleh (Rengginang Lorjuk & Petis Tuna) terdaftar P-IRT resmi & Halal MUI, serta Souvenir Batik Tulis dilengkapi sertifikat keaslian pengrajin Tanjungbumi.',
  },
  {
    id: 'faq-2',
    category: 'Oleh-Oleh & Souvenir',
    question:
      'Apakah pengiriman Oleh-Oleh Rengginang Lorjuk, Petis Tuna & Royal Hampers aman ke luar pulau?',
    answer:
      'Sangat aman. Setiap kemasan oleh-oleh dan souvenir menggunakan pelindung kedap udara double-seal serta lapisan bubble-shield tebal di dalam kardus kokoh, sehingga Rengginang Lorjuk tetap utuh renyah dan toples Petis Tuna dijamin anti-bocor sampai tujuan.',
  },
  {
    id: 'faq-3',
    category: 'Aturan Konsumsi',
    question:
      'Bolehkah mengonsumsi Jamu Empot-Empot atau Kunyit Asam saat sedang menstruasi atau hamil?',
    answer:
      'Saat menstruasi, Kunyit Asam Sirih Segar sangat baik dikonsumsi untuk membantu menyegarkan tubuh dan meredakan rasa kurang nyaman. Namun untuk Empot-Empot Super dan Subur Kandungan, dianjurkan dihentikan sementara pada 3 hari pertama haid dan tidak dikonsumsi oleh ibu yang sedang hamil.',
  },
  {
    id: 'faq-4',
    category: 'Mitra & Distributor',
    question:
      'Bagaimana cara bergabung menjadi Mitra Reseller atau Distributor Resmi Asli Madura?',
    answer:
      'Sangat mudah! Anda cukup memilih ukuran "Paket Mitra (10 Pcs)" untuk diskon grosir 25% atau "Paket Distributor (30 Pcs)" untuk diskon grosir 35% langsung di halaman detail produk Jamu, Oleh-Oleh, maupun Souvenir mana saja, atau hubungi WhatsApp Kemitraan kami.',
  },
  {
    id: 'faq-5',
    category: 'Kustomisasi Hampers',
    question:
      'Bisakah memesan Royal Hampers Keraton atau Souvenir Batik dengan kartu ucapan khusus untuk kado/instansi?',
    answer:
      'Tentu bisa! Setiap pemesanan Royal Hampers Keraton Sumenep maupun Souvenir Batik Tulis sudah gratis Kartu Ucapan VIP yang dapat ditulis sesuai permintaan Anda, serta tersedia pemesanan grosir korporat.',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'JAM-89412',
    createdAt: '2026-11-22 09:15 WIB',
    customerName: 'Ibu Rina Kusuma',
    customerPhone: '081234889901',
    customerCity: 'Surabaya, Jawa Timur',
    customerAddress:
      'Jl. Darmo Permai Selatan XII No. 14, Kec. Dukuhpakis, Surabaya',
    courier: 'Lokal Madura/Jatim',
    shippingCost: 8000,
    paymentMethod: 'QRIS Instan',
    couponCode: 'SEHAT10',
    discountAmount: 17800,
    subtotal: 178000,
    total: 168200,
    status: 'Dikirim',
    trackingNumber: 'JTM-9928174410',
    items: [
      {
        productId: 'jamu-empot-super',
        productName: 'Empot-Empot Super Madura',
        variantName: 'Kapsul',
        sizeLabel: 'Isi 30',
        unitPrice: 65000,
        quantity: 2,
      },
      {
        productId: 'oleh-rengginang-lorjuk',
        productName: 'Rengginang Lorjuk Super Prenduan',
        variantName: 'Kemasan Reguler',
        sizeLabel: 'Pouch 250g (Matang)',
        unitPrice: 48000,
        quantity: 1,
      },
    ],
  },
  {
    id: 'JAM-89385',
    createdAt: '2026-11-21 16:40 WIB',
    customerName: 'Bapak Hendra Wijaya',
    customerPhone: '081399201122',
    customerCity: 'Bangkalan, Madura',
    customerAddress: 'Jl. Soekarno Hatta No. 32, Bangkalan, Madura',
    courier: 'Lokal Madura/Jatim',
    shippingCost: 8000,
    paymentMethod: 'COD (Bayar di Tempat)',
    discountAmount: 0,
    subtotal: 300000,
    total: 308000,
    status: 'Diproses',
    trackingNumber: 'JTM-9928173902',
    items: [
      {
        productId: 'souvenir-royal-hampers',
        productName: 'Royal Hampers Keraton Sumenep',
        variantName: 'Box Hampers VIP',
        sizeLabel: '1 Box Royal VIP',
        unitPrice: 225000,
        quantity: 1,
      },
      {
        productId: 'jamu-sehat-lelaki',
        productName: 'Sehat Lelaki Stamina Madura',
        variantName: 'Cair Siap Minum',
        sizeLabel: '250ml',
        unitPrice: 75000,
        quantity: 1,
      },
    ],
  },
];
