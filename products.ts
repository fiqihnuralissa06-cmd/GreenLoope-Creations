import { Product, ProductCategory, PlasticType } from './types';

export const PRODUCTS: Product[] = [
  // 1. Suvenir Premium (3 produk)
  {
    id: 'p2',
    product_name: 'Plakat Penghargaan Selaras',
    category: 'Suvenir Premium',
    price: 145000,
    stock: 25,
    plasticType: 'PP',
    weight_gram: 350,
    point_id: 'WCP-PKP-01',
    description:
      'Plakat minimalis modern untuk penghargaan acara instansi, seminar, atau cendera mata resmi Kota Pangkalpinang. Dicetak presisi menggunakan teknik thermo-press.',
    aestheticDescription:
      'Perpaduan terracotta hangat dan bintik terrazzo hijau-putih bertekstur matte elegan.',
    image: '/src/assets/images/award_selaras_1780395702422.png',
    isBestSeller: true,
  },
  {
    id: 'p13',
    product_name: 'Set Suvenir Wisatawan Bangka "Sebalai"',
    category: 'Suvenir Premium',
    price: 165000,
    stock: 22,
    plasticType: 'HDPE',
    weight_gram: 410,
    point_id: 'WCP-PKP-02',
    description:
      'Kotak bingkisan suvenir wisata ramah lingkungan berisi tatakan gelas, gantungan kunci, dan penanda buku bertema pesisir Kepulauan Bangka Belitung.',
    aestheticDescription:
      'Kemasan kotak kraft daur ulang berpadu aksen hijau zamrud dan terracotta khas daerah.',
    image: '/src/assets/images/greenloop_hero_1780380641926.png',
  },
  {
    id: 'p14',
    product_name: 'Kotak Kartu Nama & Miniatur Mercusuar Bangka',
    category: 'Suvenir Premium',
    price: 155000,
    stock: 19,
    plasticType: 'HDPE',
    weight_gram: 380,
    point_id: 'WCP-PKP-04',
    description:
      'Paket suvenir korporasi berisi tempat kartu nama meja kerja dan miniatur mercusuar pesisir Bangka hasil pengolahan jerigen HDPE bersih dari Pelabuhan Pangkal Balam.',
    aestheticDescription:
      'Bintik granit hijau botol dengan sentuhan garis terracotta hangat yang berwibawa.',
    image: '/src/assets/images/suvenir_kotak_kartu_bangka_1796307571065.jpg',
  },

  // 2. Kalung (2 produk)
  {
    id: 'p3',
    product_name: 'Kalung Manik Terrazzo Pantai Bangka',
    category: 'Kalung',
    price: 95000,
    stock: 38,
    plasticType: 'HDPE',
    weight_gram: 85,
    point_id: 'WCP-PKP-02',
    description:
      'Kalung pernyataan buatan tangan dari manik-manik tutup botol HDPE pesisir Pantai Pasir Padi yang dicacah dan dibentuk menyerupai batu alam Bangka.',
    aestheticDescription:
      'Manik terrazzo hijau zamrud dan krem batu travertine dengan pengait kuningan buatan pengrajin lokal.',
    image: '/src/assets/images/kalung_pantai_bangka_1796300012069.jpg',
    isBestSeller: true,
  },
  {
    id: 'p15',
    product_name: 'Kalung Liontin Geometris Sebalai',
    category: 'Kalung',
    price: 78000,
    stock: 42,
    plasticType: 'HDPE',
    weight_gram: 55,
    point_id: 'WCP-PKP-01',
    description:
      'Kalung tali lilin kasual dengan liontin poligonal dua warna hasil peleburan tutup botol HDPE terpilah dari Bank Sampah Taman Sari.',
    aestheticDescription:
      'Kombinasi faset hijau botol berbintik dan putih marmer alami yang ringan dipakai seharian.',
    image: '/src/assets/images/kalung_liontin_sebalai_1796307570824.jpg',
  },

  // 3. Gelang (2 produk)
  {
    id: 'p4',
    product_name: 'Gelang Sirkular Terrazzo',
    category: 'Gelang',
    price: 58000,
    stock: 64,
    plasticType: 'PP',
    weight_gram: 45,
    point_id: 'WCP-PKP-06',
    description:
      'Gelang bangle ringan dan tahan air yang dicetak dari kemasan kosmetik PP bersih hasil pilahan komunitas mahasiswa dan warga Rangkui.',
    aestheticDescription:
      'Motif bintik emerald, putih susu, dan terracotta lembut dengan permukaan licin nyaman dipakai harian.',
    image: '/src/assets/images/gelang_sirkular_terrazzo_1796300011360.jpg',
  },
  {
    id: 'p16',
    product_name: 'Gelang Manik Pasir Padi',
    category: 'Gelang',
    price: 45000,
    stock: 75,
    plasticType: 'PP',
    weight_gram: 35,
    point_id: 'WCP-PKP-02',
    description:
      'Gelang elastis berisi untaian manik bulat hasil cetakan ulang kemasan skincare PP warna hijau laut, putih pasir, dan cokelat terakota.',
    aestheticDescription:
      'Tekstur matte lembut menyerupai batu pantai alami dengan palet warna pesisir Bangka.',
    image: '/src/assets/images/gelang_manik_pasirpadi_1796307570210.jpg',
  },

  // 4. Gantungan Kunci (2 produk)
  {
    id: 'p1',
    product_name: 'Gantungan Kunci Nusantara',
    category: 'Gantungan Kunci',
    price: 25000,
    stock: 120,
    plasticType: 'HDPE',
    weight_gram: 50,
    point_id: 'WCP-PKP-06',
    description:
      'Gantungan kunci daur ulang eksklusif dengan pola marmer emerald alami. Setiap buah memiliki corak unik dari tutup botol HDPE terpilah warga Kecamatan Rangkui.',
    aestheticDescription:
      'Corak marmer hijau botol dan putih gading dengan finis halus serta ring kuningan anti-karat.',
    image: '/src/assets/images/keychain_nusantara_1780395688172.png',
    isBestSeller: true,
  },
  {
    id: 'p17',
    product_name: 'Gantungan Kunci Terumbu & Ombak Bangka',
    category: 'Gantungan Kunci',
    price: 32000,
    stock: 96,
    plasticType: 'HDPE',
    weight_gram: 48,
    point_id: 'WCP-PKP-02',
    description:
      'Gantungan kunci berbentuk siluet terumbu karang dan ombak laut dari campuran tutup botol HDPE pesisir yang kuat dan tahan benturan.',
    aestheticDescription:
      'Pusaran marmer hijau zamrud atau terracotta hangat dengan ring kuningan tebal.',
    image: '/src/assets/images/gantungan_kunci_terumbu_1796307570377.jpg',
  },

  // 5. Hiasan Tas (2 produk)
  {
    id: 'p5',
    product_name: 'Hiasan Tas Anyaman Penyu Bangka',
    category: 'Hiasan Tas',
    price: 55000,
    stock: 52,
    plasticType: 'HDPE',
    weight_gram: 65,
    point_id: 'WCP-PKP-02',
    description:
      'Aksesori gantung tas dan penanda koper dengan siluet penyu laut khas perairan Bangka Belitung, dibuat dari lembaran HDPE press tahan cuaca.',
    aestheticDescription:
      'Anyaman geometris hijau tua dan terracotta hangat berpadu klip pengait kuningan solid.',
    image: '/src/assets/images/hiasan_tas_timah_1796300011967.jpg',
  },
  {
    id: 'p18',
    product_name: 'Hiasan Tas Mercusuar Pesisir',
    category: 'Hiasan Tas',
    price: 48000,
    stock: 58,
    plasticType: 'PP',
    weight_gram: 60,
    point_id: 'WCP-PKP-03',
    description:
      'Bandul tas berbentuk menara mercusuar mini dan tag heksagonal dari plastik PP kemasan kosmetik bersih Kecamatan Gerunggang.',
    aestheticDescription:
      'Putih berbintik hijau dipadukan tag hijau botol bertekstur serta tali kepang katun.',
    image: '/src/assets/images/hiasan_tas_mercusuar_1796307570216.jpg',
  },

  // 6. Dekorasi Rumah (2 produk)
  {
    id: 'p6',
    product_name: 'Vas Bunga Geometris "Aura"',
    category: 'Dekorasi Rumah',
    price: 85000,
    stock: 45,
    plasticType: 'PP',
    weight_gram: 280,
    point_id: 'WCP-PKP-03',
    description:
      'Vas bunga dengan faset geometris modern untuk ruang tamu, kafe lokal, atau meja kerja. Tahan pecah dan kedap air sepenuhnya.',
    aestheticDescription:
      'Finis matte satin berwarna hijau botol mendalam dengan garis faset arsitektural.',
    image: '/src/assets/images/vase_aura_1780395716294.png',
  },
  {
    id: 'p7',
    product_name: 'Wadah Lilin Terrazzo Estetik',
    category: 'Dekorasi Rumah',
    price: 65000,
    stock: 60,
    plasticType: 'HDPE',
    weight_gram: 180,
    point_id: 'WCP-PKP-01',
    description:
      'Wadah lilin aromaterapi dan tempat perhiasan kecil dengan penutup kayu alami, mengolah kembali botol plastik kaku rumah tangga di Taman Sari.',
    aestheticDescription:
      'Tekstur bintik terrazzo kontras berpadu hangatnya tutup kayu alami.',
    image: '/src/assets/images/candle_terrazzo_1780395732834.png',
  },

  // 7. Wadah Ramah Lingkungan (2 produk)
  {
    id: 'p8',
    product_name: 'Kotak Penyimpanan "Prisma"',
    category: 'Wadah Ramah Lingkungan',
    price: 95000,
    stock: 40,
    plasticType: 'HDPE',
    weight_gram: 500,
    point_id: 'WCP-PKP-04',
    description:
      'Kotak penyimpanan modular yang kokoh dan dapat ditumpuk rapi untuk menata perlengkapan rumah, berkas, atau produk usaha mikro di Pangkalpinang.',
    aestheticDescription:
      'Siluet bersih bergaris tegas dalam warna abu batu muda yang netral dan modern.',
    image: '/src/assets/images/box_prisma_1780395748247.png',
  },
  {
    id: 'p9',
    product_name: 'Botol Dispenser Sabun Isi Ulang',
    category: 'Wadah Ramah Lingkungan',
    price: 42000,
    stock: 150,
    plasticType: 'PP',
    weight_gram: 120,
    point_id: 'WCP-PKP-03',
    description:
      'Botol pump isi ulang untuk sabun cair, sampo, atau losion hotel dan homestay wisata di Bangka Belitung guna menekan kemasan sekali pakai.',
    aestheticDescription:
      'Silinder ramping bernuansa arang gelap dengan kepala pompa bambu alami.',
    image: '/src/assets/images/soap_dispenser_1780395762977.png',
  },

  // 8. Aksesoris Meja (3 produk)
  {
    id: 'p10',
    product_name: 'Set Tatakan Gelas & Baki Granit Terrazzo',
    category: 'Aksesoris Meja',
    price: 110000,
    stock: 34,
    plasticType: 'HDPE',
    weight_gram: 320,
    point_id: 'WCP-PKP-05',
    description:
      'Set berisi 4 tatakan gelas heksagonal dan 1 baki pena meja kerja. Tahan panas kopi hangat dan mudah dibersihkan tanpa menyerap noda.',
    aestheticDescription:
      'Pola granit hijau botol, putih, dan serpihan terracotta hangat menyerupai batu alam.',
    image: '/src/assets/images/tatakan_gelas_granit_1796300013614.jpg',
    isBestSeller: true,
  },
  {
    id: 'p11',
    product_name: 'Organizer Meja Modern "EcoDesk"',
    category: 'Aksesoris Meja',
    price: 75000,
    stock: 80,
    plasticType: 'PP',
    weight_gram: 220,
    point_id: 'WCP-PKP-05',
    description:
      'Penata alat tulis meja kerja dengan kompartemen pulpen, kartu nama, dan dudukan ponsel cerdas yang diproduksi dari limbah PP bersih Gabek.',
    aestheticDescription:
      'Kompartemen asimetris modern berwarna abu-abu lembut yang menenangkan.',
    image: '/src/assets/images/desk_organizer_1780395777311.png',
  },
  {
    id: 'p12',
    product_name: 'Dudukan Laptop Lipat "FoldLoop"',
    category: 'Aksesoris Meja',
    price: 185000,
    stock: 30,
    plasticType: 'HDPE',
    weight_gram: 650,
    point_id: 'WCP-PKP-04',
    description:
      'Penyangga laptop ergonomis dengan kemiringan terukur untuk menjaga postur kerja dan sirkulasi udara perangkat. Dibuat dari 650 gram jerigen HDPE tebal.',
    aestheticDescription: 'Rangka lipat kokoh berwarna abu arang dengan bantalan anti-selip.',
    image: '/src/assets/images/laptop_stand_1780395793957.png',
  },
];

export const PRODUCT_CATEGORIES: ('Semua' | ProductCategory)[] = [
  'Semua',
  'Suvenir Premium',
  'Kalung',
  'Gelang',
  'Gantungan Kunci',
  'Hiasan Tas',
  'Dekorasi Rumah',
  'Wadah Ramah Lingkungan',
  'Aksesoris Meja',
];

export const PLASTIC_DETAILS: Record<
  PlasticType,
  {
    name: string;
    code: number;
    sources: string;
    characteristics: string;
  }
> = {
  HDPE: {
    name: 'HDPE (High-Density Polyethylene)',
    code: 2,
    sources: 'Tutup botol minuman, botol sampo, botol sabun, jerigen rumah tangga',
    characteristics:
      'Sangat kuat, tahan benturan, tahan air, dan menghasilkan corak marmer atau terrazzo tajam saat dipanaskan pada suhu rendah.',
  },
  PP: {
    name: 'PP (Polypropylene)',
    code: 5,
    sources: 'Kemasan kosmetik, wadah skincare, tutup kemasan kaku, wadah makanan tebal',
    characteristics:
      'Ringan namun kokoh, tahan suhu tinggi, lentur tanpa mudah retak, ideal untuk aksesori harian dan perlengkapan meja.',
  },
};
