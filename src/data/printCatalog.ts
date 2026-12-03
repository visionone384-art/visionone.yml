export type ProductCategory =
  | 'Desain Grafis'
  | 'Mug Custom'
  | 'ID Card'
  | 'Brosur'
  | 'Katalog'
  | 'Topi'
  | 'Tumbler'
  | 'Baju'
  | 'Souvenir';

export interface ProductVariant {
  id: string;
  name: string;
  specDetail: string;
  basePrice: number;
  unitLabel: string;
  designFee: number;
  turnaroundDays: string;
}

export interface DiscountTier {
  minQty: number;
  discountPercent: number;
  label: string;
}

export interface PrintProduct {
  id: string;
  category: ProductCategory;
  name: string;
  shortDesc: string;
  fullDesc: string;
  imagePath: string;
  imageAlt: string;
  startingPrice: number;
  unit: string;
  minOrder: number;
  quickQuantities: number[];
  specs: string[];
  finishingOptions: string[];
  variants: ProductVariant[];
  discountTiers: DiscountTier[];
}

export interface OrderItem {
  id: string;
  productId: string;
  category: ProductCategory;
  productName: string;
  variantName: string;
  finishing: string;
  quantity: number;
  includeDesign: boolean;
  unitPrice: number;
  discountPercent: number;
  designFee: number;
  totalPrice: number;
  turnaroundDays: string;
  notes: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  category: ProductCategory;
  title: string;
  metric: string;
  summary: string;
  deliverables: string;
  quote: {
    text: string;
    author: string;
    role: string;
    organization: string;
  };
}

export const PRINT_CATEGORIES: Array<'Semua' | ProductCategory> = [
  'Semua',
  'Desain Grafis',
  'Mug Custom',
  'ID Card',
  'Brosur',
  'Katalog',
  'Topi',
  'Tumbler',
  'Baju',
  'Souvenir',
];

export const PRINT_PRODUCTS: PrintProduct[] = [
  {
    id: 'desain-grafis',
    category: 'Desain Grafis',
    name: 'Layanan Desain Grafis & Pra-Cetak',
    shortDesc:
      'Penyusunan identitas visual, layout brosur, katalog, hingga file siap cetak CMYK dengan kalibrasi warna presisi.',
    fullDesc:
      'Tim desainer One Vision menangani konsep visual dari nol hingga file master siap cetak. Setiap proyek dilengkapi pengecekan resolusi gambar, margin bleed, dan profil warna CMYK agar hasil cetak sesuai dengan pratinjau layar.',
    imagePath: '/src/assets/images/desain_onevision_1796260774724.jpg',
    imageAlt: 'Meja kerja studio desain grafis menampilkan konsep logo One Vision, sketsa tata letak, dan kartu nama',
    startingPrice: 150000,
    unit: 'paket',
    minOrder: 1,
    quickQuantities: [1, 2, 3, 5],
    specs: [
      'Format master PDF/X-1a, AI, dan PNG resolusi tinggi',
      'Maksimal 3 kali revisi terarah hingga final',
      'Kalibrasi profil warna CMYK standar cetak offset & digital',
    ],
    finishingOptions: [
      'File Siap Cetak CMYK',
      'Paket Master + Mockup Presentasi',
      'Brand Guideline Ringkas (PDF)',
    ],
    variants: [
      {
        id: 'desain-flyer-mug',
        name: 'Desain Satuan (Mug / ID Card / Flyer)',
        specDetail: '1 konsep utama, penyesuaian ukuran cetak, dan 2x revisi minor',
        basePrice: 150000,
        unitLabel: 'proyek',
        designFee: 0,
        turnaroundDays: '1–2 hari kerja',
      },
      {
        id: 'desain-brosur-lipat',
        name: 'Desain Brosur Lipat 2 atau Lipat 3',
        specDetail: 'Tata letak 2 sisi (6 panel), kurasi ikonografi, siap cetak offset',
        basePrice: 325000,
        unitLabel: 'proyek',
        designFee: 0,
        turnaroundDays: '2–3 hari kerja',
      },
      {
        id: 'desain-katalog-brand',
        name: 'Layout Katalog & Identitas Merek',
        specDetail: 'Grid editorial hingga 16 halaman + penataan foto produk',
        basePrice: 750000,
        unitLabel: 'paket',
        designFee: 0,
        turnaroundDays: '4–5 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 3, discountPercent: 10, label: '3+ paket (-10%)' },
      { minQty: 5, discountPercent: 15, label: '5+ paket (-15%)' },
    ],
  },
  {
    id: 'mug-custom',
    category: 'Mug Custom',
    name: 'Mug Keramik Custom Sublimasi',
    shortDesc:
      'Mug keramik SNI 11 oz dengan hasil cetak tajam tahan cuci untuk suvenir perusahaan, komunitas, dan merchandise.',
    fullDesc:
      'Dicetak menggunakan tinta sublimasi beresolusi tinggi pada mug keramik berlapis coating premium. Warna menempel rata tanpa mudah pudar, dilengkapi kotak satuan rapi siap dibagikan untuk acara atau bingkisan korporat.',
    imagePath: '/src/assets/images/mug_onevision_1796260773566.jpg',
    imageAlt: 'Tiga mug keramik custom cetak logo resmi One Vision di atas meja batu terang',
    startingPrice: 40000,
    unit: 'pcs',
    minOrder: 1,
    quickQuantities: [12, 30, 50, 100, 300],
    specs: [
      'Kapasitas standar 11 oz (325 ml), tinggi 9,5 cm',
      'Area cetak maksimal 20 × 8 cm keliling penuh',
      'Termasuk dus putih individual dan lapisan pengaman',
    ],
    finishingOptions: [
      'Glossy Putih Standar',
      'Two-Tone Gagang & Dalam Berwarna',
      'Mug Bunglon (Berubah Saat Panas)',
    ],
    variants: [
      {
        id: 'mug-standar-11oz',
        name: 'Mug Keramik Putih 11 oz SNI',
        specDetail: 'Keramik food-grade putih bersih, hasil cetak tajam & mengilap',
        basePrice: 40000,
        unitLabel: 'pcs',
        designFee: 65000,
        turnaroundDays: '1–2 hari kerja',
      },
      {
        id: 'mug-twotone',
        name: 'Mug Two-Tone Keramik 11 oz',
        specDetail: 'Bagian dalam & gagang berwarna (Biru Kobalt, Hitam, Kuning, Merah)',
        basePrice: 48000,
        unitLabel: 'pcs',
        designFee: 65000,
        turnaroundDays: '2–3 hari kerja',
      },
      {
        id: 'mug-bunglon',
        name: 'Mug Bunglon / Magic Heat-Sensitive',
        specDetail: 'Lapisan hitam doff yang menampilkan grafis saat diisi air panas',
        basePrice: 60000,
        unitLabel: 'pcs',
        designFee: 65000,
        turnaroundDays: '2–3 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 30, discountPercent: 10, label: '30+ pcs (-10%)' },
      { minQty: 100, discountPercent: 18, label: '100+ pcs (-18%)' },
      { minQty: 300, discountPercent: 25, label: '300+ pcs (-25%)' },
    ],
  },
  {
    id: 'id-card',
    category: 'ID Card',
    name: 'ID Card PVC & Paket Lanyard',
    shortDesc:
      'Kartu identitas PVC setebal kartu ATM dengan opsi chip RFID/Mifare, QR variabel, dan tali lanyard tissue.',
    fullDesc:
      'Produksi kartu pegawai, kartu panitia acara, hingga kartu anggota berbahan PVC laminasi press panas yang tahan air dan tidak mudah mengelupas. Mendukung pencetakan data variabel (nama, foto, NIP, barcode) langsung dari file Excel.',
    imagePath: '/src/assets/images/idcard_onevision_1796260776412.jpg',
    imageAlt: 'Kartu ID Card PVC profesional berlogo One Vision dengan lanyard biru kobalt dan pengait logam',
    startingPrice: 25000,
    unit: 'kartu',
    minOrder: 10,
    quickQuantities: [10, 25, 50, 100, 250],
    specs: [
      'Ukuran standar CR80 (86 × 54 mm), ketebalan 0,76 mm',
      'Cetak 2 sisi penuh dengan tinta anti-luntur',
      'Dukungan data variabel (foto, barcode, QR code dari CSV/Excel)',
    ],
    finishingOptions: [
      'Laminasi Glossy Anti-Gores',
      'Laminasi Doff Matte Halus',
      'Doff + Pengait Yoyo / Casing Transparan',
    ],
    variants: [
      {
        id: 'idcard-pvc',
        name: 'ID Card PVC Standar (2 Sisi)',
        specDetail: 'PVC tebal 0,76 mm tanpa chip, cetak bolak-balik warna penuh',
        basePrice: 25000,
        unitLabel: 'kartu',
        designFee: 85000,
        turnaroundDays: '1–2 hari kerja',
      },
      {
        id: 'idcard-lanyard',
        name: 'Paket ID Card + Lanyard Tissue 2 cm',
        specDetail: 'Kartu PVC + tali lanyard sublimasi 2 sisi, stopper & kait logam',
        basePrice: 38000,
        unitLabel: 'set',
        designFee: 110000,
        turnaroundDays: '3–4 hari kerja',
      },
      {
        id: 'idcard-rfid',
        name: 'Smart Card RFID / Mifare 13.56 MHz',
        specDetail: 'Kartu akses pintu & absensi dengan chip tertanam + cetak 2 sisi',
        basePrice: 45000,
        unitLabel: 'kartu',
        designFee: 85000,
        turnaroundDays: '2–3 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 50, discountPercent: 12, label: '50+ pcs (-12%)' },
      { minQty: 100, discountPercent: 20, label: '100+ pcs (-20%)' },
      { minQty: 250, discountPercent: 28, label: '250+ pcs (-28%)' },
    ],
  },
  {
    id: 'brosur',
    category: 'Brosur',
    name: 'Brosur & Flyer Promosi Cetak Tajam',
    shortDesc:
      'Brosur lipat dua, lipat tiga, atau flyer lembaran di atas kertas Art Paper dan Art Carton berkualitas.',
    fullDesc:
      'Solusi materi promosi untuk pameran, peluncuran produk, menu restoran, dan profil layanan singkat. Tersedia pilihan cetak digital cepat untuk oplah kecil maupun cetak offset untuk ribuan lembar dengan biaya per lembar yang sangat efisien.',
    imagePath: '/src/assets/images/brosur_onevision_1796260775896.jpg',
    imageAlt: 'Brosur lipat tiga dan lipat dua full-color dengan logo One Vision di atas meja studio netral',
    startingPrice: 1200,
    unit: 'lembar',
    minOrder: 50,
    quickQuantities: [50, 100, 250, 500, 1000],
    specs: [
      'Ukuran A4 (21 × 29,7 cm) atau A5 (14,8 × 21 cm)',
      'Kertas Art Paper 120/150 gsm atau Art Carton 210/260 gsm',
      'Rel mesin presisi agar lipatan rapi tanpa pecah tinta',
    ],
    finishingOptions: [
      'Potong Rata (Tanpa Lipat)',
      'Lipat 2 (Bi-Fold) + Rel Mesin',
      'Lipat 3 (Tri-Fold) + Laminasi Doff',
    ],
    variants: [
      {
        id: 'brosur-a5-1sisi',
        name: 'Flyer A5 Art Paper 150 gsm (2 Sisi)',
        specDetail: 'Kertas licin ringan 150 gsm, cetak full-color depan & belakang',
        basePrice: 1200,
        unitLabel: 'lembar',
        designFee: 150000,
        turnaroundDays: '1–2 hari kerja',
      },
      {
        id: 'brosur-a4-lipat3',
        name: 'Brosur A4 Lipat 3 (Art Paper 150 gsm)',
        specDetail: '6 panel informasi lengkap dengan lipatan mesin presisi',
        basePrice: 2400,
        unitLabel: 'lembar',
        designFee: 250000,
        turnaroundDays: '2–3 hari kerja',
      },
      {
        id: 'brosur-premium-260',
        name: 'Brosur Tebal Art Carton 260 gsm + Doff',
        specDetail: 'Kertas tebal kaku dengan laminasi doff mewah & lipat rel',
        basePrice: 4800,
        unitLabel: 'lembar',
        designFee: 250000,
        turnaroundDays: '3–4 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 250, discountPercent: 15, label: '250+ lbr (-15%)' },
      { minQty: 500, discountPercent: 25, label: '500+ lbr (-25%)' },
      { minQty: 1000, discountPercent: 35, label: '1.000+ lbr (-35%)' },
    ],
  },
  {
    id: 'katalog',
    category: 'Katalog',
    name: 'Katalog Produk & Company Profile',
    shortDesc:
      'Buku katalog produk, lookbook, dan profil perusahaan dengan jilid jahit kawat atau lem panas punggung kotak.',
    fullDesc:
      'Dirancang untuk merepresentasikan portofolio merek secara profesional di hadapan klien dan mitra bisnis. Menggunakan kombinasi kertas sampul tebal berlaminasi dengan isi halaman tajam berakurasi tinggi.',
    imagePath: '/src/assets/images/katalog_onevision_1796260777622.jpg',
    imageAlt: 'Katalog produk dan company profile berlogo One Vision terbuka di atas dudukan batu studio',
    startingPrice: 24500,
    unit: 'eks',
    minOrder: 10,
    quickQuantities: [10, 25, 50, 100, 250],
    specs: [
      'Ukuran A4 Portrait/Landscape atau B5 editorial',
      'Sampul Art Carton 260/310 gsm dengan opsi Spot UV',
      'Isi Art Paper 150 gsm warna penuh bolak-balik',
    ],
    finishingOptions: [
      'Jilid Steples Tengah (Saddle Stitch)',
      'Jilid Lem Panas (Perfect Binding)',
      'Jilid Lem Panas + Laminasi Doff & Spot UV',
    ],
    variants: [
      {
        id: 'katalog-16hal',
        name: 'Katalog A4 — 16 Halaman (Saddle Stitch)',
        specDetail: 'Sampul 260 gsm + 12 hal isi 150 gsm, cocok untuk daftar produk ringkas',
        basePrice: 24500,
        unitLabel: 'eks',
        designFee: 550000,
        turnaroundDays: '3–4 hari kerja',
      },
      {
        id: 'katalog-32hal',
        name: 'Company Profile A4 — 32 Halaman',
        specDetail: 'Sampul 310 gsm laminasi doff + 28 hal isi 150 gsm jilid lem panas',
        basePrice: 44000,
        unitLabel: 'eks',
        designFee: 850000,
        turnaroundDays: '4–6 hari kerja',
      },
      {
        id: 'katalog-48hal',
        name: 'Lookbook Eksklusif — 48 Halaman',
        specDetail: 'Sampul 310 gsm Spot UV + isi Matte Paper 150 gsm, jilid blok lem',
        basePrice: 64000,
        unitLabel: 'eks',
        designFee: 1150000,
        turnaroundDays: '5–7 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 50, discountPercent: 12, label: '50+ eks (-12%)' },
      { minQty: 100, discountPercent: 22, label: '100+ eks (-22%)' },
      { minQty: 250, discountPercent: 30, label: '250+ eks (-30%)' },
    ],
  },
  {
    id: 'topi-custom',
    category: 'Topi',
    name: 'Topi Custom Bordir & Sablon DTF',
    shortDesc:
      'Topi baseball drill, jaring trucker, dan rimba dengan bordir komputer rapat atau sablon logo One Vision yang presisi.',
    fullDesc:
      'Cocok untuk seragam lapangan, komunitas, panitia acara, dan merchandise merek. Menggunakan bahan twill katun dan rafel yang nyaman dipakai sepanjang hari dengan pengatur ukuran belakang rapi.',
    imagePath: '/src/assets/images/topi_onevision_1796261510108.jpg',
    imageAlt: 'Tiga topi custom biru kobalt, abu arang, dan putih dengan bordir logo One Vision',
    startingPrice: 30000,
    unit: 'pcs',
    minOrder: 12,
    quickQuantities: [12, 24, 50, 100, 250],
    specs: [
      'Bahan American Drill, Rafel Denim, atau Jaring Trucker',
      'Aplikasi logo bordir komputer 3D/datar atau DTF tahan cuci',
      'Pengait belakang besi gesper atau rel plastik presisi',
    ],
    finishingOptions: [
      'Sablon DTF Warna Penuh',
      'Bordir Komputer Standar Depan',
      'Bordir Depan + Sisi Samping',
    ],
    variants: [
      {
        id: 'topi-trucker-dtf',
        name: 'Topi Trucker Jaring + Logo DTF',
        specDetail: 'Bagian depan busa lembut + jaring adem, cetak logo penuh warna',
        basePrice: 30000,
        unitLabel: 'pcs',
        designFee: 65000,
        turnaroundDays: '2–3 hari kerja',
      },
      {
        id: 'topi-drill-bordir',
        name: 'Topi Baseball Drill + Bordir Komputer',
        specDetail: 'Kain American Drill tebal dengan jahitan bordir benang rapat',
        basePrice: 42000,
        unitLabel: 'pcs',
        designFee: 75000,
        turnaroundDays: '3–5 hari kerja',
      },
      {
        id: 'topi-rafel-premium',
        name: 'Topi Rafel Tebal + Gesper Besi',
        specDetail: 'Finishing premium kelas ritel dengan tali pengatur gesper logam',
        basePrice: 55000,
        unitLabel: 'pcs',
        designFee: 75000,
        turnaroundDays: '4–5 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 24, discountPercent: 10, label: '24+ pcs (-10%)' },
      { minQty: 50, discountPercent: 16, label: '50+ pcs (-16%)' },
      { minQty: 100, discountPercent: 22, label: '100+ pcs (-22%)' },
    ],
  },
  {
    id: 'tumbler-custom',
    category: 'Tumbler',
    name: 'Tumbler Stainless & Grafir UV Custom',
    shortDesc:
      'Botol minum insulated tahan panas-dingin dengan grafir laser permanen atau cetak UV full-color.',
    fullDesc:
      'Tumbler berbahan stainless steel SUS 304 food-grade berdinding ganda yang menjaga suhu minuman hingga 12 jam. Logo dicetak menggunakan mesin grafir laser atau UV rotary sehingga tahan gores dan awet.',
    imagePath: '/src/assets/images/tumbler_onevision_1796261510713.jpg',
    imageAlt: 'Tiga tumbler stainless steel custom biru, hitam doff, dan silver dengan logo One Vision',
    startingPrice: 40000,
    unit: 'pcs',
    minOrder: 1,
    quickQuantities: [10, 25, 50, 100, 250],
    specs: [
      'Kapasitas 500 ml stainless steel anti-karat & bebas BPA',
      'Pilihan cetak grafir laser perak atau cetak UV warna penuh',
      'Sudah termasuk kotak dus satuan rapi siap bingkisan',
    ],
    finishingOptions: [
      'Grafir Laser Permanen 1 Sisi',
      'Cetak UV Full-Color 1 Sisi',
      'Cetak UV Keliling Penuh 360°',
    ],
    variants: [
      {
        id: 'tumbler-insert-standar',
        name: 'Tumbler Sport / Insert Paper 460 ml',
        specDetail: 'Ringan dan ekonomis untuk suvenir seminar serta acara kampus',
        basePrice: 40000,
        unitLabel: 'pcs',
        designFee: 65000,
        turnaroundDays: '2–3 hari kerja',
      },
      {
        id: 'tumbler-niagara-grafir',
        name: 'Tumbler Stainless Vacuum 500 ml + Grafir',
        specDetail: 'Tutup klik rapat tahan bocor, insulasi panas-dingin hingga 12 jam',
        basePrice: 72000,
        unitLabel: 'pcs',
        designFee: 75000,
        turnaroundDays: '2–4 hari kerja',
      },
      {
        id: 'tumbler-led-uv',
        name: 'Tumbler Digital Suhu LED + Cetak UV',
        specDetail: 'Tutup layar sentuh penunjuk suhu air + cetak UV tajam anti-kelupas',
        basePrice: 88000,
        unitLabel: 'pcs',
        designFee: 75000,
        turnaroundDays: '3–4 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 25, discountPercent: 10, label: '25+ pcs (-10%)' },
      { minQty: 50, discountPercent: 15, label: '50+ pcs (-15%)' },
      { minQty: 100, discountPercent: 22, label: '100+ pcs (-22%)' },
    ],
  },
  {
    id: 'baju-custom',
    category: 'Baju',
    name: 'Baju Kaos, Polo & Seragam Kerja Custom',
    shortDesc:
      'Produksi kaos cotton combed 24s/30s, polo lacoste bordir, hingga kemeja seragam PDH/PDL dengan sablon DTF & plastisol.',
    fullDesc:
      'Konveksi dan sablon in-house untuk seragam tim, komunitas, acara kantor, dan apparel merek. Jahitan rantai rapi dengan pilihan ukuran lengkap dari S hingga XXXL serta akurasi warna sablon maupun bordir.',
    imagePath: '/src/assets/images/baju_onevision_1796261511374.jpg',
    imageAlt: 'Lipatan kaos katun dan baju polo berkerah biru, putih, dan abu dengan logo One Vision',
    startingPrice: 90000,
    unit: 'pcs',
    minOrder: 6,
    quickQuantities: [6, 12, 24, 50, 100],
    specs: [
      'Bahan Cotton Combed 24s/30s adem, Lacoste Pique, atau American Drill',
      'Sablon DTF resolusi tinggi, Plastisol, atau Bordir Komputer dada & punggung',
      'Tersedia ukuran lengkap S, M, L, XL, XXL (lengan pendek/panjang)',
    ],
    finishingOptions: [
      'Sablon Logo Dada + Punggung',
      'Bordir Komputer Logo Dada',
      'Sablon + Kemasan Plastik Zip Satuan',
    ],
    variants: [
      {
        id: 'baju-kaos-combed',
        name: 'Kaos Cotton Combed 24s + Sablon DTF',
        specDetail: 'Kain katun 100% halus menyerap keringat, sablon fleksibel tidak retak',
        basePrice: 90000,
        unitLabel: 'pcs',
        designFee: 100000,
        turnaroundDays: '4–6 hari kerja',
      },
      {
        id: 'baju-polo-bordir',
        name: 'Kaos Polo Lacoste Pique + Bordir Logo',
        specDetail: 'Kerah rapi dengan kancing depan, cocok untuk seragam staf & pameran',
        basePrice: 125000,
        unitLabel: 'pcs',
        designFee: 100000,
        turnaroundDays: '5–7 hari kerja',
      },
      {
        id: 'baju-kemeja-pdh',
        name: 'Kemeja Seragam PDH American Drill',
        specDetail: 'Kemeja lengan pendek/panjang berkerah + bordir nama dan logo instansi',
        basePrice: 165000,
        unitLabel: 'pcs',
        designFee: 120000,
        turnaroundDays: '7–10 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 24, discountPercent: 10, label: '24+ pcs (-10%)' },
      { minQty: 50, discountPercent: 16, label: '50+ pcs (-16%)' },
      { minQty: 100, discountPercent: 22, label: '100+ pcs (-22%)' },
    ],
  },
  {
    id: 'souvenir-custom',
    category: 'Souvenir',
    name: 'Souvenir Custom & Paket Merchandise Acara',
    shortDesc:
      'Gantungan kunci akrilik, pulpen cetak logo, tote bag kanvas, hingga buku catatan agenda untuk seminar dan promosi.',
    fullDesc:
      'Pilihan suvenir praktis dengan biaya terjangkau untuk dibagikan pada pameran, rapat kerja, wisuda, maupun bingkisan pelanggan. Setiap item dicetak rapi dengan identitas visual perusahaan atau komunitas Anda.',
    imagePath: '/src/assets/images/souvenir_onevision_1796261511993.jpg',
    imageAlt: 'Koleksi souvenir custom meliputi tote bag kanvas, buku agenda, pulpen, dan gantungan kunci berlogo One Vision',
    startingPrice: 10000,
    unit: 'pcs',
    minOrder: 20,
    quickQuantities: [20, 50, 100, 250, 500],
    specs: [
      'Cetak UV / sablon presisi pada media akrilik, logam, kanvas, dan kertas',
      'Dapat dipesan satuan per jenis item atau dalam paket kotak bingkisan',
      'Pengerjaan cepat untuk kebutuhan seminar dan acara mendadak',
    ],
    finishingOptions: [
      'Kemasan Plastik OPP Satuan',
      'Label Kertas Terima Kasih Custom',
      'Paket Box Kraft + Pita',
    ],
    variants: [
      {
        id: 'souvenir-ganci-pulpen',
        name: 'Gantungan Kunci Akrilik UV / Pulpen Cetak',
        specDetail: 'Akrilik bening 3 mm potong laser atau pulpen metal/plastik cetak logo',
        basePrice: 10000,
        unitLabel: 'pcs',
        designFee: 50000,
        turnaroundDays: '2–3 hari kerja',
      },
      {
        id: 'souvenir-totebag-kanvas',
        name: 'Tote Bag Kanvas / Blacu Tebal Sablon',
        specDetail: 'Ukuran 30 × 40 cm jahitan kuat dengan cetak warna tajam 1 sisi',
        basePrice: 28000,
        unitLabel: 'pcs',
        designFee: 75000,
        turnaroundDays: '3–4 hari kerja',
      },
      {
        id: 'souvenir-paket-seminar',
        name: 'Paket Seminar (Agenda A5 + Pulpen + Tote Bag)',
        specDetail: 'Set perlengkapan acara lengkap seragam dengan logo One Vision / merek Anda',
        basePrice: 68000,
        unitLabel: 'set',
        designFee: 100000,
        turnaroundDays: '4–6 hari kerja',
      },
    ],
    discountTiers: [
      { minQty: 50, discountPercent: 10, label: '50+ pcs (-10%)' },
      { minQty: 100, discountPercent: 18, label: '100+ pcs (-18%)' },
      { minQty: 250, discountPercent: 25, label: '250+ pcs (-25%)' },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kopi-nusantara',
    index: '01',
    client: 'Kopi Nusantara Roastery',
    category: 'Mug Custom',
    title: 'Produksi 1.200 Mug Keramik & Kartu Menu Lipat untuk 8 Cabang',
    metric: '1.200 Mug & 2.500 Brosur Selesai dalam 5 Hari Kerja',
    summary:
      'Menyatukan standar warna biru kobalt dan krem merek di atas media keramik sublimasi serta kertas Art Carton 260 gsm laminasi doff agar konsisten di seluruh gerai.',
    deliverables: 'Desain Kemasan · 1.200 Mug Two-Tone · 2.500 Brosur Menu',
    quote: {
      text: 'Sebelumnya warna logo di mug dan brosur sering meleset karena cetak di tempat terpisah. Setelah ditangani One Vision, warna biru merek kami seragam dan pengiriman 8 cabang tepat jadwal.',
      author: 'Raka Pratama',
      role: 'Manajer Operasional',
      organization: 'Kopi Nusantara Roastery',
    },
  },
  {
    id: 'techfest-id',
    index: '02',
    client: 'Konferensi Karya Digital',
    category: 'ID Card',
    title: '850 Set ID Card RFID Data Variabel & Lanyard Tissue 2 Sisi',
    metric: '850 Kartu Terverifikasi Tanpa Kesalahan Barcode',
    summary:
      'Mencetak kartu panitia, pembicara, dan peserta lengkap dengan nama unik, foto, serta kode QR registrasi langsung dari basis data peserta dalam waktu 72 jam.',
    deliverables: '850 ID Card PVC & RFID · 850 Lanyard Tissue · Desain Badge',
    quote: {
      text: 'Integrasi data Excel ke kartu berjalan mulus tanpa satu pun nama tertukar. Kualitas tali lanyard lembut dan hasil cetaknya tajam untuk acara berskala nasional.',
      author: 'Nadia Kusuma',
      role: 'Ketua Pelaksana Acara',
      organization: 'Konferensi Karya Digital',
    },
  },
  {
    id: 'arsiteka-studio',
    index: '03',
    client: 'Arsiteka Studio Interior',
    category: 'Katalog',
    title: '500 Katalog Profil Perusahaan 32 Halaman & Brosur Pameran',
    metric: '500 Katalog Lem Panas dengan Akurasi Proofing Warna 99%',
    summary:
      'Menyusun ulang tata letak portofolio proyek arsitektur menjadi buku katalog 32 halaman dengan sampul Spot UV dan kertas isi matte agar foto interior tampil natural.',
    deliverables: 'Layout Editorial 32 Hal · 500 Katalog Jilid Lem · 1.000 Flyer A5',
    quote: {
      text: 'Tim One Vision membantu proofing warna cetak sebelum produksi massal. Katalog fisik ini menjadi bahan presentasi utama kami saat bertemu pengembang properti.',
      author: 'Hendrawan Wijaya',
      role: 'Principal Architect',
      organization: 'Arsiteka Studio Interior',
    },
  },
];

export const STUDIO_CAPABILITIES = [
  {
    index: '01',
    label: 'Waktu Produksi',
    value: '1–4 Hari Kerja',
    detail: 'Produksi in-house tanpa perantara',
  },
  {
    index: '02',
    label: 'Akurasi Warna',
    value: 'Kalibrasi CMYK',
    detail: 'Proofing digital sebelum cetak massal',
  },
  {
    index: '03',
    label: 'Fleksibilitas Order',
    value: 'Mulai 1 Pcs / Set',
    detail: 'Melayani satuan hingga ribuan oplah',
  },
  {
    index: '04',
    label: 'Pendampingan Desain',
    value: 'Revisi Terarah',
    detail: 'Cek layout & resolusi gratis pra-cetak',
  },
];
