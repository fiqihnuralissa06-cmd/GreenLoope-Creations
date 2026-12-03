import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send, Store, Recycle, CheckCircle2, Building2 } from 'lucide-react';
import { PartnershipApplication } from '../types';

const PANGKALPINANG_DISTRICTS = [
  'Kec. Taman Sari',
  'Kec. Bukit Intan',
  'Kec. Gerunggang',
  'Kec. Pangkal Balam',
  'Kec. Gabek',
  'Kec. Rangkui',
  'Kec. Girimaya',
];

export default function Contact() {
  const [form, setForm] = useState({
    applicant_name: '',
    organization: '',
    email: '',
    phone: '',
    district: PANGKALPINANG_DISTRICTS[0],
    address: '',
    partnership_type: 'collection_point' as
      | 'partner_outlet'
      | 'collection_point'
      | 'corporate_souvenir',
    estimated_capacity_or_notes: '',
  });

  const [applications, setApplications] = useState<PartnershipApplication[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.applicant_name.trim() || !form.email.trim() || !form.address.trim()) {
      return;
    }

    const newApp: PartnershipApplication = {
      id: `MTR-PKP-${Math.floor(100 + Math.random() * 900)}`,
      ...form,
      created_at: 'Baru saja',
    };
    setApplications((prev) => [newApp, ...prev]);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      applicant_name: '',
      organization: '',
      email: '',
      phone: '',
      district: PANGKALPINANG_DISTRICTS[0],
      address: '',
      partnership_type: 'collection_point',
      estimated_capacity_or_notes: '',
    });
    setSubmitted(false);
  };

  const partnerPrograms = [
    {
      icon: Recycle,
      title: 'Buka Titik Setor Sampah (Collection Point)',
      desc: 'Untuk pengurus RT/RW, bank sampah kelurahan, sekolah, atau komunitas di Pangkalpinang yang memiliki ruang minimal 3×3 m dan timbangan.',
    },
    {
      icon: Store,
      title: 'Buka Gerai Mitra Suvenir (Partner Outlet)',
      desc: 'Untuk toko oleh-oleh, kafe, hotel, dan galeri wisata di Pangkalpinang yang ingin memajang dan menjual kriya daur ulang dengan sistem bagi hasil.',
    },
    {
      icon: Building2,
      title: 'Pengadaan Suvenir Instansi & Acara Daerah',
      desc: 'Pemesanan plakat penghargaan, gantungan kunci, atau set aksesoris meja kustom berbahan HDPE/PP dengan pencatatan jejak daur ulang resmi.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14 animate-fade-in">
      {/* Header */}
      <header className="max-w-3xl space-y-2">
        <p className="text-xs font-mono font-semibold text-emerald-800 tracking-wide">
          Kontak & Program Kemitraan · Kota Pangkalpinang
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
          Mari Perluas Jaringan Sirkular di Pangkalpinang
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Warga, komunitas bank sampah, maupun pelaku usaha wisata di Kota Pangkalpinang dapat mendaftar untuk membuka gerai suvenir mitra atau titik pengumpulan plastik HDPE/PP baru.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Studio Info & Partnership Models */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-emerald-900 text-white rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display font-bold text-lg">
              Studio & Galeri Pusat Pangkalpinang
            </h2>
            <div className="space-y-4 text-sm text-emerald-100">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-emerald-300 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white text-xs">Alamat Studio</p>
                  <p className="text-xs leading-relaxed mt-0.5">
                    Jl. Jenderal Sudirman No. 42B, Kel. Batin Tikal, Kec. Taman Sari, Kota Pangkalpinang, Kepulauan Bangka Belitung 33121
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-emerald-300 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white text-xs">Surel Kemitraan</p>
                  <p className="font-mono text-xs mt-0.5">kemitraan@greenlooppkp.id</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-emerald-300 shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-white text-xs">Telepon & WhatsApp</p>
                  <p className="font-mono text-xs mt-0.5 tabular-nums">+62 877-5916-0616</p>
                  <p className="text-[11px] text-emerald-200 mt-0.5">
                    Senin–Sabtu, 08.30–17.00 WIB
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display font-bold text-base text-slate-900">
              Skema Kemitraan yang Tersedia
            </h3>
            <div className="space-y-3">
              {partnerPrograms.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-800 shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-sm text-slate-900">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Partnership Application Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {submitted ? (
            <div className="py-10 text-center space-y-4" id="contact-success-panel">
              <CheckCircle2 className="h-12 w-12 text-emerald-700 mx-auto" />
              <div className="space-y-1.5">
                <h2 className="font-display font-bold text-xl text-slate-900">
                  Pengajuan Kemitraan Berhasil Dikirim
                </h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Terima kasih telah mengajukan kemitraan di wilayah {form.district}. Tim lapangan GreenLoop Pangkalpinang akan menghubungi Anda dalam 1–2 hari kerja untuk survei lokasi.
                </p>
              </div>
              <button
                type="button"
                id="btn-contact-reset"
                onClick={handleReset}
                className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                Kirim Pengajuan Lainnya
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} id="contact-form" className="space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Formulir Pendaftaran Mitra & Kontak
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Lengkapi detail lokasi dan jenis kemitraan yang ingin dibuka di Pangkalpinang.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="partner-name" className="text-xs font-semibold text-slate-700 block">
                    Nama Penanggung Jawab *
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    required
                    value={form.applicant_name}
                    onChange={(e) => setForm({ ...form, applicant_name: e.target.value })}
                    placeholder="Contoh: Hendra Wijaya"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="partner-org" className="text-xs font-semibold text-slate-700 block">
                    Nama Usaha / Komunitas
                  </label>
                  <input
                    id="partner-org"
                    type="text"
                    value={form.organization}
                    onChange={(e) => setForm({ ...form, organization: e.target.value })}
                    placeholder="Contoh: Bank Sampah Melati / Toko Sebalai"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="partner-email" className="text-xs font-semibold text-slate-700 block">
                    Email Aktif *
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="mitra@email.id"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="partner-phone" className="text-xs font-semibold text-slate-700 block">
                    Nomor Telepon / WhatsApp *
                  </label>
                  <input
                    id="partner-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="0812XXXXXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="partner-type" className="text-xs font-semibold text-slate-700 block">
                    Jenis Pengajuan Kemitraan *
                  </label>
                  <select
                    id="partner-type"
                    value={form.partnership_type}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        partnership_type: e.target.value as
                          | 'partner_outlet'
                          | 'collection_point'
                          | 'corporate_souvenir',
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="collection_point">
                      Buka Titik Setor Sampah (Collection Point)
                    </option>
                    <option value="partner_outlet">
                      Buka Gerai Mitra Suvenir (Partner Outlet)
                    </option>
                    <option value="corporate_souvenir">
                      Pemesanan Suvenir Instansi / Pariwisata
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="partner-district" className="text-xs font-semibold text-slate-700 block">
                    Kecamatan di Pangkalpinang *
                  </label>
                  <select
                    id="partner-district"
                    value={form.district}
                    onChange={(e) => setForm({ ...form, district: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    {PANGKALPINANG_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="partner-address" className="text-xs font-semibold text-slate-700 block">
                  Alamat Lengkap Lokasi di Pangkalpinang *
                </label>
                <input
                  id="partner-address"
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Nama jalan, nomor bangunan, kelurahan"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="partner-notes" className="text-xs font-semibold text-slate-700 block">
                  Perkiraan Kapasitas / Keterangan Tambahan
                </label>
                <textarea
                  id="partner-notes"
                  rows={3}
                  value={form.estimated_capacity_or_notes}
                  onChange={(e) =>
                    setForm({ ...form, estimated_capacity_or_notes: e.target.value })
                  }
                  placeholder="Jelaskan luas ruang penyimpanan, perkiraan kapasitas kg plastik per minggu, atau konsep etalase gerai."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <button
                type="submit"
                id="btn-contact-submit"
                className="px-6 py-3 bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold rounded-lg transition-colors inline-flex items-center gap-2"
              >
                <Send className="h-4 w-4" />
                <span>Kirim Pengajuan Kemitraan</span>
              </button>
            </form>
          )}

          {applications.length > 0 && (
            <div className="pt-4 border-t border-slate-200 space-y-2">
              <p className="text-xs font-semibold text-slate-700">
                Pengajuan Terbaru dari Sesi Ini:
              </p>
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs flex justify-between items-center gap-3"
                >
                  <div>
                    <p className="font-semibold text-slate-900">
                      {app.id} · {app.organization || app.applicant_name}
                    </p>
                    <p className="text-slate-600">
                      {app.district} — {app.address}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-800 font-semibold shrink-0">
                    Menunggu Survei
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
