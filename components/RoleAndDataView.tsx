import { useState } from 'react';
import { Users, ShoppingBag, MapPin, ArrowRight, CheckCircle2, Store } from 'lucide-react';
import {
  UserAccount,
  UserRole,
  Order,
  OrderStatus,
  WasteCollectionPoint,
  PartnerOutlet,
  WasteExchangeSubmission,
} from '../types';

interface RoleAndDataViewProps {
  users: UserAccount[];
  currentUser: UserAccount;
  onSwitchRole: (role: UserRole) => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  collectionPoints: WasteCollectionPoint[];
  partnerOutlets: PartnerOutlet[];
  exchanges: WasteExchangeSubmission[];
  onAdjustPointLoad: (pointId: string, deltaKg: number) => void;
}

const ROLE_DESCRIPTIONS: Record<UserRole, { title: string; summary: string }> = {
  Customer: {
    title: 'Pelanggan (Customer)',
    summary:
      'Dapat berbelanja kriya daur ulang, melacak pesanan pribadi, serta menyetor sampah plastik ke titik pengumpulan Pangkalpinang.',
  },
  Admin: {
    title: 'Administrator Pusat (Admin)',
    summary:
      'Mengelola seluruh status pesanan (PENDING hingga COMPLETED), memantau kapasitas titik setor, dan mengawasi relasi data lintas entitas.',
  },
  Partner: {
    title: 'Mitra Titik Setor & Gerai (Partner)',
    summary:
      'Mengelola penerimaan limbah plastik di titik pengumpulan wilayahnya serta memproses pesanan yang diambil atau dikirim dari gerai mitra.',
  },
};

export default function RoleAndDataView({
  users,
  currentUser,
  onSwitchRole,
  orders,
  onUpdateOrderStatus,
  collectionPoints,
  partnerOutlets,
  exchanges,
  onAdjustPointLoad,
}: RoleAndDataViewProps) {
  const [selectedPointFilter, setSelectedPointFilter] = useState<string>('ALL');

  // Filter orders connected to selected collection point or active user role
  const relatedOrders = orders.filter((order) => {
    const matchesPoint =
      selectedPointFilter === 'ALL' ||
      order.items.some((item) => item.point_id === selectedPointFilter);
    if (!matchesPoint) return false;

    if (currentUser.role === 'Customer') {
      return order.user_id === currentUser.user_id || order.customer_name === currentUser.name;
    }
    return true;
  });

  const relatedExchanges = exchanges.filter((ex) => {
    if (selectedPointFilter !== 'ALL' && ex.point_id !== selectedPointFilter) return false;
    if (currentUser.role === 'Customer') return ex.user_id === currentUser.user_id;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 animate-fade-in">
      {/* Header & Role Transition Control */}
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-mono font-semibold text-emerald-800 tracking-wide">
            Simulasi Peran Pengguna & Relasi Data Terintegrasi
          </p>
          <h1 className="font-display font-extrabold text-3xl text-slate-900 tracking-tight">
            Simulasi Transisi Peran & Keterkaitan Data
          </h1>
          <p className="text-sm text-slate-600">
            Uji alur kerja antara tabel <span className="font-mono">users</span>,{' '}
            <span className="font-mono">orders</span>, dan{' '}
            <span className="font-mono">waste_collection_points</span> di Kota Pangkalpinang.
          </p>
        </div>

        {/* Role Switcher Segmented Control */}
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-600 block">
            Pilih Peran Aktif (users.role):
          </span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {(['Customer', 'Admin', 'Partner'] as UserRole[]).map((role) => (
              <button
                key={role}
                type="button"
                id={`switch-role-${role}`}
                onClick={() => onSwitchRole(role)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  currentUser.role === role
                    ? 'bg-emerald-800 text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {role === 'Customer'
                  ? 'Pelanggan (Customer)'
                  : role === 'Admin'
                  ? 'Admin'
                  : 'Mitra (Partner)'}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Active User Card + Role Capabilities */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-5 bg-emerald-900 text-white rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-emerald-300">
                {currentUser.user_id} · {currentUser.role}
              </span>
              <Users className="h-4 w-4 text-emerald-300" />
            </div>
            <h2 className="font-display font-bold text-2xl">{currentUser.name}</h2>
            <p className="text-xs text-emerald-100">{currentUser.email} · {currentUser.phone}</p>
            <p className="text-xs text-emerald-200">{currentUser.district}</p>
          </div>

          <div className="pt-4 border-t border-emerald-800 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-emerald-300">Saldo Tukar Sampah</p>
              <p className="font-mono font-bold text-lg tabular-nums">
                Rp {currentUser.balance_idr.toLocaleString('id-ID')}
              </p>
            </div>
            {currentUser.assigned_point_id && (
              <div className="text-right">
                <p className="text-[11px] text-emerald-300">Titik Kelolaan</p>
                <p className="font-mono font-semibold text-xs">
                  {currentUser.assigned_point_id}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-mono font-semibold text-[#A5533B]">
              Hak Akses & Simulasi Peran Aktif
            </p>
            <h3 className="font-display font-bold text-lg text-slate-900">
              {ROLE_DESCRIPTIONS[currentUser.role].title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {ROLE_DESCRIPTIONS[currentUser.role].summary}
            </p>
          </div>

          {/* Relational Schema Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="bg-white border border-slate-200 rounded-xl p-3">
              <p className="font-mono text-[11px] text-slate-500">1. Entitas users</p>
              <p className="font-display font-bold text-sm text-slate-900 mt-0.5 tabular-nums">
                {users.length} Akun Terdaftar
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Kunci: user_id, role</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-3">
              <p className="font-mono text-[11px] text-slate-500">2. Entitas orders</p>
              <p className="font-display font-bold text-sm text-slate-900 mt-0.5 tabular-nums">
                {orders.length} Transaksi Pesanan
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Relasi: user_id → point_id</p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-3">
              <p className="font-mono text-[11px] text-slate-500">3. waste_collection_points</p>
              <p className="font-display font-bold text-sm text-slate-900 mt-0.5 tabular-nums">
                {collectionPoints.length} Titik di Pangkalpinang
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Kunci: point_id, capacity_kg</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Relational Traceability Filter */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-slate-900">
              Keterkaitan Data: Titik Setor ↔ Pesanan ↔ Pengguna
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Pilih salah satu titik setor (<span className="font-mono">point_id</span>) untuk melihat pesanan kriya dan setoran limbah yang terhubung dengannya.
            </p>
          </div>

          <select
            aria-label="Filter keterkaitan berdasarkan titik pengumpulan"
            value={selectedPointFilter}
            onChange={(e) => setSelectedPointFilter(e.target.value)}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700"
          >
            <option value="ALL">Semua Titik Pengumpulan (ALL)</option>
            {collectionPoints.map((pt) => (
              <option key={pt.point_id} value={pt.point_id}>
                {pt.point_id} — {pt.name}
              </option>
            ))}
          </select>
        </div>

        {/* Visual Data Flow Connectors */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
          <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 font-semibold">
            users ({currentUser.user_id})
          </span>
          <ArrowRight className="h-4 w-4 text-emerald-700" />
          <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-800 font-semibold">
            orders ({relatedOrders.length} cocok)
          </span>
          <ArrowRight className="h-4 w-4 text-emerald-700" />
          <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-emerald-900 font-semibold">
            waste_collection_points ({selectedPointFilter})
          </span>
          <ArrowRight className="h-4 w-4 text-[#C26D53]" />
          <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[#A5533B] font-semibold">
            partner_outlets ({partnerOutlets.length} gerai)
          </span>
        </div>

        {/* Orders Relational Table */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-emerald-800" />
            <h3 className="font-display font-bold text-base text-slate-900">
              Tabel Pesanan Terkait (orders)
            </h3>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-semibold">order_id</th>
                  <th className="py-3 px-4 font-semibold">Pelanggan (user_id)</th>
                  <th className="py-3 px-4 font-semibold">Produk & Titik Asal (point_id)</th>
                  <th className="py-3 px-4 font-semibold">Alamat (shipping_address)</th>
                  <th className="py-3 px-4 font-semibold text-right">total_amount</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {relatedOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 px-4 text-center text-slate-500">
                      Tidak ada pesanan yang terhubung dengan filter titik pengumpulan ini.
                    </td>
                  </tr>
                ) : (
                  relatedOrders.map((order) => (
                    <tr key={order.order_id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-semibold text-slate-900 tabular-nums">
                        {order.order_id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-slate-900">{order.customer_name}</p>
                        <p className="font-mono text-[11px] text-slate-500">{order.user_id}</p>
                      </td>
                      <td className="py-3 px-4 space-y-1">
                        {order.items.map((it, idx) => (
                          <div key={idx}>
                            <span className="text-slate-800">{it.quantity}× {it.product_name}</span>{' '}
                            <span className="font-mono text-[11px] text-emerald-800 font-semibold">
                              [{it.point_id}]
                            </span>
                          </div>
                        ))}
                      </td>
                      <td className="py-3 px-4 text-slate-600 max-w-xs">
                        {order.shipping_address}
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-bold text-slate-900 tabular-nums">
                        Rp {order.total_amount.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3 px-4">
                        {currentUser.role === 'Customer' ? (
                          <span className="font-mono font-semibold text-emerald-900">
                            {order.status}
                          </span>
                        ) : (
                          <select
                            aria-label={`Ubah status ${order.order_id}`}
                            value={order.status}
                            onChange={(e) =>
                              onUpdateOrderStatus(order.order_id, e.target.value as OrderStatus)
                            }
                            className="px-2.5 py-1 rounded border border-slate-300 bg-white font-mono text-xs text-slate-800"
                          >
                            <option value="PENDING">PENDING</option>
                            <option value="PAID">PAID</option>
                            <option value="SHIPPED">SHIPPED</option>
                            <option value="COMPLETED">COMPLETED</option>
                            <option value="CANCELLED">CANCELLED</option>
                          </select>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Collection Points Capacity & Management Table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-800" />
              <h3 className="font-display font-bold text-base text-slate-900">
                Tabel Titik Pengumpulan Sampah (waste_collection_points)
              </h3>
            </div>
            {(currentUser.role === 'Admin' || currentUser.role === 'Partner') && (
              <span className="text-xs text-emerald-800 font-medium">
                Mode {currentUser.role}: dapat mencatat setoran masuk / pengangkutan
              </span>
            )}
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-3 px-4 font-semibold">point_id</th>
                  <th className="py-3 px-4 font-semibold">Lokasi & Alamat</th>
                  <th className="py-3 px-4 font-semibold">waste_type</th>
                  <th className="py-3 px-4 font-semibold">Penanggung Jawab</th>
                  <th className="py-3 px-4 font-semibold text-right">Beban / Kapasitas</th>
                  {(currentUser.role === 'Admin' || currentUser.role === 'Partner') && (
                    <th className="py-3 px-4 font-semibold text-right">Simulasi Operasi</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {collectionPoints.map((pt) => {
                  const manager = users.find((u) => u.user_id === pt.manager_user_id);
                  const pct = Math.round((pt.current_load_kg / pt.capacity_kg) * 100);
                  return (
                    <tr key={pt.point_id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-4 font-mono font-semibold text-emerald-900">
                        {pt.point_id}
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-slate-900">{pt.name}</p>
                        <p className="text-slate-500">{pt.address}</p>
                      </td>
                      <td className="py-3 px-4 text-slate-700">{pt.waste_type}</td>
                      <td className="py-3 px-4">
                        <p className="text-slate-800">{manager ? manager.name : pt.manager_user_id}</p>
                        <p className="font-mono text-[11px] text-slate-500">{pt.manager_user_id}</p>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">
                        <span className="font-bold text-slate-900">
                          {pt.current_load_kg} / {pt.capacity_kg} kg
                        </span>
                        <span className="block text-[11px] text-slate-500">{pct}% terisi</span>
                      </td>
                      {(currentUser.role === 'Admin' || currentUser.role === 'Partner') && (
                        <td className="py-3 px-4 text-right space-x-1.5 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => onAdjustPointLoad(pt.point_id, 10)}
                            className="px-2.5 py-1 rounded border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-mono text-[11px] font-semibold"
                          >
                            +10 kg
                          </button>
                          <button
                            type="button"
                            onClick={() => onAdjustPointLoad(pt.point_id, -25)}
                            className="px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-mono text-[11px] font-semibold"
                          >
                            Angkut -25 kg
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Connected Waste Exchanges */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Store className="h-4 w-4 text-[#A5533B]" />
            <h3 className="font-display font-bold text-base text-slate-900">
              Riwayat Penukaran Limbah Terkait ({relatedExchanges.length})
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedExchanges.map((ex) => (
              <div
                key={ex.exchange_id}
                className="bg-white border border-slate-200 rounded-xl p-4 flex items-start justify-between gap-4 text-xs"
              >
                <div className="space-y-1">
                  <p className="font-mono text-emerald-800 font-semibold">
                    {ex.exchange_id} · {ex.point_id} · {ex.user_id}
                  </p>
                  <p className="font-semibold text-slate-900">{ex.waste_label}</p>
                  <p className="text-slate-500">
                    Penyetor: {ex.user_name} · {ex.payout_method}
                  </p>
                </div>
                <div className="text-right shrink-0 space-y-1">
                  <p className="font-mono font-bold text-slate-900 tabular-nums">
                    {ex.weight_kg} kg
                  </p>
                  <p className="font-mono font-semibold text-emerald-800 tabular-nums">
                    Rp {ex.payout_idr.toLocaleString('id-ID')}
                  </p>
                  <p className="inline-flex items-center gap-1 text-[11px] text-slate-600">
                    <CheckCircle2 className="h-3 w-3 text-emerald-700" />
                    {ex.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
