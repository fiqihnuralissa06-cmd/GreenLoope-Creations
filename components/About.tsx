import { Recycle, ShieldCheck, Heart, ArrowRight, Compass, Waves } from 'lucide-react';

interface AboutProps {
  setActiveTab: (tab: string) => void;
}

export default function About({ setActiveTab }: AboutProps) {
  const pillars = [
    {
      icon: Waves,
      title: 'Mengurangi Limbah Plastik Pesisir Pangkalpinang',
      desc: 'Menghalau aliran botol sabun, tutup botol, dan kemasan kosmetik HDPE/PP sebelum bermuara melalui Sungai Rangkui ke pesisir Pantai Pasir Padi dan perairan Bangka.',
    },
    {
      icon: Compass,
      title: 'Mendukung Pariwisata Lokal Bangka Belitung',
      desc: 'Menghadirkan cendera mata khas Kepulauan Bangka Belitung yang modern, ringan dibawa wisatawan, dan dipajang di gerai suvenir mitra di pusat kota hingga kawasan pantai.',
    },
    {
      icon: Recycle,
      title: 'Menerapkan Ekonomi Sirkular Berkelanjutan',
      desc: 'Menghubungkan warga penyetor sampah, pengelola titik pengumpulan, perajin studio, dan pembeli dalam satu rantai nilai yang adil serta dapat dilacak.',
    },
  ];

  const processSteps = [
    {
      step: '01. Pengumpulan & Penimbangan',
      detail:
        'Warga menyetor plastik HDPE/PP bersih ke 6 titik pengumpulan di Pangkalpinang dan menerima kompensasi tunai atau saldo sesuai bobot.',
    },
    {
      step: '02. Pemilahan Warna & Pencacahan',
      detail:
        'Setiap tutup botol dan wadah keras dipilah berdasarkan jenis polimer dan warna asli agar menghasilkan pola terrazzo alami tanpa pewarna buatan.',
    },
    {
      step: '03. Pencetakan Panas & Finishing Manual',
      detail:
        'Serpihan plastik dilelehkan pada suhu terkendali, dicetak menjadi aksesori maupun dekorasi, lalu dihaluskan oleh perajin lokal.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      {/* Mission Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-mono font-semibold text-emerald-800 tracking-wide">
            Tentang Kami · Kota Pangkalpinang, Kepulauan Bangka Belitung
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-slate-900 tracking-tight leading-tight text-balance">
            Menjaga Pesisir Pangkalpinang Melalui Kriya Ekonomi Sirkular
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            <strong>GreenLoop Creations</strong> lahir di Kota Pangkalpinang sebagai bengkel kriya sirkular yang berfokus mengolah limbah plastik keras jenis HDPE dan PP—mulai dari tutup botol minuman, botol sampo, hingga kemasan produk perawatan kulit—menjadi suvenir wisata dan perlengkapan harian bernilai estetika tinggi.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Alih-alih berakhir di tempat pembuangan akhir atau mencemari kawasan pesisir Pantai Pasir Padi dan muara Pangkal Balam, plastik keras bernilai tinggi tersebut kami ubah menjadi produk cendera mata kebanggaan pariwisata Bangka Belitung.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              id="about-partner-btn"
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2"
            >
              <span>Bergabung Sebagai Mitra</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              id="about-cta-catalog"
              onClick={() => {
                setActiveTab('catalog');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors"
            >
              Lihat Koleksi Produk
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-emerald-900 text-white rounded-2xl p-8 space-y-6">
          <p className="font-mono text-xs text-emerald-300 font-semibold">
            Prinsip Studio GreenLoop Pangkalpinang
          </p>
          <blockquote className="font-display font-bold text-xl leading-snug text-white">
            "Setiap tutup botol yang terpilah bersih adalah bahan baku kriya wisata yang memberi penghasilan bagi warga sekaligus menjaga laut Bangka tetap bersih."
          </blockquote>
          <div className="pt-4 border-t border-emerald-800 flex items-center justify-between text-xs">
            <div>
              <p className="font-semibold text-white">Prastika Amalia</p>
              <p className="text-emerald-200">Pendiri GreenLoop Creations Pangkalpinang</p>
            </div>
            <Heart className="h-5 w-5 text-[#C26D53]" />
          </div>
        </div>
      </section>

      {/* Impact Metrics Strip */}
      <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="font-mono font-extrabold text-2xl sm:text-3xl text-emerald-900 tabular-nums">
              1.845 kg
            </p>
            <p className="text-xs font-semibold text-slate-800">Plastik HDPE & PP Terolah</p>
            <p className="text-xs text-slate-500">Terkumpul dari 7 kecamatan di Kota Pangkalpinang.</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono font-extrabold text-2xl sm:text-3xl text-emerald-900 tabular-nums">
              6 Titik
            </p>
            <p className="text-xs font-semibold text-slate-800">Pos Pengumpulan Mitra</p>
            <p className="text-xs text-slate-500">Dari Gerunggang hingga kawasan Pantai Pasir Padi.</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono font-extrabold text-2xl sm:text-3xl text-emerald-900 tabular-nums">
              4 Gerai
            </p>
            <p className="text-xs font-semibold text-slate-800">Toko Suvenir Wisata Lokal</p>
            <p className="text-xs text-slate-500">Memasarkan karya perajin kepada wisatawan.</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono font-extrabold text-2xl sm:text-3xl text-emerald-900 tabular-nums">
              0%
            </p>
            <p className="text-xs font-semibold text-slate-800">Pewarna Kimia Tambahan</p>
            <p className="text-xs text-slate-500">Warna murni berasal dari sortiran plastik asli.</p>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="space-y-8">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
            Tiga Pilar Misi Kami di Pangkalpinang
          </h2>
          <p className="text-sm text-slate-600">
            Menyatukan kepedulian lingkungan pesisir dengan pemberdayaan ekonomi kreatif masyarakat lokal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-base text-slate-900">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Production Process */}
      <section className="border-t border-slate-200 pt-12 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display font-bold text-2xl text-slate-900">
              Alur Produksi Sirkular Kami
            </h2>
            <p className="text-sm text-slate-600">
              Proses higienis dan terstandar dari titik pengumpulan hingga etalase suvenir.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800">
            <ShieldCheck className="h-4 w-4" />
            <span>Bebas bau kimia & aman digunakan harian</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {processSteps.map((item, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
              <h3 className="font-display font-bold text-base text-emerald-900">{item.step}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
