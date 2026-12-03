import { useState } from 'react';
import { Search, MapPin, X, ShoppingBag, Package } from 'lucide-react';
import { Product, PlasticType, WasteCollectionPoint } from '../types';
import { PRODUCTS, PRODUCT_CATEGORIES, PLASTIC_DETAILS } from '../products';

interface CatalogProps {
  addToCart: (product: Product) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  collectionPoints: WasteCollectionPoint[];
  onNavigateToMap: () => void;
}

export default function Catalog({
  addToCart,
  selectedCategory,
  setSelectedCategory,
  collectionPoints,
  onNavigateToMap,
}: CatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlastic, setSelectedPlastic] = useState<'Semua' | PlasticType>('Semua');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'Semua' || selectedCategory === 'all'
        ? true
        : product.category === selectedCategory;
    const matchesPlastic =
      selectedPlastic === 'Semua' ? true : product.plasticType === selectedPlastic;
    const matchesSearch =
      product.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesPlastic && matchesSearch;
  });

  const getCollectionPoint = (pointId: string) =>
    collectionPoints.find((pt) => pt.point_id === pointId);

  const plastics: ('Semua' | PlasticType)[] = ['Semua', 'HDPE', 'PP'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-fade-in">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-1.5">
          <p className="text-xs font-mono font-semibold text-emerald-800 tracking-wide">
            Katalog Kriya Berkelanjutan · Kota Pangkalpinang
          </p>
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-slate-900 tracking-tight">
            Katalog Produk Daur Ulang HDPE & PP
          </h1>
          <p className="text-slate-600 text-sm max-w-2xl">
            Setiap produk dikerjakan secara manual oleh perajin Pangkalpinang dengan melacak langsung titik pengumpulan limbah plastik asalnya.
          </p>
        </div>

        <div className="w-full md:w-80 relative">
          <input
            id="product-search-input"
            type="text"
            placeholder="Cari nama produk atau bahan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-colors"
          />
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
        </div>
      </div>

      {/* Category & Plastic Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {PRODUCT_CATEGORIES.map((cat) => {
            const isActive =
              selectedCategory === cat || (cat === 'Semua' && selectedCategory === 'all');
            const count =
              cat === 'Semua'
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                id={`cat-filter-${cat}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-emerald-800 text-white border-emerald-800'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {cat} <span className="font-mono opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Jenis Plastik:</span>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {plastics.map((plastic) => (
                <button
                  key={plastic}
                  type="button"
                  id={`plastic-filter-${plastic}`}
                  onClick={() => setSelectedPlastic(plastic)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedPlastic === plastic
                      ? 'bg-white text-emerald-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {plastic === 'Semua' ? 'Semua Plastik' : `Plastik ${plastic}`}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 font-mono tabular-nums">
            Menampilkan {filteredProducts.length} dari {PRODUCTS.length} produk
          </p>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-slate-50 rounded-2xl py-16 px-4 text-center border border-slate-200 space-y-4">
          <Package className="h-10 w-10 text-slate-400 mx-auto" />
          <h3 className="font-display font-bold text-lg text-slate-900">
            Produk Tidak Ditemukan
          </h3>
          <p className="text-slate-600 text-sm max-w-md mx-auto">
            Tidak ada produk yang sesuai dengan kombinasi kategori atau jenis plastik tersebut.
          </p>
          <button
            type="button"
            id="reset-filters"
            onClick={() => {
              setSelectedCategory('Semua');
              setSelectedPlastic('Semua');
              setSearchQuery('');
            }}
            className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors"
          >
            Atur Ulang Penyaring
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const point = getCollectionPoint(product.point_id);
            const hasImgError = imgErrors[product.id];

            return (
              <article
                key={product.id}
                id={`catalog-product-item-${product.id}`}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Image Container */}
                  <div
                    onClick={() => setSelectedProduct(product)}
                    className="aspect-[4/3] bg-slate-100 relative overflow-hidden cursor-pointer border-b border-slate-100"
                  >
                    {!hasImgError ? (
                      <img
                        src={product.image}
                        alt={product.product_name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [product.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-emerald-50 text-emerald-900 p-6 text-center">
                        <Package className="h-8 w-8 mb-2 text-emerald-700" />
                        <span className="font-display font-bold text-sm">
                          {product.product_name}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 space-y-3">
                    {/* Unboxed Metadata Line (Zero-pill discipline) */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <span className="text-emerald-800 font-semibold">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{product.plasticType}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{product.weight_gram} gram</span>
                    </div>

                    <div>
                      <h2
                        onClick={() => setSelectedProduct(product)}
                        className="font-display font-bold text-base text-slate-900 hover:text-emerald-800 cursor-pointer transition-colors"
                      >
                        {product.product_name}
                      </h2>
                      <p className="text-xs text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                        {product.aestheticDescription}
                      </p>
                    </div>

                    {/* Environmental Impact & Collection Point Linkage */}
                    <div className="pt-2.5 border-t border-slate-100 space-y-1 text-xs">
                      <p className="text-emerald-900 font-medium tabular-nums">
                        Dampak Lingkungan: mengolah {product.weight_gram}g limbah {product.plasticType}
                      </p>
                      <button
                        type="button"
                        onClick={onNavigateToMap}
                        className="inline-flex items-center gap-1 text-slate-500 hover:text-emerald-800 transition-colors text-left"
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C26D53]" />
                        <span>
                          Titik Asal ({product.point_id}):{' '}
                          <strong className="font-medium text-slate-700">
                            {point ? point.name : product.point_id}
                          </strong>
                        </span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Price, Stock, Actions */}
                <div className="px-5 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono font-bold text-base text-slate-900 tabular-nums">
                      Rp {product.price.toLocaleString('id-ID')}
                    </p>
                    <p className="text-[11px] text-slate-500 font-mono tabular-nums">
                      Stok: {product.stock} unit
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      id={`btn-detail-prod-${product.id}`}
                      onClick={() => setSelectedProduct(product)}
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
                    >
                      Detail
                    </button>
                    <button
                      type="button"
                      id={`btn-add-prod-${product.id}`}
                      onClick={() => addToCart(product)}
                      className="px-3.5 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Tambah
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Material Education Section */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="max-w-3xl space-y-1.5">
          <h3 className="font-display font-bold text-xl text-slate-900">
            Karakteristik Bahan Baku Plastik Keras (HDPE & PP)
          </h3>
          <p className="text-sm text-slate-600">
            Seluruh produk GreenLoop Creations di Kota Pangkalpinang diproduksi dari plastik keras kategori aman daur ulang tanpa tambahan pewarna kimia sintetis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(['HDPE', 'PP'] as PlasticType[]).map((key) => {
            const info = PLASTIC_DETAILS[key];
            return (
              <div key={key} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-display font-bold text-sm text-slate-900">{info.name}</h4>
                  <span className="font-mono text-xs font-semibold text-emerald-800">
                    Kode Daur Ulang #{info.code}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Sumber utama: <span className="text-slate-700">{info.sources}</span>
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{info.characteristics}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          id="product-detail-modal"
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200 relative">
            <button
              type="button"
              id="close-modal-btn"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/90 hover:bg-slate-100 text-slate-700 border border-slate-200 z-10 transition-colors"
              aria-label="Tutup detail produk"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] bg-slate-100 relative overflow-hidden border-b border-slate-200">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.product_name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                  <span className="text-emerald-800 font-semibold">{selectedProduct.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">Bahan {selectedProduct.plasticType}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedProduct.weight_gram} gram</span>
                </div>
                <h3 id="modal-product-name" className="font-display font-extrabold text-2xl text-slate-900">
                  {selectedProduct.product_name}
                </h3>
                <p className="text-sm text-[#A5533B] font-medium">
                  {selectedProduct.aestheticDescription}
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 block">Dampak Lingkungan</span>
                  <strong className="text-emerald-900 font-mono tabular-nums mt-0.5 block">
                    {selectedProduct.weight_gram}g limbah {selectedProduct.plasticType} terselamatkan
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Titik Pengumpulan</span>
                  <strong className="text-slate-900 mt-0.5 block">
                    {selectedProduct.point_id} · {getCollectionPoint(selectedProduct.point_id)?.name}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Ketersediaan Stok</span>
                  <strong className="text-slate-900 font-mono tabular-nums mt-0.5 block">
                    {selectedProduct.stock} unit tersedia
                  </strong>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-500 block">Harga Satuan</span>
                  <span className="font-mono font-bold text-2xl text-slate-900 tabular-nums">
                    Rp {selectedProduct.price.toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    id="modal-close"
                    onClick={() => setSelectedProduct(null)}
                    className="px-4 py-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                  >
                    Tutup
                  </button>
                  <button
                    type="button"
                    id="modal-add-to-cart"
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors inline-flex items-center gap-2"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Masukkan ke Keranjang</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
