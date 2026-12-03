interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleLinkClick = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-900" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-emerald-900">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              id="footer-logo"
              onClick={() => handleLinkClick('home')}
              className="font-display font-extrabold text-xl text-white tracking-tight text-left"
            >
              GreenLoop Creations
            </button>
            <p className="text-xs text-emerald-200 leading-relaxed max-w-sm">
              Inisiatif ekonomi sirkular di Kota Pangkalpinang, Kepulauan Bangka Belitung yang mengolah plastik keras HDPE dan PP menjadi suvenir dan kriya berkelanjutan.
            </p>
            <p className="text-xs text-emerald-300 font-mono">
              Jl. Jenderal Sudirman No. 42B, Taman Sari, Kota Pangkalpinang 33121
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-bold text-xs text-emerald-300 tracking-wide">
              Menu Utama
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              <li>
                <button type="button" onClick={() => handleLinkClick('home')} className="hover:text-white transition-colors">
                  Beranda
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleLinkClick('catalog')} className="hover:text-white transition-colors">
                  Katalog Produk
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleLinkClick('map')} className="hover:text-white transition-colors">
                  Peta & Tukar Sampah
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleLinkClick('about')} className="hover:text-white transition-colors">
                  Tentang Kami
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleLinkClick('cart')} className="hover:text-white transition-colors">
                  Keranjang & Pesanan
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleLinkClick('contact')} className="hover:text-white transition-colors">
                  Kontak & Kemitraan
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleLinkClick('roles')} className="hover:text-white transition-colors">
                  Peran & Relasi Data
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display font-bold text-xs text-emerald-300 tracking-wide">
              Komitmen Pesisir Bangka
            </h4>
            <p className="text-xs text-emerald-200 leading-relaxed">
              Setiap pembelian produk dan penyetoran plastik terpilah langsung mendukung kebersihan Pantai Pasir Padi dan pemberdayaan perajin lokal Pangkalpinang.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-emerald-300 gap-3">
          <p>© 2026 GreenLoop Creations Pangkalpinang. Seluruh hak cipta dilindungi.</p>
          <p>Kota Pangkalpinang, Provinsi Kepulauan Bangka Belitung</p>
        </div>
      </div>
    </footer>
  );
}
