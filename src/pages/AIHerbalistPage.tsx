import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Heart,
  Loader2,
  MessageCircle,
  Quote,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildAdminWhatsAppUrl,
  calculateUnitPrice,
  formatRupiah,
  generateProductSvgDataUri,
} from '../utils/commerce';

export interface SmartConsultationTemplate {
  id: string;
  topicLabel: string;
  badgeText: string;
  headline: string;
  ugcStory: {
    creatorName: string;
    creatorHandle: string;
    creatorRole: string;
    city: string;
    hookQuote: string;
    storyBody: string;
    favoriteTip: string;
  };
  professionalMarketing: {
    valueProposition: string;
    phytochemicalAnalysis: string;
    keyHerbs: {
      name: string;
      latin: string;
      benefit: string;
    }[];
    qualityGuarantee: string;
  };
  dailyRitual: {
    morning: string;
    evening: string;
    lifestyleBooster: string[];
  };
  recommendedProductIds: string[];
  safetyNotice: string;
}

const SMART_CONSULTATION_TEMPLATES: SmartConsultationTemplate[] = [
  {
    id: 'kewanitaan',
    topicLabel: 'Kewanitaan & Harmoni',
    badgeText: 'BEST SELLER WANITA · RESEP KERATON',
    headline:
      'Solusi Perawatan Kewanitaan Segar, Bebas Lendir Berlebih & Harmoni Rumah Tangga',
    ugcStory: {
      creatorName: 'Kak Rania Putri (31 th)',
      creatorHandle: '@raniaputri.daily',
      creatorRole: 'Ibu 2 Anak & Working Mom',
      city: 'Surabaya',
      hookQuote:
        '“Jujur awalnya aku pikir jamu Madura itu pahit dan kuno. Tapi pas coba kapsul Empot-Empot Super & Kunyit Asam Sirih ini, beneran game-changer banget buat rasa percaya diri!”',
      storyBody:
        'Aku dulu sering banget ngerasa kurang nyaman gara-gara lembap dan keputihan ringan kalau lagi capek kerja seharian. Setelah rutin minum 2 kapsul pagi dan malam selama 2 minggu, badan rasanya jauh lebih enteng, area kewanitaan bersih kesat alami, nggak bau apek sama sekali, dan suami sampai muji karena aura badan jadi segar terus.',
      favoriteTip:
        'Tips dariku: Minum Empot-Empot Super pakai air hangat habis sarapan, terus siang harinya minum Kunyit Asam Sirih dingin dari kulkas. Segarnya dapet, khasiat keratonnya dapet!',
    },
    professionalMarketing: {
      valueProposition:
        'Perawatan intim wanita modern berbasis fitoterapi Keraton Sumenep. Menggabungkan ekstraksi murni Manjakani, Kunci Pepet, dan Daun Sirih berstandar CPOTB (BPOM TR & Halal MUI) untuk memelihara keseimbangan flora alami serta elastisitas otot kewanitaan.',
      phytochemicalAnalysis:
        'Sinergi tanin galotanin dari Buah Manjakani (Quercus infectoria) bekerja sebagai astringen botani alami yang menjaga kekencangan jaringan mukosa, sementara minyak atsiri kavikol dari Daun Sirih (Piper betle) dan flavonoid Kunci Pepet (Kaempferia rotunda) membantu menghambat bakteri pemicu bau kurang sedap secara lembut dari dalam.',
      keyHerbs: [
        {
          name: 'Buah Manjakani Pilihan',
          latin: 'Quercus infectoria',
          benefit:
            'Kaya tanin alami untuk membantu menjaga kekencangan dan kebersihan area kewanitaan',
        },
        {
          name: 'Rimpang Kunci Pepet',
          latin: 'Kaempferia rotunda',
          benefit:
            'Secara tradisional membantu mengurangi lendir berlebih dan menyegarkan metabolisme',
        },
        {
          name: 'Daun Sirih Hijau Segar',
          latin: 'Piper betle',
          benefit:
            'Antiseptik botani alami penjaga keharuman tubuh dan keseimbangan pH alami',
        },
      ],
      qualityGuarantee:
        '100% Rimpang Murni Tanpa Bahan Pengawet Sintetis · Terdaftar Resmi POM TR 213348901 & Halal MUI.',
    },
    dailyRitual: {
      morning:
        'Pagi (07.30 WIB): 2 Kapsul Empot-Empot Super Madura setelah sarapan dengan segelas air putih hangat.',
      evening:
        'Malam (20.30 WIB): 2 Kapsul Empot-Empot Super sebelum istirahat + 100ml Kunyit Asam Sirih di sore hari.',
      lifestyleBooster: [
        'Konsumsi air putih minimal 2 liter sehari untuk mendukung detoksifikasi alami.',
        'Gunakan pakaian dalam berbahan katun yang menyerap keringat.',
        'Latihan senam Kegel ringan 5 menit sebelum tidur untuk hasil kekencangan optimal.',
      ],
    },
    recommendedProductIds: ['jamu-empot-super', 'jamu-kunyit-sirih'],
    safetyNotice:
      'Tidak dianjurkan untuk ibu hamil. Hentikan konsumsi sementara pada 3 hari pertama siklus menstruasi.',
  },
  {
    id: 'stamina',
    topicLabel: 'Stamina & Vitalitas Pria',
    badgeText: 'VITALITAS PRIMA · 100% NON-BKO',
    headline:
      'Stamina Pria Tangguh, Bebas Pegal Pinggang & Bangun Pagi Penuh Energi Tanpa Jantung Berdebar',
    ugcStory: {
      creatorName: 'Bro Reza Mahendra (36 th)',
      creatorHandle: '@rezamahendra.fit',
      creatorRole: 'Entrepreneur & Pebisnis',
      city: 'Jakarta Selatan',
      hookQuote:
        '“Banyak jamu pria di luar sana yang bikin jantung deg-degan karena oplosan kimia. Tapi Sehat Lelaki Madura ini beda kelas—hangatnya murni rempah, tidur pules, bangun pagi langsung on fire!”',
      storyBody:
        'Jadwal meeting dan nyetir tiap hari bikin pinggang sering kaku dan gampang drop pas malam. Sejak rutin minum Sehat Lelaki Stamina Madura campur 1 sendok madu hutan setiap habis makan malam, hangat Jahe Merah tanah kapurnya langsung berasa ngalir ke seluruh badan. Nggak bikin pusing sama sekali, stamina harian naik drastis!',
      favoriteTip:
        'Kalau pilih varian Cair atau Serbuk, seduh pakai air hangat kuku terus peras sedikit jeruk nipis. Rasanya mantap seperti minuman bangsawan!',
    },
    professionalMarketing: {
      valueProposition:
        'Formula vitalitas pria dewasa warisan pesisir Madura yang memprioritaskan keamanan kardiovaskular. Dirancang 100% bebas Bahan Kimia Obat (Non-BKO) untuk membangun daya tahan fisik jangka panjang, melancarkan sirkulasi mikro, dan meredakan kelelahan otot pinggang.',
      phytochemicalAnalysis:
        'Kandungan gingerol dan shogaol pekat dari Jahe Merah tanah kapur Madura (Zingiber officinale var. rubrum) memberikan efek termogenik dan vasodilatasi alami. Dipadukan dengan kurkuminoid Temulawak (Curcuma xanthorrhiza), cineole Kapulaga, dan enzim Madu Hutan (Apis dorsata) untuk memulihkan ATP seluler secara berkelanjutan.',
      keyHerbs: [
        {
          name: 'Jahe Merah Tanah Kapur',
          latin: 'Zingiber officinale var. rubrum',
          benefit:
            'Kaya gingerol aktif untuk menghangatkan sirkulasi darah dan memelihara stamina pria',
        },
        {
          name: 'Temulawak Tua Madura',
          latin: 'Curcuma xanthorrhiza',
          benefit:
            'Mendukung fungsi metabolisme hati dan mempercepat pemulihan kelelahan fisik',
        },
        {
          name: 'Kapulaga & Madu Hutan',
          latin: 'Elettaria cardamomum & Apis dorsata',
          benefit:
            'Sinergi penghangat aromatik dan sumber energi alami yang cepat diserap tubuh',
        },
      ],
      qualityGuarantee:
        'Bebas Bahan Kimia Obat (Non-BKO) · Aman untuk Konsumsi Rutin · POM TR 223119842 & Halal MUI.',
    },
    dailyRitual: {
      morning:
        'Pagi (08.00 WIB): 30ml Jahe Merah Madu Hutan setelah sarapan untuk menjaga daya tahan tubuh seharian.',
      evening:
        'Malam (19.30 WIB): 50ml Cair / 2 Kapsul Sehat Lelaki Stamina Madura setelah makan malam.',
      lifestyleBooster: [
        'Hindari begadang lewat pukul 23.00 WIB agar hormon vitalitas beregenerasi optimal.',
        'Lakukan peregangan punggung bawah (lower back stretch) 10 menit setiap pagi.',
        'Perbanyak konsumsi air putih hangat setelah meminum jamu.',
      ],
    },
    recommendedProductIds: ['jamu-sehat-lelaki', 'jamu-jahe-merah-madu'],
    safetyNotice:
      'Bila sedang mengonsumsi obat resep dokter untuk tekanan darah, berikan jeda waktu minimal 2-3 jam.',
  },
  {
    id: 'pelangsing',
    topicLabel: 'Body Goals & Galian Singset',
    badgeText: 'METABOLISME ALAMI · TANPA MULAS EKSTREM',
    headline:
      'Program Langsing Singset & Perut Rata Alami Tanpa Diare, Lemas, atau Dehidrasi',
    ugcStory: {
      creatorName: 'drg. Amelia Putri (29 th)',
      creatorHandle: '@ameliaputri.wellness',
      creatorRole: 'Dokter Gigi & Wellness Enthusiast',
      city: 'Malang',
      hookQuote:
        '“Sebagai tenaga medis aku paling anti sama pelangsing yang kerjanya menguras cairan bikin diare. Galian Singset Madura ini lembut banget di lambung, BAB lancar teratur tiap pagi, lingkar pinggang turun 3 cm sebulan!”',
      storyBody:
        'Yang aku suka dari Galian Singset Tradisional ini adalah filosofi "Singset"-nya: badan nggak cuma turun beratnya, tapi terasa padat kencang dan nggak gelambir. Aku minum 2 kapsul 30 menit sebelum makan siang dan malam. Nafsu makan ngemil manis jadi jauh lebih terkontrol dan perut nggak pernah melilit.',
      favoriteTip:
        'Kombinasikan Galian Singset sebelum makan dengan jalan pagi 20 menit dan minum Kunyit Asam Sirih setiap sore. Kulit ikutan cerah!',
    },
    professionalMarketing: {
      valueProposition:
        'Manajemen berat badan holistik khas putri Keraton Madura. Bekerja dengan mengoptimalkan metabolisme lipid dan menjaga tonus otot tubuh (singset) tanpa efek pencahar iritatif yang merusak flora usus.',
      phytochemicalAnalysis:
        'Ekstrak Kunci Pepet (Kaempferia rotunda) dan Kunyit Murni (Curcuma longa) membantu menstimulasi sekresi empedu untuk pencernaan lemak yang lebih efisien. Asam organik dari Asam Jawa (Tamarindus indica) dan sinamaldehid Kayu Manis (Cinnamomum verum) membantu menjaga pencernaan tetap lancar dan menyeimbangkan keinginan mengonsumsi gula.',
      keyHerbs: [
        {
          name: 'Kunci Pepet Keraton',
          latin: 'Kaempferia rotunda',
          benefit:
            'Membantu menyegarkan metabolisme dan menjaga kekencangan postur tubuh',
        },
        {
          name: 'Asam Jawa Murni',
          latin: 'Tamarindus indica',
          benefit:
            'Melancarkan pencernaan secara lembut tanpa memicu mulas berlebih',
        },
        {
          name: 'Kunyit & Kayu Manis',
          latin: 'Curcuma longa & Cinnamomum verum',
          benefit:
            'Membantu metabolisme lemak sekaligus melindungi kenyamanan mukosa lambung',
        },
      ],
      qualityGuarantee:
        'Ramah Lambung & Tanpa Efek Pencahar Keras · POM TR 213309114 & Halal MUI.',
    },
    dailyRitual: {
      morning:
        'Siang (11.30 WIB): 2 Kapsul Galian Singset Tradisional 30 menit sebelum makan siang dengan air hangat.',
      evening:
        'Sore/Malam (18.00 WIB): 2 Kapsul Galian Singset 30 menit sebelum makan malam ringan.',
      lifestyleBooster: [
        'Kurangi minuman manis kemasan dan ganti dengan Kunyit Asam Sirih Segar.',
        'Minum 1 gelas penuh air hangat tepat sebelum waktu makan utama.',
        'Rutin jalan kaki cepat 20-30 menit setiap pagi atau sore.',
      ],
    },
    recommendedProductIds: ['jamu-galian-singset', 'jamu-kunyit-sirih'],
    safetyNotice:
      'Penggunaan produk pelangsing herbal wajib disertai olahraga teratur dan diet rendah kalori/lemak.',
  },
  {
    id: 'pegal-linu',
    topicLabel: 'Pegal Linu & Pekerja Aktif',
    badgeText: 'PEMULIHAN OTOT & SENDI · BEBAS STEROID',
    headline:
      'Redakan Pegal Linu, Kaku Pundak & Nyeri Sendi Setelah Aktivitas Berat Agar Tidur Malam Berkualitas',
    ugcStory: {
      creatorName: 'Pak Bambang Sudibyo (48 th)',
      creatorHandle: '@bambang.tourmadura',
      creatorRole: 'Pengusaha Transportasi & Travel',
      city: 'Bangkalan, Madura',
      hookQuote:
        '“Dulu tiap habis nyetir Surabaya–Sumenep PP, punggung sama lutut rasanya kaku semua. Sejak seduh Jamu Pegal Linu & Beras Kencur Keraton sebelum tidur, besok paginya badan enteng luar biasa!”',
      storyBody:
        'Saya paling takut minum obat warung pereda nyeri karena lambung saya sensitif. Untung ketemu Jamu Pegal Linu & Sendi Herbal ini. Begitu diseduh hangat malam hari, wangi Kencur dan Jahe Merahnya langsung bikin rileks, tidur nyenyak sampai subuh, dan sendi nggak kaku lagi pas bangun.',
      favoriteTip:
        'Pagi hari minum Beras Kencur Rempah Keraton buat buka hari, malamnya baru minum Pegal Linu & Sendi Herbal sebelum tidur. Kombinasi juara!',
    },
    professionalMarketing: {
      valueProposition:
        'Terapi pemulihan fitokimia untuk pekerja aktif, pengemudi, olahragawan, dan lansia. Mengandalkan senyawa anti-lelah alami dari rimpang Kencur tua dan Jahe Merah tanpa campuran steroid atau analgesik sintetis sehingga aman bagi lambung dan ginjal.',
      phytochemicalAnalysis:
        'Senyawa etil p-metoksisinamat dalam Kencur Pilihan (Kaempferia galanga) bekerja sinergis dengan gingerol Jahe Merah (Zingiber officinale var. rubrum) untuk merelaksasi ketegangan serabut otot dan melancarkan peredaran darah hangat di area persendian. Kandungan Temulawak (Curcuma xanthorrhiza) bertindak sebagai pelindung mukosa lambung alami.',
      keyHerbs: [
        {
          name: 'Kencur Wangi Tua',
          latin: 'Kaempferia galanga',
          benefit:
            'Secara tradisional membantu meredakan pegal otot dan ketegangan pundak/pinggang',
        },
        {
          name: 'Jahe Merah Pilihan',
          latin: 'Zingiber officinale var. rubrum',
          benefit:
            'Memberikan efek hangat relaksasi pada persendian agar tidur lebih nyenyak',
        },
        {
          name: 'Temulawak & Kayu Manis',
          latin: 'Curcuma xanthorrhiza & Cinnamomum verum',
          benefit:
            'Menjaga kenyamanan lambung dan membantu menyegarkan metabolisme tubuh',
        },
      ],
      qualityGuarantee:
        '100% Bebas Steroid & Analgesik Kimia · Aman di Lambung · POM TR 213377210 & Halal MUI.',
    },
    dailyRitual: {
      morning:
        'Pagi (07.30 WIB): 150ml Beras Kencur Rempah Keraton untuk menyegarkan otot dan stamina pagi.',
      evening:
        'Malam (20.30 WIB): 1 Sachet Serbuk Seduh hangat / 2 Kapsul Pegal Linu & Sendi Herbal sebelum tidur.',
      lifestyleBooster: [
        'Mandi atau rendam kaki dengan air hangat + sedikit garam sebelum tidur malam.',
        'Hindari posisi duduk statis lebih dari 90 menit tanpa peregangan ringan.',
      ],
    },
    recommendedProductIds: ['jamu-pegal-linu', 'jamu-beras-kencur-keraton'],
    safetyNotice:
      'Aman dikonsumsi setelah makan malam. Simpan di tempat kering dan terlindung dari sinar matahari langsung.',
  },
  {
    id: 'siklus-haid',
    topicLabel: 'Nyeri Haid & Bau Badan',
    badgeText: 'MINUMAN SEGAR HARIAN · ANTIOKSIDAN TINGGI',
    headline:
      'Atasi Kram Hari Pertama Haid, Segarkan Bau Badan dari Dalam & Cerahkan Rona Kulit Alami',
    ugcStory: {
      creatorName: 'Nadia Safitri (24 th)',
      creatorHandle: '@nadiasafitri.glow',
      creatorRole: 'Content Creator & Mahasiswi',
      city: 'Sidoarjo',
      hookQuote:
        '“Setiap hari pertama haid aku biasanya cuma bisa rebahan sambil nahan kram perut. Sekarang selalu stok Kunyit Asam Sirih di kulkas—rasanya enak banget kayak minuman kafe, kram reda, dan keringat nggak bau sama sekali!”',
      storyBody:
        'Banyak temen kampusku tanya aku pakai parfum apa karena meski aktivitas outdoor seharian badan tetep segar. Rahasianya cuma rutin minum 150ml Kunyit Asam Sirih Segar tiap pagi. Pemanisnya dari madu hutan & gula aren asli, jadi nggak bikin eneg di tenggorokan.',
      favoriteTip:
        'Pas lagi haid hari ke-1 dan ke-2, hangatkan sebentar Kunyit Asam Sirihnya. Tapi kalau hari biasa, minum dingin pakai es batu pas siang bolong—segar pol!',
    },
    professionalMarketing: {
      valueProposition:
        'Eliksir kesegaran harian wanita yang mengombinasikan kekuatan antioksidan Kunyit Induk dengan antiseptik alami Daun Sirih Hijau dan Madu Hutan. Dirancang sebagai deodorant internal alami sekaligus penenang siklus bulanan wanita.',
      phytochemicalAnalysis:
        'Kurkuminoid dari Kunyit Induk (Curcuma longa) membantu menenangkan ketegangan otot polos saat menstruasi dan menangkal radikal bebas pada kulit. Diperkaya ekstrak Daun Sirih (Piper betle) yang menetralkan bakteri pemicu bau keringat dari dalam serta Asam Jawa (Tamarindus indica) yang menyegarkan pencernaan.',
      keyHerbs: [
        {
          name: 'Kunyit Induk Keemasan',
          latin: 'Curcuma longa',
          benefit:
            'Kaya kurkumin alami untuk membantu meredakan rasa nyeri haid dan mencerahkan kulit',
        },
        {
          name: 'Daun Sirih Hijau',
          latin: 'Piper betle',
          benefit:
            'Menjaga kesegaran bau badan dari dalam dan memelihara kebersihan kewanitaan',
        },
        {
          name: 'Asam Jawa & Madu Hutan',
          latin: 'Tamarindus indica & Apis dorsata',
          benefit:
            'Perpaduan rasa asam-manis alami bernutrisi tinggi tanpa gula pasir rafinasi',
        },
      ],
      qualityGuarantee:
        'Tanpa Pemanis & Pewarna Buatan · Segar Alami · POM TR 226041189 & Halal MUI.',
    },
    dailyRitual: {
      morning:
        'Pagi/Siang (10.00 WIB): 100ml - 150ml Kunyit Asam Sirih Segar (nikmat disajikan dingin atau hangat).',
      evening:
        'Malam (Setelah Selesai Haid): Lanjutkan dengan 2 Kapsul Empot-Empot Super untuk perawatan tuntas.',
      lifestyleBooster: [
        'Kompres hangat area perut bawah saat hari pertama menstruasi.',
        'Kocok botol perlahan sebelum diminum agar endapan sari kurkumin tercampur merata.',
      ],
    },
    recommendedProductIds: ['jamu-kunyit-sirih', 'jamu-empot-super'],
    safetyNotice:
      'Kunyit Asam Sirih aman dikonsumsi selama masa menstruasi. Simpan di dalam kulkas setelah segel botol dibuka.',
  },
  {
    id: 'mitra-bisnis',
    topicLabel: 'Paket Mitra & Distributor',
    badgeText: 'PELUANG BISNIS HERBAL · MARGIN HINGGA 35%',
    headline:
      'Bangun Bisnis Herbal Modern dengan Paket Mitra Reseller (Diskon 25%) & Distributor (Diskon 35%)',
    ugcStory: {
      creatorName: 'Ibu Hj. Laila Mahmudah (39 th)',
      creatorHandle: '@lailaherbal.store',
      creatorRole: 'Distributor Resmi Jamu Asli Madura',
      city: 'Bekasi & Bandung',
      hookQuote:
        '“Awalnya saya cuma beli 1 botol Empot-Empot buat konsumsi sendiri. Karena cocok banget, tetangga dan teman arisan pada nitip. Akhirnya ambil Paket Mitra 10 Pcs, eh habis dalam 3 hari! Sekarang sudah rutin restock Paket Distributor 30 Pcs tiap minggu.”',
      storyBody:
        'Enaknya jualan Jamu Asli Madura ini produknya sudah resmi BPOM TR dan Halal MUI, kemasannya mewah modern, dan repeat order-nya kencang banget. Pelanggan yang beli Empot-Empot, Galian Singset, atau Sehat Lelaki pasti balik pesan lagi tiap bulan tanpa perlu susah payah edukasi dari nol.',
      favoriteTip:
        'Mulai dari Paket Mitra (10 Pcs) di produk Best Seller seperti Empot-Empot Super & Sehat Lelaki. Manfaatkan kupon MITRAMADURA buat ekstra subsidi ongkir!',
    },
    professionalMarketing: {
      valueProposition:
        'Program kemitraan B2B resmi langsung dari pusat peracikan Keraton Sumenep Madura. Dirancang bagi pemilik apotek, toko organik, salon/spa kecantikan, reseller rumahan, hingga kreator afiliasi yang menginginkan produk herbal ber-BPOM dengan perputaran kas cepat.',
      phytochemicalAnalysis:
        'Setiap paket kemitraan dikemas dengan segel kedap udara standar CPOTB yang menjaga stabilitas senyawa aktif (tanin, kurkuminoid, gingerol) hingga 12–18 bulan pada suhu ruang. Anda mendapatkan jaminan keaslian 100%, dukungan materi foto katalog profesional, serta konsultasi langsung dengan tim pusat.',
      keyHerbs: [
        {
          name: 'Paket Mitra Reseller (10 Pcs)',
          latin: 'Potongan Grosir Langsung 25%',
          benefit:
            'Cocok untuk pemula & reseller aktif. Estimasi keuntungan bersih Rp 150.000 - Rp 250.000 per paket.',
        },
        {
          name: 'Paket Distributor Resmi (30 Pcs)',
          latin: 'Potongan Grosir Maksimal 35%',
          benefit:
            'Margin keuntungan tertinggi hingga Rp 800.000+ per paket, prioritas stok, dan materi promosi eksklusif.',
        },
        {
          name: 'Jaminan Repeat Order Tinggi',
          latin: '78%+ Pelanggan Beli Kembali Setiap Bulan',
          benefit:
            'Produk habis pakai harian untuk kewanitaan, stamina pria, pelangsing, dan imunitas keluarga.',
        },
      ],
      qualityGuarantee:
        'Produk Resmi Berizin Edar BPOM TR & Halal MUI · Garansi Kemasan Aman Sampai Tujuan.',
    },
    dailyRitual: {
      morning:
        'Langkah 1: Pilih produk Best Seller (Empot-Empot Super / Sehat Lelaki / Galian Singset) lalu klik ukuran "Paket Mitra (10 Pcs)" atau "Paket Distributor (30 Pcs)".',
      evening:
        'Langkah 2: Gunakan kode kupon MITRAMADURA saat checkout atau hubungi WhatsApp Kemitraan untuk pendampingan penuh.',
      lifestyleBooster: [
        'Bagikan pengalaman nyata Anda di WhatsApp Status, Instagram Reels, atau TikTok untuk menarik pembeli organik.',
        'Sediakan paket bundling suami-istri (Empot-Empot Super + Sehat Lelaki) untuk meningkatkan nilai transaksi.',
      ],
    },
    recommendedProductIds: [
      'jamu-empot-super',
      'jamu-sehat-lelaki',
      'jamu-galian-singset',
    ],
    safetyNotice:
      'Seluruh Mitra & Distributor wajib menjaga standar harga eceran resmi dan menyampaikan informasi khasiat sesuai kaidah BPOM.',
  },
  {
    id: 'oleh-oleh-souvenir',
    topicLabel: 'Oleh-Oleh & Hampers Souvenir',
    badgeText: 'KOLEKSI AUFA IMILIYANA · BUAH TANGAN & BATIK VIP MADURA',
    headline:
      "Kurasi Oleh-Oleh Kripik Tette, Petis Udang/Tuna, Otok & Souvenir Batik Tulis Sekar Jagad / Pamekasan (Mo'-Ramo')",
    ugcStory: {
      creatorName: 'Kak Citra Kirana (33 th)',
      creatorHandle: '@citrakirana.gift',
      creatorRole: 'Corporate Secretary & Pecinta Kuliner Nusantara',
      city: 'Jakarta Pusat',
      hookQuote:
        '“Setiap cari oleh-oleh khas Pamekasan & Sumenep atau hampers buat klien kantor, Kripik Tette, Petis Udang Super, dan Batik Tulis Sekar Jagad Madura koleksi Aufa Imiliyana ini selalu dapat pujian paling heboh!”',
      storyBody:
        "Sekarang nggak perlu jauh-jauh nyebrang Suramadu kalau kangen camilan Madura. Kripik Tette singkong menteganya super renyah dicocol Petis Udang Super & Petis Ikan Tuna yang gurih nggak amis, ditambah Kacang Otok pedas manis yang empuk di gigi. Buat kado VIP, Batik Tulis Sekar Jagad Madura dan Batik Motif Khas Pamekasan (Mo'-Ramo') dalam hardbox hijau zamrudnya mewah luar biasa!",
      favoriteTip:
        'Kalau buat bingkisan acara keluarga atau hampers kantor, langsung ambil Paket Hampers atau Paket Mitra 10 Box—bisa request kartu ucapan VIP gratis!',
    },
    professionalMarketing: {
      valueProposition:
        "Sinergi mahakarya kuliner pesisir dan kriya wastra Pulau Madura (kurasi Aufa Imiliyana) dalam kemasan modern berstandar ekspor. Menghadirkan Kripik Tette Singkong Mentega, Petis Udang Tambak, Petis Ikan Tuna, Kacang Otok Pamekasan, Rengginang Lorjuk Prenduan, serta Batik Tulis Sekar Jagad & Motif Mo'-Ramo' Klampar Pamekasan.",
      phytochemicalAnalysis:
        'Petis Udang (Penaeus monodon), Petis Ikan Tuna (Thunnus albacares), dan Rengginang Lorjuk (Solen spp.) kaya protein laut dan asam amino glutamat alami tanpa pengawet sintetis. Kripik Tette dari singkong mentega kuning (Manihot esculenta) dan Kacang Otok (Vigna unguiculata) memberikan serat pangan nabati yang renyah dan tahan hingga 6 bulan.',
      keyHerbs: [
        {
          name: 'Kripik Tette, Otok & Rengginang Lorjuk',
          latin: 'Manihot esculenta, Vigna unguiculata & Solen spp.',
          benefit:
            'Trio camilan renyah paling ikonik khas Pamekasan & Sumenep lengkap dengan sachet sambal petis',
        },
        {
          name: 'Petis Udang Super & Petis Ikan Tuna',
          latin: 'Penaeus monodon & Thunnus albacares Pesisir Madura',
          benefit:
            'Sari kaldu udang tambak & ikan tuna segar bertekstur kental gurih-umami tanpa pengawet kimia',
        },
        {
          name: "Batik Sekar Jagad & Motif Khas Pamekasan",
          latin: "Wastra Tulis Canting Tangan (Sekar Jagad & Mo'-Ramo')",
          benefit:
            'Kriya batik tulis asli pengrajin Pamekasan & Tanjungbumi dalam kotak souvenir hardbox eksklusif',
        },
      ],
      qualityGuarantee:
        '100% Asli Kurasi Aufa Imiliyana & UMKM Binaan Pamekasan–Sumenep · Bersertifikat P-IRT, Halal MUI & Kemasan Anti-Pecah.',
    },
    dailyRitual: {
      morning:
        'Sajian Kuliner: Nikmati Kripik Tette Singkong Mentega, Kacang Otok & Rengginang Lorjuk dengan cocolan Petis Udang / Petis Ikan Tuna hangat bersama keluarga.',
      evening:
        'Bingkisan & Souvenir VIP: Pilih Batik Tulis Sekar Jagad, Batik Khas Pamekasan, atau Royal Hampers Keraton lengkap dengan kartu ucapan personalisasi.',
      lifestyleBooster: [
        'Rapatkan zipper pouch Kripik Tette dan Kacang Otok setelah dibuka agar tetap garing dan renyah.',
        'Manfaatkan Paket Mitra (10 Pcs) untuk kebutuhan suvenir pernikahan, kunjungan kerja, atau toko oleh-oleh.',
      ],
    },
    recommendedProductIds: [
      'oleh-kripik-tette',
      'oleh-petis-udang',
      'oleh-petis-tuna',
      'oleh-otok-madura',
      'souvenir-batik-sekar-jagad',
      'souvenir-batik-pamekasan',
    ],
    safetyNotice:
      'Produk petis dan rengginang mengandung hasil laut (udang, ikan tuna, kerang lorjuk). Perhatikan bagi konsumen yang memiliki alergi boga bahari (seafood).',
  },
];

function matchTemplateFromQuery(query: string): SmartConsultationTemplate {
  const q = query.toLowerCase();
  if (
    q.includes('oleh') ||
    q.includes('souvenir') ||
    q.includes('hampers') ||
    q.includes('tette') ||
    q.includes('kripik') ||
    q.includes('keripik') ||
    q.includes('otok') ||
    q.includes('udang') ||
    q.includes('tuna') ||
    q.includes('lorjuk') ||
    q.includes('rengginang') ||
    q.includes('petis') ||
    q.includes('batik') ||
    q.includes('sekar jagad') ||
    q.includes('pamekasan') ||
    q.includes('aufa') ||
    q.includes('kado') ||
    q.includes('bingkisan')
  ) {
    return (
      SMART_CONSULTATION_TEMPLATES.find(
        (t) => t.id === 'oleh-oleh-souvenir'
      ) ?? SMART_CONSULTATION_TEMPLATES[0]
    );
  }
  if (
    q.includes('mitra') ||
    q.includes('distributor') ||
    q.includes('reseller') ||
    q.includes('grosir') ||
    q.includes('usaha') ||
    q.includes('bisnis')
  ) {
    return SMART_CONSULTATION_TEMPLATES[5];
  }
  if (
    q.includes('pria') ||
    q.includes('lelaki') ||
    q.includes('stamina') ||
    q.includes('suami') ||
    q.includes('vitalitas')
  ) {
    return SMART_CONSULTATION_TEMPLATES[1];
  }
  if (
    q.includes('langsing') ||
    q.includes('diet') ||
    q.includes('lemak') ||
    q.includes('singset') ||
    q.includes('perut') ||
    q.includes('berat')
  ) {
    return SMART_CONSULTATION_TEMPLATES[2];
  }
  if (
    q.includes('pegal') ||
    q.includes('sendi') ||
    q.includes('otot') ||
    q.includes('punggung') ||
    q.includes('nyetir') ||
    q.includes('capek') ||
    q.includes('kencur')
  ) {
    return SMART_CONSULTATION_TEMPLATES[3];
  }
  if (
    q.includes('haid') ||
    q.includes('menstruasi') ||
    q.includes('bau badan') ||
    q.includes('kunyit') ||
    q.includes('kram')
  ) {
    return SMART_CONSULTATION_TEMPLATES[4];
  }
  return SMART_CONSULTATION_TEMPLATES[0];
}

export const AIHerbalistPage: React.FC = () => {
  const { products, addToCart, openProductDetail, storeSettings, showToast } =
    useStore();

  const [selectedTemplateId, setSelectedTemplateId] =
    useState<string>('kewanitaan');
  const [customQuestion, setCustomQuestion] = useState<string>('');
  const [customNotice, setCustomNotice] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const activeTemplate = useMemo(
    () =>
      SMART_CONSULTATION_TEMPLATES.find((t) => t.id === selectedTemplateId) ??
      SMART_CONSULTATION_TEMPLATES[0],
    [selectedTemplateId]
  );

  const handleSelectTopic = (templateId: string) => {
    setSelectedTemplateId(templateId);
    setCustomNotice('');
  };

  const handleCustomConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;
    setIsAnalyzing(true);

    const matched = matchTemplateFromQuery(customQuestion);

    window.setTimeout(() => {
      setSelectedTemplateId(matched.id);
      setCustomNotice(
        `Menampilkan rekomendasi produk untuk: "${customQuestion.trim()}"`
      );
      setIsAnalyzing(false);
      showToast('Rekomendasi konsultasi produk berhasil disiapkan!');
    }, 320);
  };

  const whatsappDirectConsultUrl = useMemo(() => {
    const text = `Halo Tim Konsultasi *${storeSettings.storeName}*, saya baru membaca panduan *${activeTemplate.topicLabel}* (${activeTemplate.headline}). Saya ingin berkonsultasi lebih lanjut untuk pemesanan paket yang paling pas.`;
    return buildAdminWhatsAppUrl(storeSettings.whatsappNumber, text);
  }, [storeSettings, activeTemplate]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-28 md:pb-16 space-y-6">
      {/* Hero Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-[#113628] via-[#174936] to-[#2E8B57] text-white p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-lg">
        <div className="space-y-2 max-w-2xl min-w-0">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#5CC489] text-[11px] sm:text-xs font-extrabold max-w-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C89B3C] shrink-0" />
            <span className="truncate">
              LAYANAN KONSULTASI HERBAL &amp; OLEH-OLEH MADURA
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Konsultasi Asli Madura
          </h1>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            Pilih topik kesehatan, oleh-oleh, souvenir hampers, atau kemitraan
            di bawah untuk melihat{' '}
            <strong>pengalaman nyata pelanggan</strong>,{' '}
            <strong>detail bahan dan manfaat</strong>, serta rekomendasi paket
            eceran maupun grosir Mitra.
          </p>
        </div>

        <a
          href={whatsappDirectConsultUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#5CC489] hover:bg-[#4db87b] text-[#113628] text-xs font-extrabold inline-flex items-center justify-center gap-2 shrink-0 self-start md:self-center shadow-md transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Konsultasi Langsung via WhatsApp</span>
        </a>
      </div>

      <div className="space-y-6">
          {/* 1. Smart Topic Preset Selector + Custom Question Bar */}
          <div className="rounded-3xl bg-white p-4 sm:p-6 border border-slate-200/80 space-y-4 shadow-2xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#13221B]">
                  1. Pilih Topik Konsultasi Cepat
                </h2>
                <p className="text-xs text-[#64748B]">
                  Panduan produk berdasarkan pengalaman pelanggan dan standar
                  racikan Asli Madura
                </p>
              </div>
              <a
                href={whatsappDirectConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-4 py-1.5 rounded-full bg-[#E8F5EE] text-[#113628] text-xs font-extrabold hover:bg-[#d7ede1] transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#2E8B57]" />
                <span>Chat Tim Ahli via WA</span>
              </a>
            </div>

            {/* 7 Topic Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {SMART_CONSULTATION_TEMPLATES.map((item) => {
                const isSelected = selectedTemplateId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectTopic(item.id)}
                    className={`p-3 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                      isSelected
                        ? 'bg-[#113628] text-white border-[#113628] shadow-md'
                        : 'bg-[#F9FCFA] text-[#13221B] border-slate-200/80 hover:bg-[#E8F5EE]'
                    }`}
                  >
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider ${
                        isSelected ? 'text-[#5CC489]' : 'text-[#2E8B57]'
                      }`}
                    >
                      {item.id === 'mitra-bisnis'
                        ? 'B2B Grosir'
                        : item.id === 'oleh-oleh-souvenir'
                          ? 'Khas Madura'
                          : 'Populer'}
                    </span>
                    <span className="text-xs font-extrabold leading-snug">
                      {item.topicLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Custom Question Input */}
            <form
              onSubmit={handleCustomConsultSubmit}
              className="pt-2 flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder="Atau ketik keluhan Anda (misal: badan sering pegal habis nyetir, ingin ikut paket mitra reseller, nyeri haid...)"
                aria-label="Tulis keluhan kesehatan atau pertanyaan kemitraan"
                className="flex-1 min-h-[46px] px-4 rounded-2xl bg-[#F9FCFA] border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:border-[#113628]"
              />
              <button
                type="submit"
                disabled={isAnalyzing}
                className="min-h-[46px] px-6 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
              >
                {isAnalyzing ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#5CC489]" />
                ) : (
                  <Send className="w-4 h-4 text-[#5CC489]" />
                )}
                <span>Tampilkan Solusi</span>
              </button>
            </form>

            {customNotice && (
              <div className="px-4 py-2.5 rounded-2xl bg-[#E8F5EE] text-[#113628] text-xs font-bold flex items-center justify-between gap-2">
                <span>{customNotice}</span>
                <button
                  type="button"
                  onClick={() => {
                    setCustomNotice('');
                    setCustomQuestion('');
                  }}
                  className="text-[#2E8B57] underline cursor-pointer"
                >
                  Reset
                </button>
              </div>
            )}
          </div>

          {/* 2. Rich Multi-Card Smart Response Template (UGC Santai + Marketing Profesional) */}
          <div className="space-y-5">
            {/* Banner Headline of the Active Template */}
            <div className="rounded-3xl bg-white p-6 border border-slate-200/80 space-y-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E8F5EE] text-[#113628] text-[11px] font-extrabold tracking-wide">
                  {activeTemplate.badgeText}
                </span>
                <span className="text-xs font-bold text-[#2E8B57] flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Rekomendasi Terverifikasi CPOTB & BPOM TR</span>
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[#13221B] leading-snug">
                {activeTemplate.headline}
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
                {/* LEFT CARD (6 cols): Pengalaman Pelanggan */}
                <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#F9FCFA] to-[#E8F5EE]/70 p-4 sm:p-5 border border-[#2E8B57]/25 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-2xl bg-[#113628] text-[#5CC489] font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs">
                          {activeTemplate.ugcStory.creatorName.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <p className="text-xs sm:text-sm font-extrabold text-[#13221B]">
                              {activeTemplate.ugcStory.creatorName}
                            </p>
                            <span className="px-2 py-0.5 rounded-full bg-[#113628] text-white text-[10px] font-bold">
                              Pembeli Terverifikasi
                            </span>
                          </div>
                          <p className="text-[11px] text-[#64748B] font-medium truncate">
                            {activeTemplate.ugcStory.creatorRole} ·{' '}
                            {activeTemplate.ugcStory.city}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5 text-[#C89B3C] shrink-0">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className="w-3.5 h-3.5 fill-[#C89B3C] text-[#C89B3C]"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Hook Quote */}
                    <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 relative">
                      <Quote className="w-4 h-4 text-[#2E8B57] mb-1" />
                      <p className="text-xs sm:text-sm font-extrabold text-[#113628] leading-relaxed">
                        {activeTemplate.ugcStory.hookQuote}
                      </p>
                    </div>

                    {/* Customer Review Body */}
                    <p className="text-xs sm:text-sm text-[#13221B] leading-relaxed">
                      {activeTemplate.ugcStory.storyBody}
                    </p>
                  </div>

                  {/* Practical Consumption Tip */}
                  <div className="p-3.5 rounded-2xl bg-[#113628] text-white text-xs space-y-1">
                    <p className="font-extrabold text-[#5CC489] flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 fill-[#5CC489] shrink-0" />
                      <span>Saran Konsumsi Pelanggan:</span>
                    </p>
                    <p className="text-white/90 leading-relaxed">
                      {activeTemplate.ugcStory.favoriteTip}
                    </p>
                  </div>
                </div>

                {/* RIGHT CARD (6 cols): Detail Bahan & Standar Mutu */}
                <div className="lg:col-span-6 rounded-3xl bg-[#113628] text-white p-4 sm:p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C89B3C] flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#5CC489] shrink-0" />
                        <span>DETAIL BAHAN &amp; STANDAR MUTU</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-bold text-[#A7F3D0] leading-relaxed">
                      {activeTemplate.professionalMarketing.valueProposition}
                    </p>

                    <p className="text-xs text-white/85 leading-relaxed">
                      {activeTemplate.professionalMarketing.phytochemicalAnalysis}
                    </p>

                    {/* Key Herbs Breakdown */}
                    <div className="space-y-2 pt-1">
                      {activeTemplate.professionalMarketing.keyHerbs.map(
                        (herb, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-2xl bg-white/10 border border-white/10"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-1">
                              <span className="text-xs font-extrabold text-white">
                                {herb.name}
                              </span>
                              <span className="text-[11px] italic text-[#C89B3C] font-semibold">
                                {herb.latin}
                              </span>
                            </div>
                            <p className="text-[11px] text-white/80 mt-0.5">
                              {herb.benefit}
                            </p>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/15 flex items-center gap-2 text-[11px] font-bold text-[#5CC489]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {activeTemplate.professionalMarketing.qualityGuarantee}
                    </span>
                  </div>
                </div>
              </div>

              {/* Daily Ritual Schedule & Lifestyle Booster */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 space-y-1">
                  <p className="text-xs font-extrabold text-[#113628] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#2E8B57]" />
                    <span>Ritual Pagi / Siang</span>
                  </p>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {activeTemplate.dailyRitual.morning}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F9FCFA] border border-slate-200/80 space-y-1">
                  <p className="text-xs font-extrabold text-[#113628] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#C89B3C]" />
                    <span>Ritual Sore / Malam</span>
                  </p>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {activeTemplate.dailyRitual.evening}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#E8F5EE]/70 border border-[#2E8B57]/20 space-y-1.5">
                  <p className="text-xs font-extrabold text-[#113628]">
                    Tips Pendamping Hasil Maksimal:
                  </p>
                  <ul className="space-y-1 text-[11px] text-[#13221B] list-disc list-inside">
                    {activeTemplate.dailyRitual.lifestyleBooster.map(
                      (tip, i) => (
                        <li key={i}>{tip}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* Recommended Products with 1-Click Eceran & Paket Mitra Action */}
              <div className="pt-3 border-t border-slate-200/80 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#13221B]">
                    Rekomendasi Produk & Paket Mitra untuk Topik Ini:
                  </h3>
                  <span className="text-[11px] font-semibold text-[#64748B]">
                    {activeTemplate.safetyNotice}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeTemplate.recommendedProductIds.map((pid) => {
                    const prod = products.find((p) => p.id === pid);
                    if (!prod) return null;

                    const prodImg =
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

                    const mitraSize = prod.sizes.find((s) =>
                      s.label.toLowerCase().includes('mitra')
                    );
                    const mitraPrice = mitraSize
                      ? calculateUnitPrice(
                          prod.price,
                          0,
                          mitraSize.priceMultiplier
                        )
                      : prod.price * 7.5;

                    return (
                      <div
                        key={prod.id}
                        className="p-4 rounded-3xl bg-[#F9FCFA] border border-slate-200/90 flex flex-col justify-between gap-3.5 hover:border-[#2E8B57]/50 transition-colors"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={prodImg}
                            alt={prod.name}
                            loading="lazy"
                            decoding="async"
                            onClick={() => openProductDetail(prod.id)}
                            className="w-20 h-20 rounded-2xl object-cover bg-[#E8F5EE] shrink-0 cursor-pointer"
                          />
                          <div className="min-w-0 flex-1 space-y-1">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2E8B57]">
                              {prod.category} · {prod.bpomNumber}
                            </span>
                            <h4
                              onClick={() => openProductDetail(prod.id)}
                              className="text-sm font-extrabold text-[#13221B] truncate hover:text-[#2E8B57] cursor-pointer"
                            >
                              {prod.name}
                            </h4>
                            <p className="text-xs text-[#64748B] line-clamp-2">
                              {prod.shortDescription}
                            </p>
                            <div className="flex items-center gap-2 pt-0.5">
                              <span className="text-sm font-extrabold text-[#113628] tabular-nums">
                                {formatRupiah(prod.price)}
                              </span>
                              <span className="text-[11px] font-bold text-[#C89B3C]">
                                · Paket Mitra 10 Pcs: {formatRupiah(mitraPrice)}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => addToCart(prod)}
                            className="min-h-[40px] px-3 rounded-full bg-[#113628] hover:bg-[#194c38] text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5 text-[#5CC489]" />
                            <span>+ Beli Eceran</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              addToCart(
                                prod,
                                prod.variants[0]?.name,
                                mitraSize?.label ?? prod.sizes[0]?.label,
                                1,
                                true
                              )
                            }
                            className="min-h-[40px] px-3 rounded-full bg-[#E8F5EE] hover:bg-[#d7ede1] text-[#113628] text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Users className="w-3.5 h-3.5 text-[#2E8B57]" />
                            <span>+ Paket Mitra (10x)</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
};
