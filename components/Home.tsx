import { useState } from 'react';
import { ArrowRight, MapPin, Coins, Recycle } from 'lucide-react';
import { Product, WasteCollectionPoint, PartnerOutlet } from '../types';
import { PRODUCTS } from '../products';
import { WASTE_PRICELIST } from '../src/data/pangkalpinangData';
import PangkalpinangMap from './PangkalpinangMap';

interface HomeProps {
  setActiveTab: (tab: string) => void;
  addToCart: (product: Product) => void;
  setSelectedCategory: (category: string) => void;
  collectionPoints: WasteCollectionPoint[];
  partnerOutlets: PartnerOutlet[];
}

export default function Home({
  setActiveTab,
  addToCart,
  collectionPoints,
  partnerOutlets,
}: HomeProps) {
  const [previewMapId, setPreviewMapId] = useState<string | null>(
    collectionPoints[0]?.point_id || null
  );

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  const goToTab = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-20 pb-20 animate-fade-in" id="home-view">
      {/* 1. Circular Economy Promotional Banner + Hero Split */}
      <section className="bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-mono font-semibold text-emerald-800 tracking-wide">
                  Ekonomi Sirkular Kota Pangkalpinang · Kepulauan Bangka Belitung
                </p>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-[1.12] text-balance">
                  Mengolah Limbah Plastik Keras Menjadi Suvenir & Kriya Bernilai Tinggi
                </h1>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                  GreenLoop Creations mendaur ulang tutup botol, botol sampo, dan kemasan kosmetik berbahan HDPE serta PP dari pesisir dan rumah tangga Pangkalpinang menjadi suvenir wisata, aksesori, dan perlengkapan ruang berestetika tinggi.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  id="btn-hero-catalog"
                  onClick={() => goToTab('catalog')}
                  className="px-6 py-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <span>Jelajahi Katalog Kriya</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  id="btn-hero-waste"
                  onClick={() => goToTab('map')}
                  className="px-6 py-3 rounded-lg bg-white hover:bg-slate-100 text-emerald-900 border border-slate-300 text-sm font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <MapPin className="h-4 w-4 text-[#C26D53]" />
                  <span>Tukar Sampah & Lihat Peta</span>
                </button>
              </div>

              {/* 3-Column Metrics Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl text-emerald-900 tabular-nums">
                    Rp 15.000
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Harga tukar tertinggi per kg tutup HDPE terpilah
                  </p>
                </div>
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl text-emerald-900 tabular-nums">
                    {collectionPoints.length} Titik
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Pos penyetoran aktif di Pangkalpinang
                  </p>
                </div>
                <div>
                  <p className="font-mono font-bold text-xl sm:text-2xl text-emerald-900 tabular-nums">
                    {partnerOutlets.length} Gerai
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Toko suvenir mitra resmi lokal
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Showcase Image */}
            <div className="lg:col-span-5">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-white relative">
                <img
                  src="/src/assets/images/greenloop_hero_1780380641926.png"
                  alt="Koleksi kriya dan suvenir daur ulang GreenLoop Creations Pangkalpinang"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-6 text-white">
                  <p className="font-mono text-xs text-emerald-300">
                    100% Bahan HDPE & PP Daur Ulang
                  </p>
                  <p className="font-display font-bold text-lg mt-0.5">
                    Karya Perajin Lokal Kepulauan Bangka Belitung
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Best-Selling Products Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-mono font-semibold text-[#A5533B]">
              Produk Terlaris & Ilustrasi Karya Daur Ulang
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Suvenir & Kriya Unggulan Pangkalpinang
            </h2>
          </div>
          <button
            type="button"
            id="btn-view-all-bestsellers"
            onClick={() => goToTab('catalog')}
            className="text-sm font-semibold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Lihat Semua Kategori</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => {
            const point = collectionPoints.find((p) => p.point_id === product.point_id);
            return (
              <article
                key={product.id}
                id={`bestseller-product-${product.id}`}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-100">
                    <img
                      src={product.image}
                      alt={product.product_name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-xs text-slate-500 font-medium">
                      {product.category} · {product.plasticType} ·{' '}
                      <span className="font-mono tabular-nums">{product.weight_gram}g</span>
                    </p>
                    <h3 className="font-display font-bold text-sm text-slate-900 leading-snug">
                      {product.product_name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {product.aestheticDescription}
                    </p>
                    <p className="text-[11px] text-emerald-800 font-medium pt-1">
                      Bahan dari {point ? point.name : product.point_id}
                    </p>
                  </div>
                </div>

                <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-sm text-slate-900 tabular-nums">
                    Rp {product.price.toLocaleString('id-ID')}
                  </span>
                  <button
                    type="button"
                    id={`btn-add-best-${product.id}`}
                    onClick={() => addToCart(product)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors"
                  >
                    Tambah
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Waste-to-Cash Pricelist Preview Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-300">
              <Coins className="h-4 w-4" />
              <span>Program Tukar Sampah Jadi Uang Tunai / Saldo</span>
            </div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-balance">
              Punya Tutup Botol & Kemasan Plastik Keras di Rumah?
            </h2>
            <p className="text-sm text-emerald-100 leading-relaxed">
              Setorkan plastik HDPE dan PP yang sudah dibersihkan ke titik pengumpulan mitra di Pangkalpinang. Dapatkan imbalan tunai langsung atau saldo akun belanja GreenLoop.
            </p>
            <button
              type="button"
              onClick={() => goToTab('map')}
              className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-emerald-950 text-xs font-bold transition-colors inline-flex items-center gap-2"
            >
              <span>Hitung di Kalkulator Tukar Sampah</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {WASTE_PRICELIST.map((item) => (
              <div
                key={item.id}
                className="bg-emerald-950/60 border border-emerald-800 rounded-xl p-4 flex flex-col justify-between space-y-2"
              >
                <div className="space-y-1">
                  <p className="font-mono text-[11px] text-emerald-300">{item.plasticCode}</p>
                  <p className="text-xs font-medium text-white leading-snug">{item.name}</p>
                </div>
                <p className="font-mono font-bold text-lg text-emerald-300 tabular-nums pt-1">
                  Rp {item.price_per_kg.toLocaleString('id-ID')}{' '}
                  <span className="text-xs font-normal text-emerald-100">/ kg</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Geospatial Map Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono font-semibold text-emerald-800">
              Pratinjau Peta Geospasial Kota Pangkalpinang
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              Jaringan Titik Setor & Gerai Suvenir Mitra
            </h2>
          </div>
          <button
            type="button"
            onClick={() => goToTab('map')}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <Recycle className="h-3.5 w-3.5 text-emerald-800" />
            <span>Buka Peta & Kalkulator Penuh</span>
          </button>
        </div>

        <PangkalpinangMap
          collectionPoints={collectionPoints}
          partnerOutlets={partnerOutlets}
          selectedId={previewMapId}
          onSelectLocation={(_type, id) => setPreviewMapId(id)}
          onChooseDropOffPoint={() => goToTab('map')}
          compact
        />
      </section>
    </div>
  );
}
