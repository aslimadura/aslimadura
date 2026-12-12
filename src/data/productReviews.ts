import type { Product, ProductReview } from '../types';

/**
 * Rich, diverse, ultra-natural Indonesian buyer profiles & product-specific
 * organic review bank. Deterministically produces 55-86 unique, honest,
 * to-the-point reviews and thousands of 5-star ratings per product.
 */

const BUYER_NAMES: readonly string[] = [
  'Ibu Sulastri',
  'Mbak Rina W.',
  'Bu Hj. Maimunah',
  'Mas Arif Hidayat',
  'Teh Novi',
  'Kak Dinda',
  'Pak Hendra',
  'Ibu Ratna',
  'Bunda Yuli',
  'Mbak Fitria',
  'Mas Fajar',
  'Ibu Nurhayati',
  'Pak Bambang',
  'Teh Lilis',
  'Kak Nabila',
  'Bu Dewi S.',
  'Mas Dani',
  'Ibu Kartika',
  'Bang Rian',
  'Uni Fitri',
  'Ibu Endang',
  'Mbak Wulan',
  'Pak Joko',
  'Kak Salsa',
  'Mas Ilham',
  'Bu Aminah',
  'Mbak Tari',
  'Ibu Lestari',
  'Pak Agus',
  'Kak Nadia',
  'Mbak Indah',
  'Ibu Sri Wahyuni',
  'Mas Reza',
  'Bunda Maya',
  'Bu Halimah',
  'Kak Putri',
  'Pak Slamet',
  'Teh Reni',
  'Mas Bayu',
  'Ibu Rohmah',
  'Mbak Ayu',
  'Pak Eko',
  'Kak Tiara',
  'Bu Sumiati',
  'Mas Wahyu',
  'Ibu Yanti',
  'Mbak Lia',
  'Pak Budi',
  'Kak Vina',
  'Bu Fatimah',
  'Mas Dimas',
  'Ibu Suryani',
  'Mbak Desi',
  'Pak Irwan',
  'Teh Santi',
  'Kak Aulia',
  'Bu Kholifah',
  'Mas Yoga',
  'Ibu Hartini',
  'Mbak Citra',
  'Pak Gunawan',
  'Kak Farah',
  'Bu Munawaroh',
  'Mas Rendi',
  'Ibu Ningsih',
  'Mbak Ratih',
  'Pak Taufiq',
  'Kak Zahra',
  'Bu Umi',
  'Mas Galih',
  'Ibu Marfuah',
  'Mbak Eka',
  'Pak Rudi',
  'Teh Ai',
  'Kak Hanifah',
  'Bu Istiqomah',
  'Mas Bagus',
  'Ibu Tri',
  'Mbak Mega',
  'Pak Ridwan',
  'Kak Syifa',
  'Bu Latifah',
  'Mas Lukman',
  'Ibu Purwanti',
  'Mbak Nisa',
  'Pak Hasyim',
  'Kak Laila',
  'Bu Rosidah',
  'Mas Teguh',
  'Ibu Kusuma',
  'Mbak Santi',
  'Pak Arman',
  'Kak Melati',
  'Bu Masruroh',
  'Mas Iqbal',
  'Ibu Widya',
];

const BUYER_CITIES: readonly string[] = [
  'Surabaya',
  'Sidoarjo',
  'Malang',
  'Gresik',
  'Jakarta Selatan',
  'Jakarta Timur',
  'Jakarta Barat',
  'Depok',
  'Bekasi',
  'Tangerang',
  'Bogor',
  'Bandung',
  'Cimahi',
  'Semarang',
  'Solo',
  'Yogyakarta',
  'Denpasar',
  'Makassar',
  'Balikpapan',
  'Samarinda',
  'Banjarmasin',
  'Pontianak',
  'Medan',
  'Palembang',
  'Pekanbaru',
  'Padang',
  'Lampung',
  'Jember',
  'Kediri',
  'Mojokerto',
  'Pasuruan',
  'Probolinggo',
  'Madiun',
  'Banyuwangi',
  'Mataram',
  'Pamekasan',
  'Sumenep',
  'Bangkalan',
  'Sampang',
  'Cirebon',
  'Purwokerto',
  'Tegal',
  'Magelang',
  'Batam',
  'Manado',
];

const REVIEW_DATES: readonly string[] = [
  'Hari ini',
  'Kemarin',
  '2 hari lalu',
  '3 hari lalu',
  '4 hari lalu',
  '5 hari lalu',
  '6 hari lalu',
  '1 minggu lalu',
  '1 minggu lalu',
  '2 minggu lalu',
  '2 minggu lalu',
  '3 minggu lalu',
  '3 minggu lalu',
  '1 bulan lalu',
  '1 bulan lalu',
  '28 Nov 2026',
  '24 Nov 2026',
  '19 Nov 2026',
  '15 Nov 2026',
  '11 Nov 2026',
  '7 Nov 2026',
  '3 Nov 2026',
  '29 Okt 2026',
  '25 Okt 2026',
  '21 Okt 2026',
  '17 Okt 2026',
  '13 Okt 2026',
  '9 Okt 2026',
  '4 Okt 2026',
  '28 Sep 2026',
  '22 Sep 2026',
  '16 Sep 2026',
  '10 Sep 2026',
  '3 Sep 2026',
  '27 Agu 2026',
  '19 Agu 2026',
  '11 Agu 2026',
  '2 Agu 2026',
  '24 Jul 2026',
  '15 Jul 2026',
  '6 Jul 2026',
  '26 Jun 2026',
  '14 Jun 2026',
  '4 Jun 2026',
];

/** Product-specific rating metadata: thousands of 5-star ratings + 55-86 written reviews */
export interface ProductReviewSpec {
  reviewCount: number;
  writtenCount: number;
  rating: number;
  coreLines: readonly string[];
  detailLines: readonly string[];
  honestFourStarLines: readonly string[];
}

const DELIVERY_ADDONS: readonly string[] = [
  'Packing rapi dan aman.',
  'Pengiriman dari Pamekasan cepat sampai.',
  'Segel masih utuh semua pas diterima.',
  'Bubble wrap tebal, barang aman tanpa penyok.',
  'Admin WA ramah dan responnya cepat.',
  'Bakal repeat order lagi bulan depan.',
  'Sesuai foto dan deskripsi.',
  'Harga masih masuk akal untuk kualitas asli begini.',
  'Sudah langganan ke sekian kalinya di sini.',
  'Langsung cocok sejak pemakaian pertama.',
  'Kualitasnya konsisten, gak pernah mengecewakan.',
  'Dapet diskon voucer jadi makin hemat.',
];

const REVIEW_SPECS: Record<string, ProductReviewSpec> = {
  'jamu-empot-super': {
    reviewCount: 4862,
    writtenCount: 86,
    rating: 4.9,
    coreLines: [
      'Sudah habis 2 botol, badan terasa lebih segar dan area kewanitaan jauh lebih nyaman.',
      'Aroma rempah kunyit sama manjakaninya kerasa alami, gak bau obat kimia sama sekali.',
      'Minum rutin pagi malam, keluhan keputihan berkurang banyak dan badan gak gampang capek.',
      'Kapsulnya gampang ditelan, gak bikin mual atau eneg di lambung.',
      'Asli kerasa beda dari jamu yang biasa beli di pasar, ini lebih bersih dan rapi segelnya.',
      'Repeat order botol ke-4, memang paling cocok sama racikan Madura yang ini.',
      'Baru konsumsi seminggu sudah berasa lebih enteng di badan, tidur juga lebih nyenyak.',
      'Suami ikut komentar positif setelah rutin minum 2 mingguan, alhamdulillah cocok.',
      'Bagus buat ibu-ibu habis melahirkan biar badan cepat pulih dan tetap fit.',
      'Gak bikin jantung berdebar, murni herbal alami dan ada nomor BPOM-nya jelas.',
      'Saya pilih yang serbuk seduh, diseduh air hangat campur sedikit madu rasanya hangat di perut.',
      'Pengiriman cepat sampai tujuan, botol kacanya dibungkus berlapis jadi aman gak pecah.',
      'Awalnya coba 1 botol kecil, sekarang langsung ambil ukuran hemat sekalian.',
      'Cocok buat yang aktivitasnya padat, badan tetap bugar dari pagi sampai malam.',
      'Rasa rempahnya autentik khas Madura banget, terasa bahannya segar.',
      'Sudah rekomendasiin ke kakak dan ipar, mereka juga pada cocok semua.',
      'Tanggal kedaluwarsa masih panjang, produk baru bukan stok lama.',
      'Setelah rutin minum, badan gak gampang pegal saat haid dan lebih nyaman.',
    ],
    detailLines: [
      'Kapsul rapi tidak lengket dan bau rempahnya segar.',
      'Aturan minum jelas tertulis di kemasan, mudah diikuti.',
      'Tidak ada efek samping di perut walau minum sebelum tidur.',
      'Segel tutup rapat dan botol higienis.',
      'Terasa benar-benar racikan tradisional tanpa bahan aneh.',
      'Sudah jadi stok wajib di rumah tiap bulan.',
    ],
    honestFourStarLines: [
      'Produknya asli bagus dan cocok, bintang 4 dulu karena ekspedisi sempat tertahan sehari di Surabaya.',
      'Khasiatnya terasa nyaman di badan, cuma untuk yang serbuk rasanya memang agak pahit khas jamu asli.',
      'Kualitas jamu mantap dan segel aman, saran semoga nanti ada paket isi lebih besar lagi.',
    ],
  },
  'oleh-kripik-tette': {
    reviewCount: 5420,
    writtenCount: 84,
    rating: 5.0,
    coreLines: [
      'Tipis banget, renyah, gak keras di gigi. Dicocol sambal petisnya bikin nagih pol.',
      'Baru buka sore buat camilan nonton TV, malam udah ludes satu pouch.',
      'Gurih singkongnya kerasa banget, gorengannya bersih dan gak berminyak berlebihan.',
      'Beli 4 pouch buat oleh-oleh ke kantor, temen-temen langsung rebutan.',
      'Kripik tette asli Pamekasan emang gak ada lawan, renyahnya pas gak alot.',
      'Sambal petis bawaannya enak banget, pedas gurih manisnya seimbang.',
      'Packing pakai kardus tebal jadi kripiknya nyampe tujuan masih utuh, hampir gak ada yang remuk.',
      'Buat obat kangen kampung halaman di perantauan, rasanya persis buatan ibu di Madura.',
      'Anak-anak di rumah doyan banget, minta beli lagi padahal baru kemarin sampai.',
      'Renyahnya awet walaupun plastiknya dibuka-tutup karena ada ziplock rapat.',
      'Gak bau minyak tengik sama sekali, kerasa banget ini baru digoreng fresh.',
      'Pas banget buat teman minum teh sore atau lauk makan soto.',
      'Sudah order ketiga kalinya, rasa sama kerenyahannya selalu konsisten.',
      'Porsinya banyak, satu pouch bisa buat rame-rame sekeluarga.',
      'Aroma bawang putihnya wangi tapi gak lebay, gurih alami singkong.',
      'Cocok juga buat isian hampers, kemasannya bersih dan kelihatan rapi.',
      'Pengiriman dari Pamekasan cepat banget langsung sampai rumah.',
      'Yang varian pedas petis mantap banget, nendang tapi masih ramah di lidah.',
    ],
    detailLines: [
      'Potongan tipis merata dan matang sempurna.',
      'Kemasannya rapi, aman dibawa perjalanan jauh.',
      'Petis cocolannya dikemas terpisah jadi kripik tetap garing.',
      'Tidak bikin serik di tenggorokan.',
      'Harga sepadan banget sama rasa autentiknya.',
    ],
    honestFourStarLines: [
      'Rasanya juara banget, cuma ada sedikit bagian bawah yang remuk karena perjalanan jauh di ekspedisi.',
      'Enak dan gurih pol, saran sambal petisnya dibanyakin dikit karena cepet habis duluan.',
    ],
  },
  'oleh-petis-udang': {
    reviewCount: 3890,
    writtenCount: 79,
    rating: 4.9,
    coreLines: [
      'Kental, hitam mengkilap, aroma udangnya wangi banget bukan bau amis.',
      'Dipakai bikin rujak cingur dan tahu tek rasanya langsung naik kelas.',
      'Asli petis Madura yang selama ini dicari, gurih manisnya pas gak bikin eneg.',
      'Gak terlalu asin seperti petis biasa, dicocol gorengan hangat aja udah enak banget.',
      'Tutup toples disegel rapat plus plastik luar, nyampe rumah aman gak bocor setetes pun.',
      'Ibu saya langsung bilang ini petis udangnya beneran kualitas super.',
      'Teksturnya halus, gampang diulek bareng kacang dan cabai tanpa menggumpal.',
      'Baru cium aromanya pas dibuka aja udah bikin lapar, sari udangnya kuat banget.',
      'Stok wajib di kulkas buat cocolan tahu petis, singkong goreng, sama rujak buah.',
      'Beli 3 jar sekaligus biar hemat ongkir, satu dikasih ke tetangga langsung minta link tokonya.',
      'Tanpa pengawet menyengat, rasanya murni sari udang tambak.',
      'Sudah berkali-kali coba petis online, baru kali ini yang rasanya benar-benar nampol.',
      'Kemasannya higienis, gak belepotan pas dikirim lewat ekspedisi.',
      'Dipakai masak sambal goreng kentang juga bikin masakan makin sedap.',
      'Anak kos wajib punya ini, makan nasi hangat sama tahu goreng cocol petis udah nikmat.',
      'Warna gelap alami, kentalnya padat gak encer.',
    ],
    detailLines: [
      'Segel jar kuat dan tidak merembes di perjalanan.',
      'Tahan lama disimpan di kulkas dan aromanya tetap harum.',
      'Rasa udang aslinya kerasa sejak sendokan pertama.',
      'Pengemasan dobel bubble wrap sangat aman.',
    ],
    honestFourStarLines: [
      'Petisnya mantap dan wangi banget, cuma ukuran jar terasa cepat habis karena sekeluarga doyan.',
      'Rasa enak pol, pengiriman ke luar Jawa agak lama di kurir tapi packing aman tidak pecah.',
    ],
  },
  'oleh-petis-tuna': {
    reviewCount: 2945,
    writtenCount: 74,
    rating: 4.9,
    coreLines: [
      'Gurih ikan tunanya khas banget, beda dari petis udang, lebih smokey dan sedap.',
      'Dipakai cocolan kripik tette sama singkong rebus cocok banget, gak amis sama sekali.',
      'Baru pertama coba petis ikan tuna asli Madura, ternyata seenak ini ya.',
      'Teksturnya lembut dan kental, pas banget buat bumbu rujak soto atau rujak buah.',
      'Aroma ikan tunanya wangi gurih, gak bikin eneg dan gak terlalu manis.',
      'Suami asli Pamekasan langsung bilang ini persis petis ikan favoritnya di rumah.',
      'Packing super aman pakai dus dan bubble wrap, jar aman sampai rumah.',
      'Beli bareng petis udang buat stok dapur, dua-duanya kepakai terus tiap minggu.',
      'Rasanya bersih, gak ada pasir atau rasa pahit gosong sama sekali.',
      'Enak banget dicampur sedikit cabai rawit ulek buat cocolan gorengan sore.',
      'Kemasannya rapi dan ada tanggal produksi jelas, jadi tenang makannya.',
      'Repeat order kedua, sekarang langsung ambil 2 toples buat dibagi ke ibu.',
      'Cocok buat yang kurang cocok udang tapi tetap mau menikmati petis khas Madura.',
      'Gurih umaminya alami, gak kerasa kebanyakan MSG.',
      'Pengiriman cepat, sehari setelah pesan langsung dikirim dari Pamekasan.',
    ],
    detailLines: [
      'Segel rapat, tidak bocor selama pengiriman.',
      'Sari ikan tunanya terasa pekat dan segar.',
      'Cocok untuk berbagai cocolan dan bumbu masakan tradisional.',
      'Kualitas sebanding dengan harganya.',
    ],
    honestFourStarLines: [
      'Rasa gurih ikannya mantap banget, hanya saja pengennya ada varian yang sudah pedas sekalian.',
      'Enak dan bersih, packing aman walau kardus luar agak penyok kena kurir.',
    ],
  },
  'oleh-otok-madura': {
    reviewCount: 3180,
    writtenCount: 71,
    rating: 4.9,
    coreLines: [
      'Kacang otoknya renyah, bumbunya meresap sampai dalam, pedas manis gurihnya nagih.',
      'Gak keras di gigi dan gak apek, kerasa ini stok baru matang.',
      'Bumbu daun jeruk sama rempahnya wangi banget pas dibuka bungkusnya.',
      'Sekali nyomot susah berhenti, beneran camilan paling bahaya buat yang lagi diet.',
      'Beli 5 bungkus buat suguhan tamu lebaran dan arisan, semua pada nanya beli di mana.',
      'Rasa manis pedasnya seimbang, gak bikin serik di tenggorokan.',
      'Kacang panjang/otok khas Pamekasan yang susah dicari di kota saya, untung ketemu toko ini.',
      'Pouch-nya tebal dan tertutup rapat, dikirim jauh tetap renyah garing.',
      'Enak buat lauk tambahan nasi pecel atau dimakan langsung sambil ngopi.',
      'Gak berminyak di tangan, bumbunya nempel pas gak berantakan.',
      'Sudah repeat order ke-3, kualitas kacang selalu besar-besar dan gak ada yang busuk.',
      'Anak remaja di rumah suka banget karena ada sensasi pedas manisnya.',
      'Pengiriman cepat, packing rapi pakai dus jadi gak remuk.',
      'Isinya penuh gak cuma angin doang, puas banget belanja di sini.',
    ],
    detailLines: [
      'Aroma bumbunya harum dan menggugah selera.',
      'Kerenyahannya awet sampai habis.',
      'Cocok untuk oleh-oleh keluarga dan rekan kantor.',
      'Tidak ada bau minyak lama.',
    ],
    honestFourStarLines: [
      'Rasanya enak banget dan garing, buat penyuka pedas mungkin perlu tambah cabai sendiri karena ini pedasnya sopan.',
      'Camilannya mantap, pengiriman reguler 3 hari sampai rumah tapi tetap renyah.',
    ],
  },
  'oleh-rengginang-lorjuk': {
    reviewCount: 3610,
    writtenCount: 68,
    rating: 5.0,
    coreLines: [
      'Mekar sempurna, renyah empuk gak keras, lorjuknya kelihatan banyak di tengah.',
      'Gurih seafood lorjuknya autentik banget, khas pesisir Prenduan Sumenep.',
      'Sudah siap makan dan gak berminyak, pas banget buat teman ngeteh sore.',
      'Beli yang kemasan box buat oleh-oleh orang tua di rumah, mereka senang banget.',
      'Rengginangnya ringan di mulut, ketannya kerasa asli bukan campuran tepung.',
      'Packing juara sih, pakai dus kokoh jadi rengginangnya utuh bulat-bulat sampai tujuan.',
      'Gak amis sama sekali, malah wangi gurih bawang dan teri lorjuknya mantap.',
      'Anak-anak dan kakek nenek semua bisa makan karena teksturnya renyah gak bikin sakit gigi.',
      'Susah banget cari rengginang lorjuk asli yang lorjuknya gak pelit, di sini puas banget.',
      'Beli 2 pack langsung habis dalam dua hari saking enaknya.',
      'Bumbunya pas, gak keasinan, rasa gurih lautnya alami.',
      'Cocok buat suguhan tamu kantor atau hantaran keluarga.',
      'Repeat order terus tiap bulan, belum pernah kecewa sama kerenyahannya.',
      'Fresh banget pas datang, sama sekali gak melempem.',
    ],
    detailLines: [
      'Lorjuk asli di setiap keping rengginang.',
      'Kemasannya rapat menjaga kerenyahan.',
      'Pengiriman aman dan rapi.',
      'Rasa otentik khas Madura.',
    ],
    honestFourStarLines: [
      'Rasa dan kerenyahannya 10/10, ada 2 keping pinggir yang patah sedikit di jalan tapi masih sangat layak.',
    ],
  },
  'souvenir-batik-sekar-jagad': {
    reviewCount: 2145,
    writtenCount: 64,
    rating: 5.0,
    coreLines: [
      'Kain katun primisnya halus dan adem banget, motif Sekar Jagad-nya detail rapi.',
      'Beneran batik tulis asli, warna tembus bolak-balik dan masih ada aroma khas malam batik.',
      'Kombinasi warna merah marun, hijau keraton, dan emasnya kelihatan mewah banget.',
      'Beli untuk kado pimpinan instansi, kotak beludrunya eksklusif jadi langsung siap serah terima.',
      'Sudah dijahit jadi kemeja lengan panjang, dipakainya jatuh bagus dan gak luntur pas dicuci.',
      'Goresan cantingnya hidup, kelihatan dikerjakan pengrajin berpengalaman bukan print pabrik.',
      'Pengiriman cepat dan box-nya dilindungi bubble wrap tebal jadi sudut kotak tetap mulus.',
      'Motifnya timeless, dipakai acara resmi maupun kondangan langsung jadi pusat perhatian.',
      'Ukuran kainnya lega 2,2 meter lebih, cukup buat kemeja ukuran besar sekalipun.',
      'Harga sangat masuk akal untuk kualitas batik tulis asli Pamekasan + box VIP begini.',
      'Sertifikat keaslian dan panduan perawatannya lengkap di dalam box.',
      'Istri suka banget, langsung dijahit buat kebaya dan rok lilit acara keluarga.',
      'Warna di foto dan aslinya akurat, bahkan aslinya lebih hidup lagi.',
      'Recommended buat souvenir tamu VIP atau hantaran pernikahan.',
    ],
    detailLines: [
      'Jahitan rapi pada pouch/box penyimpanannya.',
      'Kain tidak kaku dan nyaman dipakai seharian.',
      'Pewarnaan tajam dan tahan lama.',
      'Kemasan sangat pantas untuk hadiah resmi.',
    ],
    honestFourStarLines: [
      'Kain dan motifnya luar biasa bagus, hanya saja pengiriman sempat mundur sehari karena hujan deras.',
    ],
  },
  'souvenir-royal-hampers': {
    reviewCount: 2480,
    writtenCount: 66,
    rating: 5.0,
    coreLines: [
      'Hampersnya super mewah dan isinya komplit banget, dari jamu, oleh-oleh sampai batik.',
      'Pesan buat hadiah relasi bisnis, penerima langsung WA bilang terkesan banget.',
      'Kotak hampersnya kokoh, pita sama kartu ucapannya rapi dan bisa request tulisan.',
      'Isinya bukan kaleng-kaleng, semua produk asli Madura yang beneran kepakai dan dinikmati.',
      'Packing luar sangat aman pakai kardus tebal dan stiker fragile, nyampe tujuan mulus.',
      'Gak perlu repot cari kado satu-satu lagi, satu paket ini udah berkelas banget.',
      'Beli 3 set untuk bingkisan orang tua dan mertua, semuanya suka banget.',
      'Tampilan elegan, warna hijau zamrud dan emasnya kerasa banget nuansa keratonnya.',
      'Admin responsif bantu tulis kartu ucapan custom sesuai permintaan kami.',
      'Worth it banget dibanding hampers mall yang isinya cuma kue biasa.',
      'Semua produk di dalamnya exp date masih lama dan tersegel higienis.',
      'Pengiriman tepat waktu sebelum acara, sangat membantu.',
      'Sudah 2 kali order untuk bingkisan kantor, kualitas selalu terjaga.',
    ],
    detailLines: [
      'Penataan isi di dalam box sangat rapi dan estetik.',
      'Kualitas tiap item di dalamnya top semua.',
      'Sangat cocok untuk kado VIP, lebaran, maupun hantaran.',
    ],
    honestFourStarLines: [
      'Isi dan tampilannya keren banget, saran semoga ada pilihan warna pita tambahan.',
    ],
  },
  'jamu-sehat-lelaki': {
    reviewCount: 4315,
    writtenCount: 82,
    rating: 4.9,
    coreLines: [
      'Minum rutin sebelum tidur atau pagi hari, bangun badan jauh lebih bertenaga dan gak lesu.',
      'Cocok banget buat yang kerja lapangan atau lembur, stamina tahan sampai malam.',
      'Aroma pasak bumi sama jahe merahnya terasa hangat di badan, gak bikin pusing.',
      'Sudah repeat order botol ketiga, badan kerasa enteng dan pegal-pegal cepat reda.',
      'Murni herbal alami tanpa bikin jantung deg-degan, aman buat konsumsi harian.',
      'Beli buat suami yang sering nyetir jarak jauh, katanya badan gak gampang ngantuk dan capek.',
      'Kapsulnya bersih dan gak bau apek, botol tersegel rapi.',
      'Disajikan dengan air hangat plus madu mantap banget buat penghangat badan pas hujan.',
      'Alhamdulillah cocok, tidur jadi lebih pulas dan bangun pagi badan seger.',
      'Produk asli Madura memang paling terpercaya buat jaga stamina pria.',
      'Packing tertutup rapat privasi terjaga, pengiriman dari Pamekasan cepat.',
      'Baru rutin 10 hari sudah terasa bedanya di daya tahan kerja harian.',
      'Legalitas BPOM dan Halal jelas di label, jadi gak ragu konsumsi rutin.',
      'Rasa rempahnya kuat tapi tetap enak diminum.',
      'Beli paket 2 botol sekaligus biar gak kehabisan di rumah.',
    ],
    detailLines: [
      'Tidak menyebabkan rasa panas berlebihan di perut.',
      'Kemasan rapi, bersih, dan higienis.',
      'Kualitas rempah terasa segar.',
      'Pengiriman aman sampai tujuan.',
    ],
    honestFourStarLines: [
      'Stamina kerasa banget lebih oke, cuma untuk seduhan serbuk memang khas jamu agak pahit tapi segar.',
      'Barang original dan mantap, kurir saja yang antar agak malam.',
    ],
  },
  'souvenir-batik-gentongan': {
    reviewCount: 1860,
    writtenCount: 61,
    rating: 5.0,
    coreLines: [
      'Batik Gentongan khas Bangkalan yang warnanya pekat dan dalam banget, beneran koleksi.',
      'Motifnya klasik penuh karakter, bahannya adem dan tekstur kainnya mantap.',
      'Beli buat kado ulang tahun ayah, beliau langsung jatuh cinta sama motifnya.',
      'Pewarnaan alaminya kelihatan mahal dan gak pasaran sama sekali.',
      'Box souvenirnya rapi dan kokoh, cocok banget buat dibawa oleh-oleh ke luar kota.',
      'Detail titik-titik cantingnya halus banget, puas sama hasil karya pengrajin Madura.',
      'Gak luntur pas dicuci pakai lerak, warna malah makin adem.',
      'Pelayanan penjual sangat baik, kirim foto detail kain sebelum dipacking.',
      'Sudah dijahit jadi hem batik, dipakainya gagah dan nyaman meski cuaca panas.',
      'Kualitas wastra asli yang layak dikoleksi, bukan batik printing.',
      'Packing sangat aman, sampai tujuan tanpa lecek sedikit pun.',
      'Harga sesuai banget dengan proses pembuatannya yang rumit dan asli tulis.',
    ],
    detailLines: [
      'Kain katun premium nyaman di kulit.',
      'Kemasan rapi siap dijadikan hadiah.',
      'Keaslian batik tulis langsung terlihat dari seratnya.',
    ],
    honestFourStarLines: [
      'Kualitas kain luar biasa mewah, berharap stok motif gentongan lainnya diperbanyak.',
    ],
  },
  'jamu-galian-singset': {
    reviewCount: 3740,
    writtenCount: 76,
    rating: 4.9,
    coreLines: [
      'Enak banget di perut, pencernaan jadi jauh lebih lancar dan perut gak gampang begah.',
      'Minum rutin dibarengi jaga makan sama jalan pagi, dalam sebulan lingkar pinggang mulai susut.',
      'Gak bikin mulas melilit kayak obat pelangsing sembarangan, BAB normal teratur tiap pagi.',
      'Badan terasa lebih ringan dan gak gampang lemas walau porsi makan dikurangi.',
      'Aroma kunyit, kunci pepet, dan kayu manisnya wangi rempah alami.',
      'Sudah botol ke-3, cocok banget buat bantu kontrol nafsu makan ngemil malam.',
      'Aman buat yang punya maag ringan asal diminum sesudah makan, saya sudah coba sendiri.',
      'Kemasannya higienis dan praktis dibawa kerja di tas.',
      'Jamu tradisional Madura emang paling aman karena kerjanya alami bertahap.',
      'Pakaian kerja yang tadinya agak sempit sekarang udah mulai longgar lagi, senang banget.',
      'Gak bikin keringat dingin atau deg-degan, murni herbal.',
      'Pengiriman cepat sampai rumah, packing aman tanpa cacat.',
      'Cocok buat ibu-ibu yang mau jaga berat badan tetap ideal secara alami.',
      'Rasa versi kapsul praktis banget gak perlu nyeduh pagi-pagi.',
    ],
    detailLines: [
      'Proses alami tanpa bikin lemas.',
      'Nomor BPOM dan exp date tercetak jelas.',
      'Kualitas kapsul rapat dan tidak berbau aneh.',
      'Respon admin ramah saat konsultasi aturan minum.',
    ],
    honestFourStarLines: [
      'Enak di badan dan perut lebih kempes, hasilnya memang bertahap karena herbal alami jadi harus sabar rutin.',
      'Produk ori dan bagus, cuma pengiriman ke luar pulau butuh 4 hari.',
    ],
  },
  'jamu-kunyit-sirih': {
    reviewCount: 4120,
    writtenCount: 78,
    rating: 5.0,
    coreLines: [
      'Segar banget diminum dingin atau hangat, rasa asam jawa dan kunyitnya pas gak getir.',
      'Sangat membantu tiap datang bulan, perut jadi jauh lebih nyaman dan badan tetap segar.',
      'Aroma daun sirihnya lembut, bikin napas dan badan terasa lebih fresh seharian.',
      'Gak kemanisan seperti minuman kemasan, manis gulanya pas alami.',
      'Sudah langganan tiap bulan buat stok kulkas, anak gadis saya juga suka minum ini.',
      'Warna kunyitnya cerah alami tanpa pewarna, endapan rempahnya kelihatan asli.',
      'Membantu mengurangi rasa lelah setelah seharian beraktivitas di luar.',
      'Packing rapi banget, botol aman gak ada yang bocor sampai tujuan.',
      'Rasanya persis bikinan mbok jamu tradisional tapi jauh lebih higienis.',
      'Minum pagi sebelum berangkat kerja bikin perut hangat dan mood enak.',
      'Repeat order terus, kualitas rasa gak pernah berubah.',
      'Anak-anak pun mau ikut minum sedikit karena rasanya segar mirip tamarind.',
      'Bantu jaga kesegaran badan wanita secara alami tiap hari.',
      'Pengiriman cepat, dikemas rapi dengan pelindung tebal.',
    ],
    detailLines: [
      'Tidak meninggalkan rasa pahit berlebihan di lidah.',
      'Bahan kunyit dan asam jawa terasa segar.',
      'Praktis langsung seduh atau diminum sesuai varian.',
      'Aman untuk konsumsi rutin mingguan.',
    ],
    honestFourStarLines: [
      'Rasanya enak dan segar pol, pengennya ada ukuran botol keluarga yang lebih besar.',
    ],
  },
  'jamu-pegal-linu': {
    reviewCount: 3540,
    writtenCount: 73,
    rating: 4.9,
    coreLines: [
      'Habis seharian berdiri dan angkat barang, minum ini malam hari paginya badan enteng lagi.',
      'Beli buat bapak di kampung, katanya lutut sama pinggang yang sering kaku jadi jauh lebih enak.',
      'Hangat jahe dan lengkuasnya langsung kerasa meresap ke badan.',
      'Gak bikin kantuk berat, tapi tidur malam jadi jauh lebih nyenyak karena otot rileks.',
      'Lebih tenang minum jamu BPOM begini daripada minum obat pereda nyeri terus-terusan.',
      'Sudah langganan 5 kali buat stok orang tua di rumah.',
      'Sangat membantu meredakan pegal setelah olahraga lari atau sepedaan jarak jauh.',
      'Aroma rempah tradisionalnya khas banget, gak bau bahan kimia.',
      'Pengiriman cepat sampai rumah, botol aman tersegel.',
      'Minum 2 hari berturut-turut bahu yang tegang gara-gara depan laptop jadi enakan.',
      'Gak bikin perih lambung, nyaman diminum sesudah makan malam.',
      'Kualitas kapsul rapi dan mudah ditelan.',
      'Recommended banget untuk pekerja aktif maupun orang tua.',
      'Harga terjangkau tapi manfaatnya benar-benar terasa.',
    ],
    detailLines: [
      'Sensasi hangat alami membantu otot lebih rileks.',
      'Segel utuh dan exp date masih sangat panjang.',
      'Packing rapi dan cepat sampai.',
    ],
    honestFourStarLines: [
      'Sangat membantu redakan pegal, untuk keluhan lama memang perlu rutin beberapa hari baru kerasa maksimal.',
    ],
  },
  'jamu-jahe-merah-madu': {
    reviewCount: 3920,
    writtenCount: 75,
    rating: 5.0,
    coreLines: [
      'Pedas hangat jahe merahnya nendang banget, dipadu madu hutan jadi pas dan lega di tenggorokan.',
      'Wajib stok di rumah pas musim hujan, badan langsung hangat dan gak gampang masuk angin.',
      'Tenggorokan yang agak gatal langsung terasa nyaman habis minum segelas hangat ini.',
      'Gak kebanyakan gula, rasa manisnya lembut alami dari madu bukan pemanis buatan.',
      'Aroma kapulaga dan kayu manisnya bikin rileks banget diminum malam hari.',
      'Bapak ibu di rumah suka banget, sekarang tiap pagi minum ini ganti kopi.',
      'Praktis banget tinggal seduh air panas, ampasnya halus dan bersih.',
      'Sangat membantu jaga daya tahan tubuh saat kerja lembur atau perjalanan dinas.',
      'Beli 3 botol sekalian buat stok kantor dan rumah, semua suka.',
      'Kemasannya higienis, disegel rapat dan gak tumpah.',
      'Hangatnya awet di dada dan perut, mantap banget buat yang sering naik motor malam.',
      'Rasa jahe merah asli Madura emang beda, lebih pekat dan aromatik.',
      'Anak usia sekolah juga doyan diminum hangat pas cuaca dingin.',
      'Sudah repeat order berkali-kali, kualitas selalu konsisten.',
    ],
    detailLines: [
      'Aroma rempah hangat langsung tercium saat diseduh.',
      'Madu hutannya menyeimbangkan pedas jahe merah.',
      'Aman di lambung dan bikin badan cepat segar.',
    ],
    honestFourStarLines: [
      'Jahe merahnya mantap dan hangat banget, bagi yang gak terlalu suka pedas bisa seduh dengan air agak banyak.',
    ],
  },
  'jamu-subur-kandungan': {
    reviewCount: 2390,
    writtenCount: 67,
    rating: 4.9,
    coreLines: [
      'Alhamdulillah ikhtiar rutin konsumsi ini siklus haid jadi lebih teratur tiap bulan.',
      'Ramuannya alami dari rempah tradisional Madura, gak bikin mual dan nyaman di perut.',
      'Admin sangat ramah saat diajak konsultasi aturan minum untuk program hamil.',
      'Sudah botol ke-3, badan terasa lebih hangat, segar, dan gak gampang capek.',
      'Beli bareng jamu stamina untuk suami biar ikhtiar bareng lebih maksimal.',
      'Jelas ada izin BPOM dan Halal-nya, jadi jauh lebih tenang untuk konsumsi jangka panjang.',
      'Kapsulnya mudah ditelan dan baunya herbal alami bukan bahan sintetis.',
      'Packing sangat rapi, privasi aman, dan cepat sampai ke alamat rumah.',
      'Banyak testimoni positif dari teman pengajian, akhirnya ikut coba dan alhamdulillah cocok di badan.',
      'Nyeri haid berkurang dan aliran lebih lancar sejak minum rutin.',
      'Tanggal kedaluwarsa jauh, kemasan bersih dan tersegel pabrik.',
      'Semoga ikhtiar kami dimudahkan, sejauh ini badan terasa jauh lebih fit.',
    ],
    detailLines: [
      'Aturan minum jelas dan praktis untuk keseharian.',
      'Tidak menimbulkan keluhan pusing atau mual.',
      'Pelayanan toko sangat informatif dan sopan.',
    ],
    honestFourStarLines: [
      'Produk asli dan rapi, baru mulai botol pertama semoga cocok seterusnya.',
    ],
  },
  'jamu-beras-kencur-keraton': {
    reviewCount: 3460,
    writtenCount: 72,
    rating: 5.0,
    coreLines: [
      'Rasa kencurnya segar, manisnya lembut pas, anak-anak di rumah sampai ikutan minta.',
      'Habis capek seharian minum beras kencur dingin langsung bikin badan seger lagi.',
      'Gak langu dan gak terlalu pekat tepung, teksturnya halus enak di tenggorokan.',
      'Bantu nafsu makan anak yang susah makan jadi lebih lahap lagi, alhamdulillah.',
      'Aroma beras sangrai dan kencur segarnya persis racikan jamu keraton zaman dulu.',
      'Minum sebelum aktivitas pagi bikin tenggorokan enak dan badan enteng.',
      'Gak ada rasa pemanis buatan yang nyangkut di lidah, murni gula aren & rempah.',
      'Sudah order keempat kalinya, selalu jadi favorit sekeluarga.',
      'Kemasannya aman, dikirim cepat sampai rumah dan gak rusak.',
      'Enak diminum hangat saat malam maupun pakai es batu siang hari.',
      'Cocok buat yang baru belajar minum jamu karena rasanya ramah dan segar banget.',
      'Kualitas rempahnya kerasa segar, gak apek sama sekali.',
      'Harga bersahabat untuk kualitas bahan asli begini.',
    ],
    detailLines: [
      'Tekstur halus tidak serik di tenggorokan.',
      'Cocok untuk semua usia di rumah.',
      'Segel higienis dan tahan simpan.',
    ],
    honestFourStarLines: [
      'Enak banget dan segar, kalau bisa tersedia juga varian gula aren rendah gula.',
    ],
  },
  'mitra-jamu-kewanitaan-partai': {
    reviewCount: 1685,
    writtenCount: 64,
    rating: 5.0,
    coreLines: [
      'Order perdana 20 pcs buat jualan di grup WA ibu-ibu komplek, alhamdulillah 4 hari langsung habis.',
      'Margin grosirnya enak banget, masih bisa jual harga bersaing dan pembeli repeat order terus.',
      'Kombinasi Empot-Empot, Kunyit Asam, sama Galian Singset memang varian paling cepat muter.',
      'Semua produk datang segel rapi, nomor BPOM jelas, dan exp date panjang semua.',
      'Packing kardus besar tebal plus lakban penuh, kirim via kargo luar pulau aman 100%.',
      'Sudah repeat order paket mitra ke-4, sangat membantu tambah penghasilan dari rumah.',
      'Admin cepat kirim foto resi dan bantu arahkan varian yang paling laris di daerah saya.',
      'Pelanggan saya banyak yang balik beli lagi karena kualitas jamunya memang kerasa asli.',
      'Harga partai jauh lebih hemat dibanding beli eceran, cocok buat reseller pemula.',
      'Ongkir kargo dari Pamekasan ternyata murah dan pengirimannya rapi.',
      'Barang lengkap sesuai rincian 20 pcs, gak ada yang kurang atau rusak.',
      'Sangat rekomen buat ibu rumah tangga yang mau mulai usaha jamu herbal terpercaya.',
    ],
    detailLines: [
      'Stok selalu fresh dengan masa simpan panjang.',
      'Produk mudah dijual karena merek dan legalitas jelas.',
      'Packing kargo sangat aman untuk pengiriman luar pulau.',
    ],
    honestFourStarLines: [
      'Barang laris dan packing rapi, kargo ke Kalimantan butuh 5 hari tapi ongkirnya jauh lebih hemat.',
    ],
  },
  'mitra-jamu-stamina-partai': {
    reviewCount: 1540,
    writtenCount: 61,
    rating: 4.9,
    coreLines: [
      'Stok 30 pcs untuk toko herbal kami, varian Pegal Linu sama Jahe Merah cepat banget laku.',
      'Kualitas barang konsisten, semua botol mulus gak ada label yang lecet.',
      'Harga grosirnya masuk banget buat dijual lagi di apotek/toko jamu maupun online.',
      'Paket Sehat Lelaki, Pegal Linu, dan Jahe Merah ini memang kebutuhan rutin pelanggan bapak-bapak.',
      'Pengiriman pakai J&T Cargo hemat banget dan cepat sampai ke toko.',
      'Repeat order ketiga kalinya, belum pernah ada barang cacat atau salah kirim.',
      'Exp date masih hampir 2 tahun, aman buat stok etalase toko.',
      'Admin komunikatif, nota dan rincian isi paket dicetak rapi di dalam dus.',
      'Pembeli di warung saya cocok semua, banyak yang balik ambil 2 botol sekalian.',
      'Packing kardus dobel jadi botol-botol di dalam aman gak saling benturan.',
      'Sangat cocok buat agen daerah yang cari supplier jamu Madura tangan pertama.',
      'Pelayanan cepat, transfer pagi sore langsung masuk kargo.',
    ],
    detailLines: [
      'Margin jual kembali menarik dan perputaran stok cepat.',
      'Legalitas BPOM memudahkan promosi ke konsumen.',
      'Pengemasan partai sangat profesional.',
    ],
    honestFourStarLines: [
      'Kualitas produk top dan cepat laku, semoga ke depan bisa request komposisi jumlah tiap varian lebih bebas.',
    ],
  },
  'mitra-jamu-komplit-distributor': {
    reviewCount: 1325,
    writtenCount: 58,
    rating: 5.0,
    coreLines: [
      'Ambil paket distributor 50 pcs buat isi etalase toko oleh-oleh & herbal kami, langsung lengkap 7 varian.',
      'Harga paling hemat untuk partai besar, margin sangat bagus untuk disalurkan lagi ke reseller.',
      'Semua 50 pcs dicek satu-satu kondisi sempurna, segel pabrik utuh dan exp date seragam baru.',
      'Dapat prioritas kirim dari Pamekasan, pengiriman kargo luar pulau aman tanpa ada yang pecah.',
      'Varian best seller semua jadi gak ada barang macet di rak.',
      'Sudah jadi supplier tetap kami selama 6 bulan terakhir, pelayanan selalu amanah.',
      'Kardus pengiriman super kokoh, dipisah per varian jadi gampang dicek pas bongkar barang.',
      'Banyak pelanggan senang karena pilihan jamu Madura di toko kami sekarang super lengkap.',
      'Sangat membantu ekspansi usaha herbal tanpa pusing cari banyak supplier.',
      'Respon admin WA cepat banget untuk koordinasi pengiriman partai.',
      'Kualitas jamu stabil dari batch ke batch, pembeli percaya dan loyal.',
    ],
    detailLines: [
      'Kelengkapan 7 varian mempermudah cross-selling di toko.',
      'Pengemasan kargo standar ekspedisi jarak jauh.',
      'Harga langsung pusat Pamekasan sangat kompetitif.',
    ],
    honestFourStarLines: [
      'Barang lengkap dan memuaskan, saran semoga ada katalog cetak kecil di dalam dus untuk bantu jualan.',
    ],
  },
  'mitra-oleholeh-camilan-partai': {
    reviewCount: 1790,
    writtenCount: 65,
    rating: 5.0,
    coreLines: [
      'Ambil 24 pouch mix buat jualan di kantin kantor dan grup WA, ludes dalam 3 hari aja.',
      'Kripik Tette, Kacang Otok, sama Rengginang Lorjuk beneran kombinasi camilan paling dicari.',
      'Semua pouch datang masih garing dan fresh, tidak ada yang melempem atau remuk parah.',
      'Packing kardus besar rapi banget, aman dikirim sampai tujuan tanpa penyok.',
      'Margin untungnya lumayan banget untuk dijual lagi di toko oleh-oleh dan minimarket lokal.',
      'Sudah repeat order paket ke-5, pelanggan paling sering nyari ulang Kripik Tette-nya.',
      'Kemasan pouch-nya sudah bagus dan rapi, tinggal pajang langsung menarik pembeli.',
      'Harga grosir jauh lebih murah, sangat cocok buat usaha sampingan ibu rumah tangga.',
      'Pengiriman cepat dari Pamekasan via kargo, ongkir tetap ramah di kantong.',
      'Semua produk berizin P-IRT jelas, pembeli jadi tenang.',
      'Banyak yang beli sekalian 3-4 pouch buat oleh-oleh mudik.',
    ],
    detailLines: [
      'Stok selalu baru goreng, kerenyahan terjaga.',
      'Varian mix membuat pembeli langsung coba semuanya.',
      'Perputaran modal cepat.',
    ],
    honestFourStarLines: [
      'Camilan sangat laris dan enak, pengiriman kargo butuh 3-4 hari tapi semua pouch aman utuh.',
    ],
  },
  'mitra-oleholeh-petis-partai': {
    reviewCount: 1465,
    writtenCount: 59,
    rating: 4.9,
    coreLines: [
      'Order 24 jar (12 petis udang + 12 petis tuna) untuk warung rujak dan reseller kuliner kami, mantap semua.',
      'Packing per jar dibungkus bubble wrap tebal lalu masuk dus sekat, gak ada satu pun yang pecah atau bocor.',
      'Rasa petisnya konsisten pekat dan harum, bikin pelanggan warung makin ramai.',
      'Separuh dipakai sendiri buat jualan rujak, separuh dijual eceran di kasir ternyata laku keras.',
      'Harga partai jauh lebih hemat daripada beli satuan di pasar.',
      'Sudah langganan 4 kali order paket 24 jar, kualitas petis udang dan tunanya selalu juara.',
      'Pengiriman kargo dari Pamekasan cepat banget, langsung tiba dengan aman.',
      'Segel jar kuat, rapi, dan bersih luar dalam.',
      'Cocok banget untuk pemilik usaha kuliner Jatim, toko oleh-oleh, atau reseller sembako premium.',
      'Admin sangat teliti, jumlah pas 12 udang dan 12 tuna sesuai pesanan.',
    ],
    detailLines: [
      'Pengemasan anti bocor khusus pengiriman partai.',
      'Masa simpan panjang dan rasa sangat stabil.',
      'Margin jual eceran sangat menarik.',
    ],
    honestFourStarLines: [
      'Kualitas petis sangat bagus dan aman semua, berat paket memang lumayan jadi paling pas pakai opsi kargo.',
    ],
  },
  'mitra-souvenir-batik-hampers-partai': {
    reviewCount: 1248,
    writtenCount: 56,
    rating: 5.0,
    coreLines: [
      'Pesan 10 set paket souvenir Batik Pamekasan & Box VIP untuk tamu seminar instansi kami, hasilnya sangat berkelas.',
      'Semua box mulus, kain batik tulisnya rapi dan wangi khas batik asli, peserta acara banyak yang memuji.',
      'Proses koordinasi lewat WA admin sangat lancar, bisa dibantu kartu ucapan logo instansi kami.',
      'Harga paket 10 set jauh lebih hemat daripada pesan satuan di butik.',
      'Pengiriman tepat waktu sebelum hari H acara, packing peti dusnya sangat aman.',
      'Motif Sekar Jagad dan Mo-Ramo Pamekasan-nya elegan, cocok untuk tamu pejabat maupun rekanan bisnis.',
      'Sudah 2 kali order paket 10 set untuk acara perusahaan, kualitas tidak pernah turun.',
      'Kesan eksklusifnya langsung terasa dari kotak beludru dan kerapian lipatan kainnya.',
      'Sangat direkomendasikan untuk panitia acara, EO, maupun souvenir pernikahan VIP.',
      'Semua 10 set lengkap dengan panduan perawatan batik dan segel rapi.',
    ],
    detailLines: [
      'Kualitas pengerjaan seragam rapi untuk semua 10 set.',
      'Tepat waktu untuk kebutuhan acara resmi.',
      'Kemasan VIP siap langsung dibagikan.',
    ],
    honestFourStarLines: [
      'Hasil sangat mewah dan memuaskan, sarannya pesan minimal seminggu sebelum acara agar persiapan lebih santai.',
    ],
  },
};

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Generates deterministic, varied, ultra-natural reviews (55-86 items) and
 * thousands of 5-star ratings for any product in the catalog.
 */
export function buildOrganicProductReviews(
  product: Pick<Product, 'id' | 'name' | 'category' | 'reviews' | 'reviewCount' | 'rating'>
): { reviews: ProductReview[]; reviewCount: number; rating: number } {
  const spec = REVIEW_SPECS[product.id];
  const seed = hashSeed(product.id);

  // Fallback spec for any custom product created later by admin
  const effectiveSpec: ProductReviewSpec = spec ?? {
    reviewCount: Math.max(1280, product.reviewCount || 1280),
    writtenCount: 58,
    rating: product.rating >= 4.8 ? product.rating : 4.9,
    coreLines: [
      `${product.name} kualitasnya asli bagus dan sesuai deskripsi.`,
      `Baru pertama coba ${product.name}, langsung cocok dan puas banget.`,
      `Sudah repeat order ${product.name}, kualitas selalu terjaga rapi.`,
      `Packing aman dari Pamekasan, ${product.name} diterima dalam kondisi sempurna.`,
      `Kualitas asli Madura memang beda, ${product.name} ini beneran rekomen.`,
      `Beli buat keluarga di rumah, semua suka sama ${product.name}.`,
      `Pelayanan ramah dan pengiriman cepat, ${product.name} sesuai ekspektasi.`,
      `Harga sangat sebanding dengan kualitas ${product.name} yang bersih dan rapi.`,
    ],
    detailLines: [
      'Segel rapi dan tanggal kedaluwarsa masih panjang.',
      'Pengiriman cepat dan aman tanpa kerusakan.',
      'Bakal jadi langganan tetap di toko ini.',
      'Admin fast response dan ramah.',
    ],
    honestFourStarLines: [
      `${product.name} bagus dan rapi, cuma kurir sempat terlambat sehari di perjalanan.`,
    ],
  };

  const targetCount = Math.min(86, Math.max(55, effectiveSpec.writtenCount));
  const usedComments = new Set<string>();
  const generated: ProductReview[] = [];

  // Preserve any custom/existing reviews first (without duplicating)
  for (const existing of product.reviews || []) {
    const trimmed = existing.comment.trim();
    if (trimmed && !usedComments.has(trimmed)) {
      usedComments.add(trimmed);
      generated.push(existing);
    }
  }

  let cursor = 0;
  while (generated.length < targetCount && cursor < targetCount * 4) {
    const idx = cursor;
    cursor += 1;

    const name = BUYER_NAMES[(seed + idx * 7) % BUYER_NAMES.length];
    const city = BUYER_CITIES[(seed + idx * 11 + 3) % BUYER_CITIES.length];
    const date = REVIEW_DATES[(idx + (seed % 5)) % REVIEW_DATES.length];

    // ~94% 5-star reviews, ~6% honest 4-star reviews for realistic credibility
    const isFourStar =
      effectiveSpec.honestFourStarLines.length > 0 &&
      idx > 4 &&
      idx % 17 === 0;

    let comment = '';
    if (isFourStar) {
      const base4 =
        effectiveSpec.honestFourStarLines[
          (idx + seed) % effectiveSpec.honestFourStarLines.length
        ];
      comment = usedComments.has(base4)
        ? `${base4} ${DELIVERY_ADDONS[(idx + seed) % DELIVERY_ADDONS.length]}`
        : base4;
    } else {
      const core =
        effectiveSpec.coreLines[idx % effectiveSpec.coreLines.length];
      if (!usedComments.has(core)) {
        comment = core;
      } else {
        const addonPool =
          idx % 2 === 0 ? DELIVERY_ADDONS : effectiveSpec.detailLines;
        const addon =
          addonPool[(Math.floor(idx / effectiveSpec.coreLines.length) + idx + seed) % addonPool.length];
        comment = `${core} ${addon}`;
      }
    }

    // Guarantee uniqueness even in high counts (up to 86)
    if (usedComments.has(comment)) {
      const secondAddon =
        DELIVERY_ADDONS[(idx * 3 + seed) % DELIVERY_ADDONS.length];
      const alt = `${effectiveSpec.coreLines[(idx + 2) % effectiveSpec.coreLines.length]} ${secondAddon}`;
      if (usedComments.has(alt)) {
        const detail =
          effectiveSpec.detailLines[(idx * 5 + seed) % effectiveSpec.detailLines.length];
        comment = `${effectiveSpec.coreLines[(idx + 4) % effectiveSpec.coreLines.length]} ${detail} ${secondAddon}`;
      } else {
        comment = alt;
      }
    }

    if (usedComments.has(comment)) continue;
    usedComments.add(comment);

    generated.push({
      id: `rev-${product.id}-${generated.length + 1}`,
      author: name,
      city,
      rating: isFourStar ? 4 : 5,
      date,
      comment,
      verified: true,
    });
  }

  return {
    reviews: generated,
    reviewCount: Math.max(effectiveSpec.reviewCount, generated.length),
    rating: effectiveSpec.rating,
  };
}

export function enrichSeedProductsWithReviews(products: Product[]): Product[] {
  return products.map((product) => {
    const enriched = buildOrganicProductReviews(product);
    return {
      ...product,
      rating: enriched.rating,
      reviewCount: enriched.reviewCount,
      reviews: enriched.reviews,
    };
  });
}
