import { useState, useRef, type FormEvent } from 'react';
import { Calculator, CheckCircle2, MapPin, Store, Wallet, ArrowRight } from 'lucide-react';
import {
  WasteCollectionPoint,
  PartnerOutlet,
  WasteExchangeSubmission,
  UserAccount,
} from '../types';
import { WASTE_PRICELIST } from '../src/data/pangkalpinangData';
import PangkalpinangMap from './PangkalpinangMap';

interface MapAndWasteProps {
  collectionPoints: WasteCollectionPoint[];
  partnerOutlets: PartnerOutlet[];
  currentUser: UserAccount;
  exchanges: WasteExchangeSubmission[];
  onSubmitWasteExchange: (submission: {
    point_id: string;
    waste_rule_id: string;
    weight_kg: number;
    payout_method: 'Tunai di Titik Setor' | 'Saldo Akun GreenLoop';
  }) => void;
}

export default function MapAndWaste({
  collectionPoints,
  partnerOutlets,
  currentUser,
  exchanges,
  onSubmitWasteExchange,
}: MapAndWasteProps) {
  const [selectedMapId, setSelectedMapId] = useState<string | null>(
    collectionPoints[0]?.point_id || null
  );
  const [selectedRuleId, setSelectedRuleId] = useState<string>(WASTE_PRICELIST[0].id);
  const [weightKg, setWeightKg] = useState<string>('3.5');
  const [selectedPointId, setSelectedPointId] = useState<string>(
    collectionPoints[0]?.point_id || 'WCP-PKP-01'
  );
  const [payoutMethod, setPayoutMethod] = useState<
    'Tunai di Titik Setor' | 'Saldo Akun GreenLoop'
  >('Tunai di Titik Setor');
  const [lastReceipt, setLastReceipt] = useState<WasteExchangeSubmission | null>(null);

  const calculatorRef = useRef<HTMLDivElement>(null);

  const activeRule =
    WASTE_PRICELIST.find((r) => r.id === selectedRuleId) || WASTE_PRICELIST[0];
  const parsedWeight = Math.max(0, parseFloat(weightKg) || 0);
  const estimatedCash = Math.round(parsedWeight * activeRule.price_per_kg);

  const handleChooseFromMap = (pointId: string) => {
    setSelectedPointId(pointId);
    setSelectedMapId(pointId);
    calculatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (parsedWeight <= 0) return;

    onSubmitWasteExchange({
      point_id: selectedPointId,
      waste_rule_id: selectedRuleId,
      weight_kg: parsedWeight,
      payout_method: payoutMethod,
    });

    const chosenPoint = collectionPoints.find((p) => p.point_id === selectedPointId);
    const previewReceipt: WasteExchangeSubmission = {
      exchange_id: `TKR-${Math.floor(1000 + Math.random() * 9000)}`,
      user_id: currentUser.user_id,
      user_name: currentUser.name,
      point_id: chosenPoint ? `${chosenPoint.point_id} (${chosenPoint.name})` : selectedPointId,
      waste_rule_id: activeRule.id,
      waste_label: activeRule.name,
      weight_kg: parsedWeight,
      payout_idr: estimatedCash,
      payout_method: payoutMethod,
      status: 'TERJADWAL',
      created_at: 'Baru saja',
    };
    setLastReceipt(previewReceipt);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 animate-fade-in">
      {/* Page Header */}
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-mono font-semibold text-emerald-800 tracking-wide">
          Peta Geospasial & Program Tukar Sampah · Kota Pangkalpinang
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight text-balance">
          Titik Setor Plastik Keras & Gerai Mitra Suvenir Pangkalpinang
        </h1>
        <p className="text-slate-600 text-base leading-relaxed">
          Temukan lokasi penyetoran sampah plastik HDPE dan PP terdekat di seluruh kecamatan Pangkalpinang, pantau kapasitas tampung pos mitra, dan hitung estimasi nilai tukar tunai atau saldo akun Anda.
        </p>
      </header>

      {/* Interactive Geospatial Map Section */}
      <section className="space-y-6">
        <PangkalpinangMap
          collectionPoints={collectionPoints}
          partnerOutlets={partnerOutlets}
          selectedId={selectedMapId}
          onSelectLocation={(_type, id) => setSelectedMapId(id)}
          onChooseDropOffPoint={handleChooseFromMap}
        />

        {/* Directory Lists Below Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
          {/* Waste Collection Points Directory */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-800" />
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Daftar Titik Setor Sampah ({collectionPoints.length})
                </h2>
              </div>
              <span className="text-xs text-slate-500">Klik baris untuk fokus peta</span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
              {collectionPoints.map((pt) => {
                const pct = Math.round((pt.current_load_kg / pt.capacity_kg) * 100);
                const isActive = selectedMapId === pt.point_id;
                return (
                  <button
                    key={pt.point_id}
                    type="button"
                    onClick={() => setSelectedMapId(pt.point_id)}
                    className={`w-full text-left p-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isActive ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-slate-500 font-mono">
                        {pt.point_id} · {pt.district}
                      </p>
                      <h3 className="font-display font-bold text-sm text-slate-900">
                        {pt.name}
                      </h3>
                      <p className="text-xs text-slate-600">{pt.address}</p>
                      <p className="text-xs text-emerald-800 font-medium">{pt.waste_type}</p>
                    </div>
                    <div className="sm:text-right shrink-0 space-y-1">
                      <p className="font-mono text-xs font-bold text-slate-900 tabular-nums">
                        {pt.current_load_kg} / {pt.capacity_kg} kg
                      </p>
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        Terisi {pct}%
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Partner Souvenir Outlets Directory */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2">
                <Store className="h-4 w-4 text-[#A5533B]" />
                <h2 className="font-display font-bold text-lg text-slate-900">
                  Daftar Gerai Suvenir Mitra ({partnerOutlets.length})
                </h2>
              </div>
              <span className="text-xs text-slate-500">Klik baris untuk fokus peta</span>
            </div>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white">
              {partnerOutlets.map((outlet) => {
                const isActive = selectedMapId === outlet.outlet_id;
                return (
                  <button
                    key={outlet.outlet_id}
                    type="button"
                    onClick={() => setSelectedMapId(outlet.outlet_id)}
                    className={`w-full text-left p-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isActive ? 'bg-[#C26D53]/10' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs text-[#A5533B] font-mono font-medium">
                        {outlet.outlet_id} · {outlet.district}
                      </p>
                      <h3 className="font-display font-bold text-sm text-slate-900">
                        {outlet.name}
                      </h3>
                      <p className="text-xs text-slate-600">{outlet.address}</p>
                      <p className="text-xs text-slate-700">
                        Pemilik: <span className="font-semibold">{outlet.owner_name}</span>
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0 space-y-1">
                      <p className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {outlet.contact_phone}
                      </p>
                      <p className="text-[11px] text-slate-500">{outlet.operating_hours}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Pricelist & Cash-for-Waste Calculator Section */}
      <section ref={calculatorRef} className="pt-4 border-t border-slate-200 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
            Daftar Harga & Kalkulator Tukar Sampah Plastik
          </h2>
          <p className="text-sm text-slate-600">
            Pilih kategori plastik keras HDPE/PP bersih Anda, masukkan perkiraan berat, lalu ajukan jadwal setor ke titik pengumpulan terdekat di Pangkalpinang.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Pricelist Table (4 Exact Categories) */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display font-bold text-base text-slate-900">
              Daftar Harga Penukaran per 1 Kg (Tunai / Saldo)
            </h3>

            <div className="border border-slate-200 rounded-xl overflow-hidden bg-white divide-y divide-slate-200">
              {WASTE_PRICELIST.map((rule, index) => {
                const isSelected = rule.id === selectedRuleId;
                return (
                  <div
                    key={rule.id}
                    onClick={() => setSelectedRuleId(rule.id)}
                    className={`p-4 cursor-pointer transition-colors flex items-start justify-between gap-4 ${
                      isSelected ? 'bg-emerald-50/80' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-mono text-slate-500">
                        0{index + 1}. {rule.plasticCode}
                      </p>
                      <h4 className="font-display font-semibold text-sm text-slate-900 leading-snug">
                        {rule.name}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {rule.requirement}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-mono font-bold text-base text-emerald-900 tabular-nums">
                        Rp {rule.price_per_kg.toLocaleString('id-ID')}
                      </p>
                      <p className="text-[11px] text-slate-500">per kg</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Waste Exchange Calculator & Drop-off Form */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <Calculator className="h-5 w-5 text-emerald-800" />
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Kalkulator & Formulir Penyetoran
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-600 tabular-nums">
                Akun: {currentUser.name}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label htmlFor="waste-rule-select" className="text-xs font-semibold text-slate-700 block">
                  1. Pilih Jenis Sampah Plastik
                </label>
                <select
                  id="waste-rule-select"
                  value={selectedRuleId}
                  onChange={(e) => setSelectedRuleId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  {WASTE_PRICELIST.map((rule) => (
                    <option key={rule.id} value={rule.id}>
                      {rule.shortName} — Rp {rule.price_per_kg.toLocaleString('id-ID')}/kg
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="waste-weight-input" className="text-xs font-semibold text-slate-700 block">
                    2. Perkiraan Berat (kg)
                  </label>
                  <input
                    id="waste-weight-input"
                    type="number"
                    min="0.5"
                    step="0.5"
                    required
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white font-mono text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="payout-method-select" className="text-xs font-semibold text-slate-700 block">
                    3. Metode Penerimaan Dana
                  </label>
                  <select
                    id="payout-method-select"
                    value={payoutMethod}
                    onChange={(e) =>
                      setPayoutMethod(
                        e.target.value as 'Tunai di Titik Setor' | 'Saldo Akun GreenLoop'
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="Tunai di Titik Setor">Tunai di Titik Setor</option>
                    <option value="Saldo Akun GreenLoop">Saldo Akun GreenLoop</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="dropoff-point-select" className="text-xs font-semibold text-slate-700 block">
                  4. Pilih Titik Setor Terdekat di Pangkalpinang
                </label>
                <select
                  id="dropoff-point-select"
                  value={selectedPointId}
                  onChange={(e) => {
                    setSelectedPointId(e.target.value);
                    setSelectedMapId(e.target.value);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  {collectionPoints.map((pt) => (
                    <option key={pt.point_id} value={pt.point_id}>
                      {pt.point_id} · {pt.name} ({pt.district})
                    </option>
                  ))}
                </select>
              </div>

              {/* Automatic Payout Calculation Display */}
              <div className="bg-emerald-900 text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-emerald-200 flex items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5" />
                    <span>Estimasi Nilai Tukar yang Diterima</span>
                  </p>
                  <p className="font-mono font-bold text-2xl sm:text-3xl mt-1 tabular-nums">
                    Rp {estimatedCash.toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="text-xs text-emerald-100 sm:text-right space-y-0.5 font-mono tabular-nums">
                  <p>{parsedWeight.toFixed(1)} kg × Rp {activeRule.price_per_kg.toLocaleString('id-ID')}</p>
                  <p className="text-emerald-300">{payoutMethod}</p>
                </div>
              </div>

              <button
                type="submit"
                id="btn-submit-waste-exchange"
                disabled={parsedWeight <= 0}
                className="w-full py-3 px-6 bg-emerald-800 hover:bg-emerald-900 disabled:bg-slate-300 text-white font-semibold text-sm rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Ajukan Penyetoran Sampah</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {lastReceipt && (
              <div className="bg-white border border-emerald-200 rounded-xl p-4 space-y-2 animate-fade-in">
                <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Jadwal Penyetoran Tercatat ({lastReceipt.exchange_id})</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Setoran <strong className="tabular-nums">{lastReceipt.weight_kg} kg</strong> ke{' '}
                  <strong>{lastReceipt.point_id}</strong> bernilai estimasi{' '}
                  <strong className="font-mono tabular-nums">
                    Rp {lastReceipt.payout_idr.toLocaleString('id-ID')}
                  </strong>{' '}
                  ({lastReceipt.payout_method}).
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Waste Exchange History Table */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-base text-slate-900">
            Riwayat Penyetoran Sampah Terbaru
          </h3>
          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-semibold">Kode Setoran</th>
                  <th className="py-3 px-4 font-semibold">Penyetor</th>
                  <th className="py-3 px-4 font-semibold">Titik Setor</th>
                  <th className="py-3 px-4 font-semibold">Jenis Plastik</th>
                  <th className="py-3 px-4 font-semibold text-right">Berat</th>
                  <th className="py-3 px-4 font-semibold text-right">Nilai Tukar</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {exchanges.map((ex) => {
                  const pt = collectionPoints.find((p) => p.point_id === ex.point_id);
                  return (
                    <tr key={ex.exchange_id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-semibold text-slate-900 tabular-nums">
                        {ex.exchange_id}
                      </td>
                      <td className="py-3 px-4 text-slate-700">{ex.user_name}</td>
                      <td className="py-3 px-4 text-slate-700">
                        {pt ? `${pt.point_id} · ${pt.name}` : ex.point_id}
                      </td>
                      <td className="py-3 px-4 text-slate-600 max-w-xs truncate">{ex.waste_label}</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900">
                        {ex.weight_kg.toFixed(1)} kg
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-semibold tabular-nums text-emerald-900">
                        Rp {ex.payout_idr.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-700">
                        {ex.status}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
